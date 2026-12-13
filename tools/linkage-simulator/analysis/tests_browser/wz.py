import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':900})
        errs=[]; pg.on('pageerror',lambda e: errs.append(str(e))); pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto('file:///home/claude/work/mtb-linkage-sim.html#guide'); await pg.wait_for_timeout(1200)
        await pg.screenshot(path='z0.png',clip={'x':0,'y':0,'width':1280,'height':900})
        await pg.click('[data-type=horst]'); await pg.wait_for_timeout(200)
        for i in range(3):
            await pg.click('#wnext'); await pg.wait_for_timeout(250)
        await pg.screenshot(path='z3.png',clip={'x':0,'y':150,'width':1280,'height':800})
        await pg.click('#wnext'); await pg.wait_for_timeout(250); await pg.click('#wnext'); await pg.wait_for_timeout(600)
        await pg.evaluate("const s=document.getElementById('wx');s.value=60;s.dispatchEvent(new Event('input',{bubbles:true}))"); await pg.wait_for_timeout(300)
        await pg.click('#wpin'); await pg.wait_for_timeout(300)
        await pg.screenshot(path='z5.png',full_page=True)
        print(errs); await b.close()
asyncio.run(main())
