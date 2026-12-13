import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        pg=await b.new_page(viewport={'width':1280,'height':900})
        errs=[]; pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None); pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/work/mtb-linkage-sim.html'); await pg.wait_for_timeout(1500)
        await pg.fill('#tr','0'); 
        await pg.evaluate("document.getElementById('tr').value=60;document.getElementById('tr').dispatchEvent(new Event('input'))")
        await pg.wait_for_timeout(300); await pg.screenshot(path='full.png',clip={'x':50,'y':125,'width':700,'height':470}); await pg.click('[data-view=zoom]'); await pg.wait_for_timeout(300); await pg.screenshot(path='zoom.png',clip={'x':50,'y':125,'width':700,'height':470})
        await pg.screenshot(path='s1.png',full_page=True)
        await pg.set_viewport_size({'width':390,'height':800}); await pg.wait_for_timeout(500)
        await pg.screenshot(path='s2.png',full_page=False)
        print(errs)
        await b.close()
asyncio.run(main())
