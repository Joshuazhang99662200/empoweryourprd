from pathlib import Path
from shutil import which
from PIL import Image
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
out = root / 'capture-output'
out.mkdir(exist_ok=True)
frames = []
durations = []

with sync_playwright() as p:
    chrome = which('google-chrome')
    browser = p.chromium.launch(headless=True, **({'executable_path': chrome} if chrome else {}))
    page = browser.new_page(viewport={'width': 1200, 'height': 740}, device_scale_factor=1)
    page.goto((root / 'examples' / 'demo.html').as_uri())
    page.wait_for_function("document.querySelectorAll('#screen-nav .screen-button').length === 3")
    assert page.locator('#product-name').inner_text() == 'Team Planner'

    def capture(name, duration=1700):
        page.wait_for_timeout(150)
        path = out / f'{len(frames):02d}-{name}.png'
        page.screenshot(path=str(path), animations='disabled')
        frames.append(Image.open(path).convert('RGB'))
        durations.append(duration)

    capture('prd', 2200)
    page.locator('button[data-tab=spec]').click()
    assert page.locator('.spec-item').count() == 2
    capture('spec')
    page.locator('button[data-tab=changes]').click()
    assert page.locator('.change-card').count() == 4
    capture('changes')
    page.locator('button[data-tab=acceptance]').click()
    assert page.locator('.check').count() == 3
    capture('acceptance', 1300)
    page.locator('[data-check="0"]').check()
    assert page.locator('[data-check="0"]').is_checked()
    capture('review-check', 1500)
    page.locator('button[data-tab=prd]').click()
    page.locator('#open-state-map').click()
    assert page.locator('#state-dialog').is_visible()
    capture('state-map')
    page.get_by_role('button', name='Review task detail').click()
    assert page.locator('#inspector-title').inner_text() == 'Task detail'
    capture('task-detail')
    page.locator('button[data-screen-index="2"]').click()
    assert page.locator('#inspector-title').inner_text() == 'Release summary'
    page.locator('button[data-tab=spec]').click()
    capture('release-spec', 2200)
    browser.close()

# Full-resolution capture and compact, directly embeddable looping GIF.
frames[0].save(out / 'prd-demo.png', optimize=True)
small = [im.resize((1100, 678), Image.Resampling.LANCZOS) for im in frames]
palette = Image.new('RGB', (1100, 678 * len(small)))
for i, im in enumerate(small):
    palette.paste(im, (0, 678 * i))
palette = palette.quantize(colors=160, method=Image.Quantize.MEDIANCUT)
gif_frames = [im.quantize(palette=palette, dither=Image.Dither.NONE) for im in small]
gif_frames[0].save(out / 'prd-demo.gif', save_all=True, append_images=gif_frames[1:], duration=durations, loop=0, optimize=True, disposal=1)
for f in out.glob('[0-9][0-9]-*.png'):
    f.unlink()
print(f'Captured {len(frames)} real UI states.')
