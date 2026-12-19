import { expect, test } from '@playwright/test';
import { fixture } from './helpers';

test.describe('empty state and file safety', () => {
  test('loads Toolbox code only after navigation and supports direct links', async ({
    page,
  }) => {
    const toolboxRequests: string[] = [];
    page.on('request', (request) => {
      if (/\/ToolboxPage(?:\.tsx|-)/.test(request.url())) {
        toolboxRequests.push(request.url());
      }
    });
    await page.goto('/');
    await expect(page.locator('.empty-upload')).toBeVisible();
    expect(toolboxRequests).toHaveLength(0);

    await page.evaluate(() => {
      window.location.hash = '#toolbox/resize';
    });
    await expect(page.locator('#toolbox')).toBeVisible();
    await expect(page.locator('.toolkit-nav [aria-current="page"]')).toHaveText(
      /Resize/,
    );
    expect(toolboxRequests.length).toBeGreaterThan(0);

    await page.reload();
    await expect(page.locator('.toolkit-nav [aria-current="page"]')).toHaveText(
      /Resize/,
    );
    await expect(page.locator('#toolbox')).toBeFocused();
  });

  test('shows the bundled before/after demo and keeps the controls hidden', async ({
    page,
  }) => {
    await page.goto('/');

    await expect(
      page.getByRole('heading', { name: 'No disaster loaded' }),
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: 'The before / after' })).toBeVisible();

    const demoImages = page.locator('.sample-demo img');
    await expect(demoImages).toHaveCount(2);
    await expect
      .poll(async () =>
        demoImages.evaluateAll((images) =>
          images.every(
            (image) =>
              image instanceof HTMLImageElement &&
              image.complete &&
              image.naturalWidth > 0,
          ),
        ),
      )
      .toBe(true);

    // The duplicate control column only appears once a source exists.
    await expect(page.locator('.editor-controls')).toBeHidden();
    await expect(
      page.getByRole('slider', { name: 'How bad should the image look' }),
    ).toBeHidden();
    await expect(page.getByTestId('download-disaster')).toHaveCount(0);
  });

  test('surfaces the uploader in the first screen', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await expect(page.locator('.empty-upload')).toBeInViewport({ ratio: 1 });
  });

  test('clears the drop highlight even when a file is rejected', async ({ page }) => {
    await page.goto('/');
    const upload = page.locator('.empty-upload');
    const dataTransfer = await page.evaluateHandle(() => {
      const transfer = new DataTransfer();
      transfer.items.add(new File(['text'], 'notes.txt', { type: 'text/plain' }));
      return transfer;
    });
    await upload.dispatchEvent('dragenter', { dataTransfer });
    await expect(upload).toHaveText(/Drop to open/);
    await upload.dispatchEvent('drop', { dataTransfer });
    await expect(page.getByRole('alert')).toContainText('does not look like an image');
    await expect(upload).toHaveText(/Choose a file/);
  });

  test('can open the picker from the keyboard', async ({ page }) => {
    await page.goto('/');
    const upload = page.locator('.empty-upload');
    await expect(upload).toBeVisible();
    const chooser = page.waitForEvent('filechooser');
    await upload.press('Enter');
    const fileChooser = await chooser;
    await fileChooser.setFiles(fixture('dance.gif'));
    await expect(page.getByTestId('result-canvas')).toBeVisible({
      timeout: 45_000,
    });
  });

  test('rejects HEIC with an explanation and keeps the current workspace', async ({
    page,
  }) => {
    await page.goto('/');
    await page.getByTestId('file-input').setInputFiles(fixture('unsupported.heic'));

    await expect(
      page.getByRole('alert').filter({ hasText: /HEIC\/HEIF is not supported/i }),
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'No disaster loaded' }),
    ).toBeVisible();
  });

  test('rejects non-image files without creating a session', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('file-input').setInputFiles({
      name: 'definitely-not-a-photo.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('this is not an image'),
    });

    await expect(
      page.getByRole('alert').filter({ hasText: /does not look like an image/i }),
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'No disaster loaded' }),
    ).toBeVisible();
    await expect(page.locator('.preview-panel')).toHaveCount(0);
  });
});
