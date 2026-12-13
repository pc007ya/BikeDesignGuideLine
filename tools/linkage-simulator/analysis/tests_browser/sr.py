import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':900})
        errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/work/mtb-linkage-sim.html#sim'); await pg.wait_for_timeout(1200)
        h=await pg.query_selector('#simeval h4:has-text("SRAM")'); await h.scroll_into_view_if_needed(); bb=await h.bounding_box()
        await pg.screenshot(path='sr1.png',clip={'x':0,'y':bb['y']-10,'width':1280,'height':620})
        print(errs); await b.close()
asyncio.run(main())
