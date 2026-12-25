"""Check the six slide-5 clips without requiring proprietary codecs in Chromium."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
from fastapi.testclient import TestClient
from server.app import app

PITCH = Path(__file__).resolve().parents[1] / 'assets' / 'jakarta'


def test_jakarta_entry_and_streaming():
    client = TestClient(app)
    for i in range(1, 7):
        response = client.get(f'/assets/jakarta/{i}.mp4', headers={'Range': 'bytes=0-99'})
        assert response.status_code == 206 and len(response.content) == 100
        assert response.headers['content-type'] == 'video/mp4'

    def serve(route):
        request = route.request
        if not request.url.startswith('http://testserver/'):
            return route.abort()
        response = client.get(request.url)
        route.fulfill(status=response.status_code, headers=dict(response.headers), body=response.content)

    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('SIMPUL_TEST_CHROME') or None)
        page = browser.new_page(service_workers='block')
        page.route('**/*', serve)
        page.goto('http://testserver/', wait_until='commit')
        page.wait_for_url('**/assets/jakarta/index.html')
        assert page.locator('video').count() == 6
        page.locator('a[href="#tim"]').click()
        assert page.locator('.crew-person').count() == 5
        assert page.locator('.crew-links a[href*="linkedin.com"]').count() == 1
        assert not set('·/|;—').intersection(page.locator('body').inner_text())
        page.locator('.crew input').check()
        motion = page.locator('.crew-east,.crew-south,.crew-red,.crew-amber,.crew-green')
        assert motion.count() == 7
        assert motion.evaluate_all("els => els.every(el => getComputedStyle(el).animationPlayState === 'paused')")
        page.emulate_media(reduced_motion='reduce')
        assert motion.evaluate_all("els => els.every(el => getComputedStyle(el).animationName === 'none')")
        page.set_viewport_size({'width': 375, 'height': 812})
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.get_by_text('Lab Fatmawati', exact=False).first.click()
        page.wait_for_selector('.mc-hero')
        assert page.locator('.topbar').evaluate("el => getComputedStyle(el).backgroundColor") == 'rgb(255, 223, 19)'
        assert '—' not in page.locator('body').inner_text()
        browser.close()


def test_jakarta_pitch():
    chrome = os.getenv('SIMPUL_TEST_CHROME')
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=chrome or None)
        page = browser.new_page(viewport={'width': 375, 'height': 810})
        page.goto(os.getenv('SIMPUL_TEST_URL', (PITCH / 'index.html').as_uri()))
        page.wait_for_selector('#modes button')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert page.locator('.hero').evaluate("el => getComputedStyle(el, '::before').backgroundColor") == 'rgb(255, 223, 19)'
        page.emulate_media(reduced_motion='reduce')
        page.wait_for_function("document.querySelector('#play').textContent === 'Putar'")
        page.locator('#restart').click()
        assert page.locator('#seek').input_value() == '0'
        page.locator('#play').click()
        page.wait_for_function("Number(document.querySelector('#seek').value) > 5")
        page.locator('#play').click()
        assert page.locator('#play').inner_text() == 'Putar'
        page.locator('#seek').fill('600')
        assert page.locator('#clock').inner_text() == '6 dtk'
        canvas = page.locator('#junction')
        frames = set()
        for button in page.locator('.scenario button').all():
            button.click()
            frames.add(canvas.evaluate('el => el.toDataURL()'))
        assert len(frames) == 3
        page.locator('.categories button').last.click()
        assert page.locator('#library details:visible').count() == 2
        page.locator('#query').fill('vivado')
        assert page.locator('#library details:visible').count() == 1
        page.locator('#library details:visible summary').click()
        assert page.locator('#library details[open] a').first.get_attribute('href').endswith('IMPLEMENTATION_STATUS.md')
        page.locator('#clear').click()
        assert page.locator('#library details:visible').count() == 11
        assert page.locator('#library details[open]').count() == 0
        for i, mode in enumerate(['Standard balanced', 'Corridor flush', 'Disruption bypass', 'Transit gate']):
            page.locator('#modes button').nth(i).click()
            assert page.locator('#mode').inner_text() == mode
        clips = page.locator('video')
        assert clips.count() == 6
        for i in range(6):
            video = clips.nth(i)
            assert video.get_attribute('src') == f'{i+1}.mp4'
            assert ('tergenang' if i >= 3 else 'kering') in video.get_attribute('aria-label')
            assert (PITCH / video.get_attribute('poster')).is_file()
            with (PITCH / video.get_attribute('src')).open('rb') as media:
                assert media.read(8)[4:] == b'ftyp'
        if chrome:
            for row in page.locator('article').all():
                row.locator('.play').click()
                page.wait_for_function('(row) => [...row.querySelectorAll("video")].every(v => v.currentTime > 0)', arg=row.element_handle())
                row.locator('.play').click()
                assert row.evaluate('row => [...row.querySelectorAll("video")].every(v=>v.paused)')
            durations = clips.evaluate_all('vs => vs.map(v => v.duration)')
            assert all(2.5 < t < 2.8 if i == 3 else 29.9 < t < 30.1 for i, t in enumerate(durations))
        browser.close()
