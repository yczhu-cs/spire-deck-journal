const { chromium } = require("playwright");
const assert = require("assert");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const p = await browser.newPage();
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto("http://127.0.0.1:5177");
    await p.waitForSelector(".tile");
    assert.deepStrictEqual(
      await p.evaluate(async () => {
        const { guides } = await import("/guide.ts");
        const { library, starter } = await import("/engine.ts");
        return guides.flatMap((gs, h) =>
          gs.flatMap((g) =>
            [
              ...Object.keys(starter(h)),
              ...g.slots.flatMap((s) => [
                s.id,
                ...s.alternatives.map((a) => a.id),
              ]),
            ]
              .filter((id) => !library(h)[id])
              .map((id) => [h, id]),
          ),
        );
      }),
      [],
    );
    const click = (s) => p.locator(s).first().click({ timeout: 2500 });
    await click(".heroes button:nth-child(2)");
    await click(".paths button:nth-child(2)");
    await click(".heroes button:first-child");
    await click(".add");
    await click(".face");
    await click('.dialog button:has-text("＋")');
    await click(".close");
    await p.reload();
    await p.waitForSelector(".tile");
    assert.equal(await p.innerText(".meter strong"), "13%");
    assert((await p.innerText("aside")).includes("突破极限"));
    await click(".tile.ok footer button");
    assert.equal(await p.innerText(".meter strong"), "8%");
    await click(".add");
    await click(".tabs button:last-child");
    for (let i = 0; i < 3; i++) await click(".results button:enabled");
    assert.equal(await p.locator(".box .line").count(), 3);
    await click(".switch button:last-child");
    assert.equal(await p.innerText(".meter strong"), "0%");
    await click(".switch button:first-child");
    await click(".wide");
    assert.equal(await p.locator(".dialog details .row").count(), 2);
    await click(".close");
    p.once("dialog", (d) => d.accept());
    await click("header button");
    await click(".dialog button:last-child");
    await click(".wide");
    assert((await p.innerText(".meter")).includes("共 10 张"));
    await click(".tabs button:last-child");
    for (const name of ["打击", "防御", "痛击"]) {
      await p.fill(".box input", name);
      await click(".results button:enabled");
    }
    assert((await p.innerText(".box")).includes("建议跳过"));
    await click(".tabs button:first-child");
    assert.deepStrictEqual(errors, []);
    for (let width of [1440, 1194, 1024, 390]) {
      await p.setViewportSize({ width, height: 820 });
      const dimensions = await p.evaluate(() => [
        document.body.scrollWidth,
        document.querySelector("aside").offsetLeft,
        Array.from(document.querySelectorAll(".tile,.face,footer")).filter(
          (x) => x.scrollWidth > x.clientWidth + 1,
        ).length,
      ]);
      assert.equal(dimensions[0], width);
      assert.equal(dimensions[2], 0);
      console.log(width, dimensions);
    }
  } finally {
    await browser.close();
  }
})();
