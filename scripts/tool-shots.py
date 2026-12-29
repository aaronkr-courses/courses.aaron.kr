"""Screenshot every tool in _tools/<category>/<id>.md for the /tools/ page.

Usage (from the repo root):
    python scripts/tool-shots.py            # only tools without a screenshot yet
    python scripts/tool-shots.py --force    # redo all
    python scripts/tool-shots.py wokwi colab   # redo just these ids

Needs Microsoft Edge or Google Chrome (headless), Pillow, and Ruby (already installed for
Jekyll; used to read the YAML). Output: assets/img/tools/<id>.jpg, 480x300, ~20-40 KB.
Tools with `shot: false` are skipped and get the icon tile on the page.
"""
import json, os, subprocess, sys, tempfile
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "assets", "img", "tools")
SITE = "https://courses.aaron.kr"
BROWSERS = [
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
]

def load_tools():
    """Yield {id, url, shot} for every _tools/<category>/<id>.md (front matter read with Ruby's YAML)."""
    rb = ("require 'yaml'; require 'json'; puts JSON.generate(Dir[File.join(ARGV[0], '_tools', '*', '*.md')].sort.map { |f| "
          "(YAML.safe_load(File.read(f, encoding: 'utf-8')[/\\A---\\s*\\n(.*?)\\n---/m, 1]) || {}).merge('id' => File.basename(f, '.md')) })")
    for t in json.loads(subprocess.check_output(["ruby", "-e", rb, ROOT.replace(os.sep, "/")])):
        yield t

def shoot(browser, url, png):
    subprocess.run([browser, "--headless=new", "--disable-gpu", "--hide-scrollbars",
                    "--mute-audio", "--no-first-run", "--window-size=1280,800",
                    f"--virtual-time-budget={os.environ.get('SHOT_BUDGET', '8000')}", f"--screenshot={png}", url],
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=60)

def main():
    args = sys.argv[1:]
    force = "--force" in args
    only = {a for a in args if not a.startswith("--")}
    browser = next((b for b in BROWSERS if os.path.exists(b)), None)
    if not browser:
        sys.exit("No Edge/Chrome found.")
    os.makedirs(OUT, exist_ok=True)
    tmp = tempfile.mkdtemp()
    for t in load_tools():
        tid, url = t["id"], t.get("link") or t.get("url")
        if t.get("shot") is False or (only and tid not in only):
            continue
        dest = os.path.join(OUT, f"{tid}.jpg")
        if os.path.exists(dest) and not force and not only:
            continue
        if url.startswith("/"):
            url = SITE + url
        png = os.path.join(tmp, f"{tid}.png")
        try:
            shoot(browser, url, png)
            im = Image.open(png).convert("RGB").resize((480, 300), Image.LANCZOS)
            im.save(dest, "JPEG", quality=72, optimize=True, progressive=True)
            print(f"ok   {tid:24} {os.path.getsize(dest)//1024} KB")
        except Exception as e:  # noqa: BLE001 — report and keep going
            print(f"FAIL {tid:24} {e}")

if __name__ == "__main__":
    main()
