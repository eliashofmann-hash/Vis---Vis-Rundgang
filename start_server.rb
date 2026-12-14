# Lokaler statischer Server; ausschliesslich 127.0.0.1, keine Installation.
require 'socket'
require 'uri'
root = File.realpath(File.dirname(__FILE__))
server = TCPServer.new('127.0.0.1', 0)
port = server.addr[1]
url = "http://127.0.0.1:#{port}/index.html"
puts "#{url}\nTerminal offen lassen. Beenden: Ctrl+C."
system('/usr/bin/open', url)
types = {'.html'=>'text/html; charset=utf-8','.js'=>'text/javascript; charset=utf-8','.css'=>'text/css; charset=utf-8','.jpg'=>'image/jpeg','.webp'=>'image/webp','.svg'=>'image/svg+xml','.mp4'=>'video/mp4','.m4a'=>'audio/mp4','.pdf'=>'application/pdf','.json'=>'application/json','.txt'=>'text/plain; charset=utf-8','.md'=>'text/plain; charset=utf-8'}
loop do
  socket = server.accept
  Thread.new(socket) do |client|
    begin
      request = client.gets
      next unless request
      method, target = request.split(' ',3)
      headers = {}
      while (line = client.gets) && line != "\r\n"
        k,v = line.split(':',2)
        headers[k.downcase] = v.to_s.strip
      end
      path = URI::DEFAULT_PARSER.unescape(target.split('?',2)[0])
      path = '/index.html' if path == '/'
      file = File.expand_path('.' + path, root)
      if !['GET','HEAD'].include?(method) || !(file.start_with?(root + File::SEPARATOR)) || !File.file?(file) || !File.realpath(file).start_with?(root + File::SEPARATOR)
        client.write "HTTP/1.1 404 Not Found\r\nContent-Length: 0\r\nConnection: close\r\n\r\n"
        next
      end
      size = File.size(file); first = 0; last = size - 1; status = '200 OK'
      if (match = /bytes=(\d+)-(\d*)/.match(headers['range'].to_s))
        first = match[1].to_i
        last = [match[2].empty? ? last : match[2].to_i, last].min
        if first > last
          client.write "HTTP/1.1 416 Range Not Satisfiable\r\nContent-Range: bytes */#{size}\r\nContent-Length: 0\r\nConnection: close\r\n\r\n"
          next
        end
        status = '206 Partial Content'
      end
      count = last - first + 1
      client.write "HTTP/1.1 #{status}\r\nContent-Type: #{types[File.extname(file)] || 'application/octet-stream'}\r\nContent-Length: #{count}\r\nAccept-Ranges: bytes\r\nConnection: close\r\n"
      client.write "Content-Range: bytes #{first}-#{last}/#{size}\r\n" if status.start_with?('206')
      client.write "\r\n"
      if method == 'GET'
        File.open(file,'rb') do |f|
          f.seek(first)
          while count > 0
            data=f.read([count,262144].min)
            break unless data
            client.write(data)
            count -= data.bytesize
          end
        end
      end
    rescue IOError, SystemCallError, ArgumentError
    ensure
      client.close
    end
  end
end
