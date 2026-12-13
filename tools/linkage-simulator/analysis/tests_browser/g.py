import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':900})
        errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/work/mtb-linkage-sim.html'); await pg.wait_for_timeout(1000)
        await pg.select_option('#cogsel','51'); await pg.wait_for_timeout(300)
        print(await pg.inner_text('#gearinfo'), await pg.inner_text('#gearl'), (await pg.inner_text('#slab'))[:80].replace('\n',' '))
        await pg.select_option('#cogsel','10'); await pg.wait_for_timeout(300)
        print(await pg.inner_text('#gearl'), (await pg.inner_text('#slab'))[:80].replace('\n',' '))
        await pg.screenshot(path='g.png',clip={'x':760,'y':120,'width':500,'height':560}); print(errs); await b.close()
asyncio.run(main())
