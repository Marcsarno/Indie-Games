#!/usr/bin/env python3
"""Installs the pinned Godot editor binary and only the web export template it needs.

The full export-template archive is about 1.3 GB, so the one 10 MB file we need is
read out of it with HTTP range requests instead of downloading everything.
Usage: python3 tools/setup_godot.py <install_dir>   (prints the path of the binary)
"""
import io, os, stat, sys, urllib.request, zipfile

VERSION = "4.7.2"
BASE = f"https://github.com/godotengine/godot/releases/download/{VERSION}-stable/"
EDITOR = f"Godot_v{VERSION}-stable_linux.x86_64"
TEMPLATES = f"Godot_v{VERSION}-stable_export_templates.tpz"
NEEDED = ["web_nothreads_release.zip"]


class HttpFile(io.RawIOBase):
    """A seekable read-only file over HTTP range requests."""

    def __init__(self, url):
        req = urllib.request.Request(url, headers={"Range": "bytes=0-0"})
        with urllib.request.urlopen(req) as r:
            self.url = r.geturl()
            self.size = int(r.headers["Content-Range"].split("/")[1])
        self.pos = 0

    def seekable(self):
        return True

    def readable(self):
        return True

    def tell(self):
        return self.pos

    def seek(self, off, whence=0):
        self.pos = off if whence == 0 else (self.pos + off if whence == 1 else self.size + off)
        return self.pos

    def readinto(self, b):
        n = min(len(b), self.size - self.pos)
        if n <= 0:
            return 0
        req = urllib.request.Request(self.url, headers={"Range": f"bytes={self.pos}-{self.pos + n - 1}"})
        with urllib.request.urlopen(req) as r:
            data = r.read()
        b[: len(data)] = data
        self.pos += len(data)
        return len(data)


def main():
    dest = os.path.abspath(sys.argv[1])
    os.makedirs(dest, exist_ok=True)
    binary = os.path.join(dest, EDITOR)
    if not os.path.exists(binary):
        with urllib.request.urlopen(BASE + EDITOR + ".zip") as r:
            data = r.read()
        zipfile.ZipFile(io.BytesIO(data)).extract(EDITOR, dest)
        os.chmod(binary, os.stat(binary).st_mode | stat.S_IEXEC)
    home = os.environ.get("XDG_DATA_HOME") or os.path.join(os.path.expanduser("~"), ".local", "share")
    tdir = os.path.join(home, "godot", "export_templates", f"{VERSION}.stable")
    os.makedirs(tdir, exist_ok=True)
    missing = [n for n in NEEDED if not os.path.exists(os.path.join(tdir, n))]
    if missing:
        remote = io.BufferedReader(HttpFile(BASE + TEMPLATES), buffer_size=4 * 1024 * 1024)
        with zipfile.ZipFile(remote) as z:
            for name in missing:
                with open(os.path.join(tdir, name), "wb") as f:
                    f.write(z.read("templates/" + name))
        with open(os.path.join(tdir, "version.txt"), "w") as f:
            f.write(f"{VERSION}.stable\n")
    print(binary)


if __name__ == "__main__":
    main()
