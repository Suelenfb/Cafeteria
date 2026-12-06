import { test, expect, devices } from '@playwright/test';

// Emula iPhone com motor WebKit (Safari)
test.use({ ...devices['iPhone 14'] });

test.describe('Comportamento do vídeo do Hero no iOS', () => {
  test('1. Começa sozinho sem tocar (modo normal)', async ({ page }) => {
    await page.goto('http://localhost:5173');

    const video = page.locator('video').first();
    await expect(video).toBeVisible();

    // Aguarda o vídeo sair do estado pausado automaticamente
    await expect.poll(async () => {
      return await video.evaluate((el: HTMLVideoElement) => !el.paused && el.readyState >= 2);
    }).toBe(true);
  });

  test('2. Pausa ao rolar para longe e retoma ao voltar', async ({ page }) => {
    await page.goto('http://localhost:5173');

    const video = page.locator('video').first();
    await expect.poll(async () => video.evaluate((el: HTMLVideoElement) => !el.paused)).toBe(true);

    // Rola para o final da página (fora da área visível do hero)
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

    await expect.poll(async () => {
      return await video.evaluate((el: HTMLVideoElement) => el.paused);
    }).toBe(true);

    // Volta para o topo
    await page.evaluate(() => window.scrollTo(0, 0));

    await expect.poll(async () => {
      return await video.evaluate((el: HTMLVideoElement) => !el.paused);
    }).toBe(true);
  });

  test('3. iPhone em Modo Pouca Energia: exibe só o poster até o primeiro toque', async ({ page }) => {
    // Simula a política do iOS Low Power Mode bloqueando play() automático antes de interação
    await page.addInitScript(() => {
      let userInteracted = false;
      const unlock = () => { userInteracted = true; };
      window.addEventListener('pointerdown', unlock, { capture: true, once: true });
      window.addEventListener('touchstart', unlock, { capture: true, once: true });

      const originalPlay = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function () {
        if (!userInteracted) {
          return Promise.reject(new DOMException('The request is not allowed by the user agent.', 'NotAllowedError'));
        }
        return originalPlay.apply(this, arguments as any);
      };
    });

    await page.goto('http://localhost:5173');

    const video = page.locator('video').first();
    await expect(video).toBeVisible();

    // Garante que o atributo poster está definido e o vídeo permanece pausado no frame 0
    const stateBeforeTap = await video.evaluate((el: HTMLVideoElement) => ({
      paused: el.paused,
      currentTime: el.currentTime,
      hasPoster: Boolean(el.getAttribute('poster')),
    }));

    expect(stateBeforeTap.hasPoster).toBe(true);
    expect(stateBeforeTap.paused).toBe(true);
    expect(stateBeforeTap.currentTime).toBe(0);

    // Simula o primeiro toque na tela do iPhone
    await page.touchscreen.tap(150, 300);

    // Após o toque, o vídeo deve iniciar a reprodução
    await expect.poll(async () => {
      return await video.evaluate((el: HTMLVideoElement) => !el.paused);
    }).toBe(true);
  });
});