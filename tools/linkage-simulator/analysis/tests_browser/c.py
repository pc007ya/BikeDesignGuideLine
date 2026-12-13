import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':900})
        errs=[]; pg.on('pageerror',lambda e: errs.append(str(e))); pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto('file:///home/claude/work/mtb-linkage-sim.html#compare'); await pg.wait_for_timeout(1500)
        await pg.screenshot(path='c1.png',full_page=True)
        await pg.click('[data-cview=zoom]'); await pg.evaluate("document.getElementById('ct').value=80;document.getElementById('ct').dispatchEvent(new Event('input'))"); await pg.wait_for_timeout(400)
        el=await pg.query_selector('#ok'); await el.scroll_into_view_if_needed(); bb=await el.bounding_box()
        await pg.screenshot(path='c2.png',clip={'x':0,'y':bb['y']-40,'width':1280,'height':bb['height']+300})
        await pg.click('[data-tab=sim]'); await pg.wait_for_timeout(400); await pg.screenshot(path='c3.png',clip={'x':0,'y':0,'width':1280,'height':400})
        print(errs); await b.close()
asyncio.run(main())
