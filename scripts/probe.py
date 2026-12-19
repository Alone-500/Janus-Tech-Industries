from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=["--no-sandbox","--use-gl=swiftshader","--enable-unsafe-swiftshader"])
    pg=b.new_page(viewport={"width":800,"height":600})
    pg.on("console", lambda m: print("console",m.type,m.text) if m.type=="error" else None)
    pg.goto("http://localhost:5183/renderer.html", wait_until="load")
    pg.wait_for_function("window.ready instanceof Promise")
    pg.evaluate("window.ready")
    info = pg.evaluate("""
    () => {
      const out = {};
      for (const name of ['h1','geo']) {
        const g = window.__groups ? window.__groups[name] : null;
      }
      return out;
    }
    """)
    print(info)
    b.close()
