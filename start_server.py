from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
import os, re, webbrowser
ROOT=Path(__file__).resolve().parent
class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*a,**k): super().__init__(*a,directory=str(ROOT),**k)
    def send_head(self):
        path=Path(self.translate_path(self.path)).resolve()
        if not path.is_relative_to(ROOT): self.send_error(404); return None
        if path.is_dir(): path=path/'index.html'
        if not path.is_file(): self.send_error(404); return None
        f=path.open('rb'); size=path.stat().st_size
        start,end=0,size-1
        match=re.fullmatch(r'bytes=(\d+)-(\d*)',self.headers.get('Range',''))
        if match:
            start=int(match[1]); end=min(int(match[2]) if match[2] else end,end)
            if start>end:
                f.close(); self.send_response(416); self.send_header('Content-Range',f'bytes */{size}'); self.send_header('Content-Length','0'); self.end_headers(); return None
        self.send_response(206 if match else 200)
        self.send_header('Content-Type',self.guess_type(str(path)))
        self.send_header('Content-Length',str(end-start+1)); self.send_header('Accept-Ranges','bytes')
        if match: self.send_header('Content-Range',f'bytes {start}-{end}/{size}')
        self.end_headers(); f.seek(start); self.remaining=end-start+1; return f
    def copyfile(self,source,outputfile):
        while self.remaining>0:
            data=source.read(min(self.remaining,262144))
            if not data: break
            try: outputfile.write(data)
            except (BrokenPipeError,ConnectionResetError): break
            self.remaining-=len(data)
server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
url=f'http://127.0.0.1:{server.server_port}/index.html'
print(url,flush=True)
if not os.environ.get('VISAVIS_NO_OPEN'): webbrowser.open(url)
try: server.serve_forever()
except KeyboardInterrupt: pass
finally: server.server_close()
