#!/usr/bin/env python3
"""Local server for build/web with the right file types. Usage: python3 tools/serve.py [port]"""
import functools, http.server, os, sys

root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "build", "web")
Handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=root)
http.server.SimpleHTTPRequestHandler.extensions_map.update(
    {".wasm": "application/wasm", ".pck": "application/octet-stream"})
port = int(sys.argv[1]) if len(sys.argv) > 1 else 8060
http.server.ThreadingHTTPServer(("0.0.0.0", port), Handler).serve_forever()
