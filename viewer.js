'use strict';

const data = window.rundgang;
const canvas = document.getElementById('panorama');
const still = document.getElementById('standbild');
const status = document.getElementById('status');
const title = document.getElementById('ortname');
const nearby = document.getElementById('nachbarorte');
const indicator = document.getElementById('bodenziel');
const floorMaps = window.bodenkarte;
const blend = document.getElementById('ueberblendung');
const nav = document.getElementById('orte');
const floors = document.getElementById('ebenen');
const viewport = document.getElementById('ansicht');
const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
const radians = Math.PI / 180;
const look = { yaw: 0, pitch: 0, fov: 76 * radians };
let current;
let token = 0;
let loaded = false;
let frame = 0;
let blendAnimation;
const pointers = new Map();
const maskCache = new Map();
let drag;
let pinch;
let moving = false;
let program;
let texture;
let viewLocation;
let basisLocation;
const lastVisited = new Map();

function floorOf(stop) {
  return stop.ebene || 'EG';
}

function reflectFloor(floor) {
  for (const group of nav.children) group.hidden = group.dataset.floor !== floor;
  for (const button of floors.children) {
    button.setAttribute('aria-pressed', String(button.dataset.floor === floor));
  }
}

function dot(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

function direction(yaw, pitch) {
  const c = Math.cos(pitch);
  return [Math.sin(yaw) * c, Math.sin(pitch), Math.cos(yaw) * c];
}

function basis(angles = look) {
  const { yaw, pitch } = angles;
  const right = [Math.cos(yaw), 0, -Math.sin(yaw)];
  const up = [-Math.sin(yaw) * Math.sin(pitch), Math.cos(pitch), -Math.cos(yaw) * Math.sin(pitch)];
  return [right, up, direction(yaw, pitch)];
}

function shader(type, source) {
  const result = gl.createShader(type);
  gl.shaderSource(result, source);
  gl.compileShader(result);
  if (!gl.getShaderParameter(result, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(result));
  return result;
}

function setup() {
  if (!gl) return;
  program = gl.createProgram();
  gl.attachShader(program, shader(gl.VERTEX_SHADER, `
    attribute vec2 point;
    varying vec2 position;
    void main() { position = point; gl_Position = vec4(point, 0.0, 1.0); }
  `));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, `
    precision highp float;
    uniform sampler2D panorama;
    uniform mat3 basis;
    uniform vec2 spread;
    varying vec2 position;
    void main() {
      vec3 ray = normalize(basis * vec3(position * spread, 1.0));
      float u = fract(0.5 + atan(ray.x, ray.z) / 6.28318530718);
      float v = 0.5 - asin(clamp(ray.y,-1.0,1.0)) / 3.14159265359;
      gl_FragColor = texture2D(panorama, vec2(u, v));
    }
  `));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const point = gl.getAttribLocation(program, 'point');
  gl.enableVertexAttribArray(point);
  gl.vertexAttribPointer(point, 2, gl.FLOAT, false, 0, 0);
  viewLocation = gl.getUniformLocation(program, 'spread');
  basisLocation = gl.getUniformLocation(program, 'basis');
  texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
}

function draw() {
  frame = 0;
  if (!loaded) return;
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const pxWidth = Math.max(1, Math.round(width * scale));
  const pxHeight = Math.max(1, Math.round(height * scale));
  if (canvas.width !== pxWidth || canvas.height !== pxHeight) {
    canvas.width = pxWidth;
    canvas.height = pxHeight;
  }
  const axes = basis();
  const spreadX = Math.tan(look.fov / 2);
  const spreadY = Math.min(spreadX * height / width, 1.6);
  gl.viewport(0, 0, pxWidth, pxHeight);
  gl.uniform2f(viewLocation, spreadX, spreadY);
  gl.uniformMatrix3fv(basisLocation, false, new Float32Array(axes.flat()));
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

}

function wrapAngle(value) {
  return Math.atan2(Math.sin(value), Math.cos(value));
}

function clearIndicator() {
  indicator.hidden = true;
  canvas.classList.remove('bodenklick');
}

function projectClick(x, y, angles = look) {
  const box = canvas.getBoundingClientRect();
  if (!box.width || !box.height || x < box.left || x >= box.right || y < box.top || y >= box.bottom) return null;
  const spreadX = Math.tan(angles.fov / 2);
  const spreadY = Math.min(spreadX * box.height / box.width, 1.6);
  const u = ((x - box.left) / box.width * 2 - 1) * spreadX;
  const v = (1 - (y - box.top) / box.height * 2) * spreadY;
  const [right, up, forward] = basis(angles);
  const ray = forward.map((n, i) => n + u * right[i] + v * up[i]);
  return {
    yaw: Math.atan2(ray[0], ray[2]),
    pitch: Math.asin(ray[1] / Math.hypot(...ray)) / radians,
    x: x - box.left, y: y - box.top
  };
}

function visibleTarget(x, y, angles = look, forFraming = false) {
  if ((!forFraming && (!loaded || moving)) || !floorMaps) return null;
  const hit = projectClick(x, y, angles);
  const entry = floorMaps.masks[current.id];
  if (!entry || !hit || hit.pitch <= floorMaps.pitch_min || hit.pitch >= floorMaps.pitch_max) return null;
  let mask = maskCache.get(current.id);
  if (!mask) {
    const stream = atob(entry.rle);
    mask = new Uint8Array(floorMaps.width * floorMaps.height);
    let at = 0;
    for (let i = 0; i < stream.length; i += 2) {
      const count = stream.charCodeAt(i);
      mask.fill(stream.charCodeAt(i + 1), at, at + count);
      at += count;
    }
    if (at !== mask.length) return null;
    maskCache.set(current.id, mask);
  }
  const azimuth = (hit.yaw / (2 * Math.PI) + 1.5) % 1;
  const col = Math.floor(azimuth * floorMaps.width);
  const row = Math.floor((hit.pitch - floorMaps.pitch_min) * floorMaps.height / (floorMaps.pitch_max - floorMaps.pitch_min));
  const target = entry.targets[mask[row * floorMaps.width + col] - 1];
  const edge = current.weiter.find(way => way.ziel === target && way.ground);
  return edge ? { ...hit, edge } : null;
}

// Keep the original room composition whenever it shows enough clickable floor.
// At tight stations favour a small horizontal correction and a modest downward tilt.
function frameWalkableFloor() {
  if (!program || !floorMaps?.masks[current.id]) return;
  const box = canvas.getBoundingClientRect();
  if (!box.width || !box.height) return;
  const initial = { ...look };
  function available(view) {
    let hits = 0;
    for (let row = 0; row < 6; ++row) {
      for (let col = 0; col < 15; ++col) {
        const fx = .10 + col * .055;
        const fy = .59 + row * .05;
        const x = box.left + fx * box.width;
        const y = box.top + fy * box.height;
        if (visibleTarget(x, y, view, true)) ++hits;
      }
    }
    return hits;
  }
  if (available(initial) >= 6) return;
  const variants = [];
  for (const dy of [0,-7,7,-14,14,-22,22,-32,32,-42,42,-54,54]) {
    for (const tilt of [initial.pitch / radians,-9,-13,-17]) {
      const angles = { ...initial, yaw: initial.yaw + dy * radians, pitch: tilt * radians };
      const cells = available(angles);
      const penalty = Math.abs(dy) * .42 + Math.abs(tilt - initial.pitch / radians) * .70;
      if (cells >= 6) variants.push({ angles, penalty, cells });
    }
  }
  variants.sort((a,b) => a.penalty - b.penalty || b.cells - a.cells);
  if (variants.length) Object.assign(look, variants[0].angles);
}

function updateNearby() {
  nearby.replaceChildren();
  for (const edge of current.weiter) {
    const stop = data.orte.find(n => n.id === edge.ziel);
    if (!edge.ground || !stop) continue;
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.nearby = stop.id;
    button.textContent = edge.cross_level ? edge.label : stop.name;
    button.addEventListener('click', () => go(stop.id, { walk: true }));
    nearby.append(button);
  }
  nearby.parentElement.hidden = !nearby.children.length;
}

function scheduleDraw() {
  clearIndicator();
  if (!frame) frame = requestAnimationFrame(draw);
}

function reset() {
  look.yaw = (current?.blick ?? 0) * radians;
  const pitch = (canvas.clientWidth < 680 ? current?.neigungSchmal : null) ?? current?.neigung ?? -8;
  look.pitch = pitch * radians;
  look.fov = (current?.sichtfeld ?? (current?.id === 'wein' ? 111 : 76)) * radians;
  if (!current?.treppenblick) frameWalkableFloor();
  scheduleDraw();
}

function zoom(change) {
  look.fov = Math.max(30 * radians, Math.min(115 * radians, look.fov + change * radians));
  scheduleDraw();
}

function turn(dx, dy) {
  look.yaw += dx;
  look.pitch = Math.min(1.48, Math.max(-1.48, look.pitch + dy));
  scheduleDraw();
}

const readyHint = 'Zum Weitergehen auf den Boden klicken oder tippen · Ziehen oder scrollen zum Umsehen · Pinch zum Zoomen';

function capturePrevious() {
  if (!loaded || matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (frame) cancelAnimationFrame(frame);
  draw();
  blend.width = canvas.width;
  blend.height = canvas.height;
  const ctx = blend.getContext('2d');
  if (!ctx) return false;
  ctx.drawImage(canvas,0,0);
  return true;
}

function fadePrevious(captured) {
  if (blendAnimation) blendAnimation.cancel();
  blend.hidden = !captured;
  if (!captured) return;
  blendAnimation = blend.animate([{ opacity:1 }, { opacity:0 }],{duration:190,easing:'ease-out'});
  blendAnimation.addEventListener('finish',() => { blend.hidden = true; },{once:true});
}

function updateLocation(next) {
  current=next;
  const floor=floorOf(current);
  lastVisited.set(floor,current.id);
  reflectFloor(floor);
  title.textContent=current.name;
  const detail=document.getElementById('objektlink');
  detail.hidden=!current.detail;
  if (current.detail) detail.href=current.detail+'?v='+(data.assetRevision??data.iteration);
  else detail.removeAttribute('href');
  for (const button of nav.querySelectorAll('button[data-id]')) {
    if (button.dataset.id===current.id) button.setAttribute('aria-current','location');
    else button.removeAttribute('aria-current');
  }
  still.alt='Panorama · '+current.name;
}

function go(id,{walk=false}={}) {
  let next=data.orte.find(stop=>stop.id===id);
  if (!next) return;
  if (!walk && next.zugang && ![next.id,next.zugang].includes(current?.id)) {
    next=data.orte.find(stop=>stop.id===next.zugang);
  }
  const selected=++token;
  clearIndicator();
  if (current?.id===next.id && loaded) {
    moving=false;
    status.textContent=readyHint;
    if (!walk) reset();
    return;
  }
  moving=true;
  status.textContent=loaded ? 'Nächster Standort wird geladen …' : 'Panorama wird geladen …';
  const image=new Image();
  image.onload=() => {
    if (selected!==token) return;
    moving=false;
    const previous=current;
    const previousView={...look};
    const captured=capturePrevious();
    if (program) try {
      let imageData=image;
      const maxSize=gl.getParameter(gl.MAX_TEXTURE_SIZE);
      if (image.width>maxSize) {
        imageData=document.createElement('canvas');
        imageData.width=maxSize;
        imageData.height=Math.round(image.height*maxSize/image.width);
        imageData.getContext('2d').drawImage(image,0,0,imageData.width,imageData.height);
      }
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,imageData);
      if (gl.getError()!==gl.NO_ERROR) throw new Error('Textur konnte nicht geladen werden');
    } catch {
      if (loaded) {
        status.textContent='Dieser Standort konnte nicht geladen werden.';
        return;
      }
      program=undefined;
    }
    updateLocation(next);
    still.src=image.src;
    still.hidden=false;
    updateNearby();
    if (!program) {
      status.textContent='Panoramabild · 360°-Steuerung benötigt WebGL';
      return;
    }
    reset();
    if (walk && previous && !next.treppenblick && floorOf(previous)===floorOf(next) &&
        Number.isFinite(previous.heading) && Number.isFinite(next.heading)) {
      const world=previousView.yaw+(previous.heading-next.heading)*radians;
      look.yaw = wrapAngle(world);
      look.pitch = Math.max(-20 * radians, Math.min(20 * radians, previousView.pitch));
      look.fov = previousView.fov;
    }
    loaded=true;
    if (frame) cancelAnimationFrame(frame);
    status.textContent=readyHint;
    draw();
    canvas.classList.add('bereit');
    fadePrevious(captured);
  };
  image.onerror=()=>{
    if (selected===token) {
      moving=false;
      status.textContent='Panorama konnte nicht geladen werden';
    }
  };
  const imageURL=new URL(next.bild,document.baseURI);
  if (!next.bild.startsWith('data:')) imageURL.searchParams.set('v',String(next.bildRevision ?? data.assetRevision ?? data.iteration));
  image.src=imageURL.href;
}

function distanceBetweenPointers() {
  const [a, b] = pointers.values();
  return Math.hypot(a.x - b.x, a.y - b.y);
}

canvas.addEventListener('pointerdown', event => {
  if (!loaded || moving || event.button !== 0) return;
  clearIndicator();
  canvas.setPointerCapture(event.pointerId);
  const point = { id: event.pointerId, x: event.clientX, y: event.clientY };
  pointers.set(event.pointerId, point);
  if (pointers.size === 1) {
    drag = { ...point, moved: false, activation: token };
  } else {
    drag = undefined;
    pinch = { distance: Math.max(1, distanceBetweenPointers()), fov: look.fov };
    canvas.classList.remove('ziehen');
  }
});

canvas.addEventListener('pointermove', event => {
  const point = pointers.get(event.pointerId);
  if (!point) {
    if (pointers.size || event.pointerType !== 'mouse') return;
    const target = visibleTarget(event.clientX, event.clientY);
    if (!target) { clearIndicator(); return; }
    indicator.style.left = target.x + 'px';
    indicator.style.top = target.y + 'px';
    indicator.hidden = false;
    canvas.classList.add('bodenklick');
    return;
  }
  point.x = event.clientX;
  point.y = event.clientY;
  if (pinch && pointers.size >= 2) {
    const scale = pinch.distance / Math.max(1, distanceBetweenPointers());
    look.fov = Math.max(30 * radians, Math.min(115 * radians,
      2 * Math.atan(Math.tan(pinch.fov / 2) * scale)));
    scheduleDraw();
    return;
  }
  if (drag?.id !== event.pointerId) return;
  const dx = point.x - drag.x;
  const dy = point.y - drag.y;
  if (!drag.moved && Math.hypot(dx, dy) < 7) return;
  drag.moved = true;
  canvas.classList.add('ziehen');
  const speed = look.fov / Math.max(canvas.clientWidth, 1);
  turn(-dx * speed, dy * speed);
  drag.x = point.x;
  drag.y = point.y;
});

function finishPointer(event, activate) {
  const point = pointers.get(event.pointerId);
  if (!point) return;
  pointers.delete(event.pointerId);
  if (pointers.size < 2) pinch = undefined;
  const tap = activate && drag?.id === event.pointerId && !drag.moved && drag.activation === token &&
    Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 7;
  if (drag?.id === event.pointerId) drag = undefined;
  if (!pointers.size) canvas.classList.remove('ziehen');
  if (!tap) return;
  const target = visibleTarget(event.clientX, event.clientY);
  if (target) go(target.edge.ziel, { walk: true });
}
canvas.addEventListener('pointerup', event => finishPointer(event, true));
canvas.addEventListener('pointercancel', event => finishPointer(event, false));
canvas.addEventListener('lostpointercapture', event => finishPointer(event, false));
canvas.addEventListener('pointerleave', clearIndicator);
canvas.addEventListener('wheel', event => {
  if (!loaded) return;
  event.preventDefault();
  const mode = event.deltaMode;
  const height = Math.max(canvas.clientHeight, 1);
  const width = Math.max(canvas.clientWidth, 1);
  const dy = event.deltaY * (mode === 1 ? 16 : mode === 2 ? height : 1);
  // Desktop browsers expose trackpad pinch as a Ctrl-modified wheel event.
  if (event.ctrlKey) {
    if (dy) zoom(Math.min(8, Math.max(-8, dy * .072)));
    return;
  }
  const dx = event.deltaX * (mode === 1 ? 16 : mode === 2 ? width : 1);
  const speed = look.fov / width;
  if (dx || dy) turn(dx * speed, -dy * speed);
}, { passive: false });
canvas.addEventListener('keydown', event => {
  const keys = { ArrowLeft: [-.12, 0], ArrowRight: [.12, 0], ArrowUp: [0, .12], ArrowDown: [0, -.12] };
  if (event.key in keys) turn(...keys[event.key]);
  else if (event.key === '+' || event.key === '=') zoom(-8);
  else if (event.key === '-') zoom(8);
  else if (event.key === 'Home') reset();
  else return;
  event.preventDefault();
});
document.getElementById('weniger').addEventListener('click', () => zoom(9));
document.getElementById('mehr').addEventListener('click', () => zoom(-9));
document.getElementById('zentrieren').addEventListener('click', reset);
const fullscreen = document.getElementById('vollbild');
fullscreen.hidden = !document.fullscreenEnabled;
fullscreen.addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await viewport.requestFullscreen();
  } catch (error) {
    status.textContent = 'Vollbild ist in diesem Browser nicht verfügbar';
  }
});
new ResizeObserver(scheduleDraw).observe(canvas);

if (data?.orte.length) {
  try { setup(); } catch (error) { program = undefined; }
  if (data.stand) {
    const clock = new Intl.DateTimeFormat('de-CH', { timeZone: 'Europe/Zurich', day: '2-digit', month: '2-digit',
      year: 'numeric', hour: '2-digit', minute: '2-digit' });
    document.getElementById('stand').textContent = `Stand ${clock.format(new Date(data.stand))} Uhr`;
  }
  document.getElementById('format').textContent = `${data.orte.length} Standorte · ${data.breite} × ${data.breite / 2} px`;
  if (data.plan) {
    const plan = document.getElementById('architekturplan');
    plan.textContent = `Architekturplan · ${data.plan.version} (PDF)`;
    plan.href = data.plan.datei;
    if (data.plan.download) {
      plan.removeAttribute('target');
      plan.download = data.plan.download;
    }
    plan.hidden = false;
  }
  const groups = new Map();
  const floorNames = new Set(data.orte.map(floorOf));
  if (floorNames.size > 1) {
    for (const floor of floorNames) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.floor = floor;
      button.textContent = floor;
      button.setAttribute('aria-label', floor === 'EG' ? 'Erdgeschoss' : 'Untergeschoss');
      button.addEventListener('click', () => go(lastVisited.get(floor) ||
        data.orte.find(stop => floorOf(stop) === floor).id));
      floors.append(button);
    }
    floors.hidden = false;
  }
  let serviceGroup = false;
  for (const stop of data.orte) {
    if (stop.zwischen) continue;
    if (stop.id === 'office') serviceGroup = true;
    const floor = floorOf(stop);
    const area = stop.bereich || (serviceGroup ? 'Back of House' : 'Gästebereich');
    const key = `${floor} · ${area}`;
    if (!groups.has(key)) {
      const group = document.createElement('div');
      group.className = 'ortgruppe';
      group.dataset.floor = floor;
      const label = document.createElement('span');
      label.className = 'bereich';
      label.textContent = area;
      group.append(label);
      nav.append(group);
      groups.set(key, group);
    }
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.id = stop.id;
    button.textContent = stop.name;
    button.addEventListener('click', () => go(stop.id));
    groups.get(key).append(button);
  }
  go(data.orte[0].id);
} else {
  status.textContent = 'Der Rundgang wird vorbereitet';
}
