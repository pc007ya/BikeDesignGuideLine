import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':900})
        errs=[]; pg.on('pageerror',lambda e: errs.append(str(e))); pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto('file:///home/claude/work/mtb-linkage-sim.html#reverse'); await pg.wait_for_timeout(800)
        await pg.set_input_files('#rvfile','testbike.jpg'); await pg.wait_for_timeout(800)
        await pg.select_option('#rvtype','lsp'); await pg.wait_for_timeout(200)
        # set specs
        for k,v in [('wb','1257'),('rw','380'),('rwf','380'),('travel','170'),('e2eN','205'),('strokeN','65'),('cs','448'),('drop','28')]:
            await pg.fill(f'[data-s={k}]',v); await pg.dispatch_event(f'[data-s={k}]','change')
        s=0.55*1400/1400
        bb=(640,560)
        pts={'BB':(0,0),'A':(-447,28),'FA':(810,28),'P':(-27.5,72.7),'J2':(-43.7,271),'Q':(40,243.3),'D':(31.6,312.5),'E':(192.6,185.7)}
        box=await (await pg.query_selector('#rvsvg')).bounding_box()
        k=box['width']/1400
        for key,(x,y) in pts.items():
            await pg.click(f'[data-pk={key}]')
            px=bb[0]+x*0.55; py=bb[1]-y*0.55
            await pg.mouse.click(box['x']+px*k, box['y']+py*k)
            await pg.wait_for_timeout(60)
        await pg.screenshot(path='rv1.png',clip={'x':0,'y':300,'width':1280,'height':900})
        print(await pg.inner_text('#rvchk'))
        await pg.click('#rvrun'); await pg.wait_for_timeout(800)
        await pg.evaluate("const s=document.getElementById('rvx');s.value=80;s.dispatchEvent(new Event('input'))"); await pg.wait_for_timeout(300)
        await pg.screenshot(path='rv2.png',full_page=True)
        print(await pg.inner_text('#rvkpi'))
        print(errs); await b.close()
asyncio.run(main())
