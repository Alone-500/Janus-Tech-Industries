import os
from playwright.sync_api import sync_playwright

BASE = "http://localhost:5183/renderer.html"
OUT = "/tmp/claude-0/-home-claude/124c431b-7762-556e-ae6a-0b400d97e380/scratchpad/janus-site/public/frames"
SCENES = [("h1", 48), ("geo", 48)]

with sync_playwright() as p:
    b = p.chromium.launch(args=["--no-sandbox", "--use-gl=swiftshader", "--enable-unsafe-swiftshader"])
    pg = b.new_page(viewport={"width": 1600, "height": 1500})
    pg.on("console", lambda m: print("console", m.type, m.text) if m.type == "error" else None)
    pg.on("pageerror", lambda e: print("pageerror", e))
    pg.goto(BASE, wait_until="load")
    pg.wait_for_function("window.ready instanceof Promise")
    pg.evaluate("window.ready")
    print("models loaded")
    for aspect in ("d", "m"):
        pg.evaluate("(a) => window.setAspect(a)", aspect)
        for name, frames in SCENES:
            pg.evaluate("(n) => window.setScene(n)", name)
            outdir = f"{OUT}/{aspect}/{name}"
            os.makedirs(outdir, exist_ok=True)
            for i in range(frames):
                t = i / (frames - 1)
                pg.evaluate("([n,t]) => window.setT(n,t)", [name, t])
                pg.locator("#c").screenshot(path=f"{outdir}/f{i:03d}.png")
            print(aspect, name, "done")
    b.close()
