import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':900})
        errs=[]; pg.on('pageerror',lambda e: errs.append(str(e))); pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto('file:///home/claude/work/mtb-linkage-sim.html'); await pg.wait_for_timeout(1000)
        await pg.click('#showF'); await pg.evaluate("document.getElementById('tr').value=50;document.getElementById('tr').dispatchEvent(new Event('input'))"); await pg.wait_for_timeout(300)
        await pg.screenshot(path='f1.png',clip={'x':40,'y':110,'width':1220,'height':760})
        await pg.click('[data-view=zoom]'); await pg.wait_for_timeout(300)
        await pg.screenshot(path='f2.png',clip={'x':40,'y':120,'width':720,'height':480})
        el=await pg.query_selector('#c5'); await el.scroll_into_view_if_needed(); await pg.wait_for_timeout(200)
        bb=await el.bounding_box(); await pg.screenshot(path='f3.png',clip={'x':0,'y':bb['y']-60,'width':1280,'height':bb['height']+80})
        print(errs); await b.close()
asyncio.run(main())
