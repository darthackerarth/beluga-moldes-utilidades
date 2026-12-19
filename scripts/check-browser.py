"""Após npm run preview, rode com Playwright Python e Chromium instalados."""
from pathlib import Path
from urllib.parse import urlsplit, parse_qs
from playwright.sync_api import sync_playwright
import shutil

base = 'http://127.0.0.1:4173'
paths = sorted('/'+str(p.relative_to('out')) for p in Path('out').rglob('*.html'))
Path(".qa").mkdir(exist_ok=True)
errors, links = [], set()
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(reduced_motion="reduce")
    page.set_default_timeout(5000)
    page.on('response', lambda r: errors.append((r.url,r.status)) if r.status>=400 else None)
    page.on('pageerror', lambda error: errors.append(str(error)))
    for width in (320,375,768,1024,1440,1920):
        page.set_viewport_size({'width':width,'height':900})
        for file in paths:
            route=file.removesuffix("index.html")
            assert page.goto(base+route).ok, route
            if route=='/contato/':
                page.wait_for_selector('form')
            page.evaluate('document.fonts.ready')
            page.evaluate("Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()}))")
            if page.evaluate('document.documentElement.scrollWidth')>width:
                errors.append((route,width,page.evaluate("[...document.querySelectorAll('*')].filter(e=>e.getBoundingClientRect().right>innerWidth+1).slice(0,6).map(e=>e.className)")))
            links.update(page.locator('a[href*="?tipo="]').evaluate_all('a=>a.map(e=>e.href)'))
            if route=='/':
                if width in (320,1440):
                    page.screenshot(path=f'.qa/home{width}.png')
                if width<1050:
                    page.locator('.menu-toggle').click()
                    assert page.locator('.mobile-nav').is_visible()
                    page.keyboard.press("Escape")
                    page.locator('.menu-toggle').click()
                    page.locator('.mobile-nav a[href="/produtos/"]').click()
                    page.wait_for_url(base+'/produtos/')
            if route=='/produtos/':
                for index,count in [(1,5),(2,1),(3,1),(0,7)]:
                    page.locator('.catalog-filters button').nth(index).click()
                    assert page.locator('.product-card').count()==count
        print(width,len(paths),errors[:3],flush=True)
    page.set_viewport_size({"width":320,"height":800})
    for url in sorted(links):
        page.goto(url)
        params=parse_qs(urlsplit(url).query)
        topic=page.locator('select[name=assunto]').input_value()
        assert topic==params.get('interesse',['Injeção plástica'])[0],url
        assert not page.locator('form').evaluate('f=>f.checkValidity()')
        for control in page.locator('.fields input,.fields textarea').all():
            name=control.get_attribute('name')
            control.fill({'telefone':'(11) 00000-0000','email':'teste@example.invalid','cnpj':'00000000000000','quantidade':'50'}.get(name,'Teste & ação'))
        if page.locator('[name=molde]').count():
            page.select_option('[name=molde]',label='Sim')
        assert page.locator('form').evaluate('f=>f.checkValidity()'),page.locator(':invalid').evaluate_all('els=>els.map(e=>e.name)')
        page.locator('button[type=submit]').first.click()
        dest=urlsplit(page.locator('form a[href^="https://wa.me/"]').get_attribute('href'))
        msg=parse_qs(dest.query)['text'][0]
        assert topic in msg and 'Teste & ação' in msg and dest.path=='/'
        assert page.evaluate("document.documentElement.scrollWidth")<=320
        page.fill('[name=nome]',' ')
        assert not page.locator('form').evaluate('f=>f.checkValidity()')
        assert not page.locator('form [role=status]').count()
    for index in (0,1,2):
        page.locator('[aria-label="Tipo de interesse"] button').nth(index).click()
        assert page.locator('[aria-label="Tipo de interesse"] button').nth(index).get_attribute('aria-pressed')=='true'
    print(len(links),'consultas',browser.version)
    browser.close()
assert not errors,errors[:8]
