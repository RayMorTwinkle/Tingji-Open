"""Browser acceptance test. Install playwright and chromium or pass --browser."""
import argparse
import functools
import http.server
import json
import threading
import subprocess
import sys
from urllib.parse import urlsplit
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--browser')
    args = parser.parse_args()
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT / 'docs')
    with http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler) as server, sync_playwright() as runtime:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        browser = runtime.chromium.launch(executable_path=args.browser)
        try:
            for width in (390, 1280):
                page = browser.new_page(viewport={'width': width, 'height': 820})
                errors = []
                def local_requests_only(route):
                    url = route.request.url
                    if urlsplit(url).hostname == '127.0.0.1':
                        route.continue_()
                    else:
                        errors.append(f'External request: {urlsplit(url).hostname}')
                        route.abort()
                page.route('**/*', local_requests_only)
                page.on('pageerror', lambda exc: errors.append(str(exc)))
                page.goto(f'http://127.0.0.1:{server.server_port}/studio/')
                expect(page.locator('.cue')).to_have_count(3)
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
                page.locator('#play').click()
                page.wait_for_function('document.querySelector("audio").currentTime > 0.1')
                page.locator('#play').click()
                expect(page.locator('#state')).to_have_text('已暂停')
                page.locator('#next').click()
                expect(page.locator('#count')).to_contain_text('1 条译文')
                page.locator('#next').click()
                page.locator('#next').click()
                expect(page.locator('#next')).to_be_disabled()
                page.locator('#search').fill('窗户')
                expect(page.locator('.cue')).to_have_count(1)
                expect(page.locator('mark')).to_have_text('窗户')
                page.get_by_role('button', name='行内', exact=True).click()
                expect(page.locator('#rows')).to_have_attribute('data-layout', 'inline')
                page.locator('#search').fill('[.*]')
                expect(page.locator('#rows')).to_have_text('没有匹配的发言')
                page.locator('#search').fill('')
                for fmt in ('md','srt','json'):
                    page.locator('#format').select_option(fmt)
                    with page.expect_download() as event:
                        page.locator('#export').click()
                    text = event.value.path().read_text()
                    assert '窗户' in text and 'calendar' in text
                    if fmt == 'json':
                        assert len(json.loads(text)['segments']) == 3
                        rendered = subprocess.run(
                            [sys.executable, '-m', 'tingji', 'render', str(event.value.path()),
                             '--format', 'srt'], cwd=ROOT, check=True, capture_output=True, text=True)
                        assert '窗户' in rendered.stdout and 'calendar' in rendered.stdout
                page.locator('.rail button').first.click()
                expect(page.locator('#count')).to_contain_text('0 条译文')
                assert not errors, errors
                page.close()
                print(f'{width}px: playback, alignment, search, layout, export and rewind passed')
        finally:
            browser.close()
            server.shutdown()

if __name__ == '__main__':
    main()
