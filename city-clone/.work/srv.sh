#!/bin/bash
# start the local test server on 8102 if it is not answering
if [ "$(curl -s -o /dev/null -w '%{http_code}' http://localhost:8102/index.html)" != "200" ]; then (cd "$(dirname "$0")/../viewer" && setsid nohup python3 -m http.server 8102 >/dev/null 2>&1 &); sleep 1.5; fi
