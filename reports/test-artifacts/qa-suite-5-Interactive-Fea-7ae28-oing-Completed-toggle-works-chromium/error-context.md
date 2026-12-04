# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: qa-suite.spec.ts >> 5. Interactive Features & Navigation >> Projects page Ongoing/Completed toggle works
- Location: tests\qa-suite.spec.ts:225:3

# Error details

```
Error: expect(locator).toHaveAttribute(expected) failed

Locator:  getByRole('button', { name: /Completed Projects/i })
Expected: "true"
Received: ""
Timeout:  10000ms

Call log:
  - Expect "toHaveAttribute" getByRole('button', { name: /Completed Projects/i }) with timeout 10000ms
  - waiting for getByRole('button', { name: /Completed Projects/i })
    21 × locator resolved to <button type="button" class="group inline-flex items-center gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer bg-gradient-to-r from-[#153D16] via-[#245e1a] to-brand-primary text-white shadow-sm shadow-brand-primary/30">…</button>
       - unexpected value "null"

```

```yaml
- button "Completed Projects 6"
```

# Test source

```ts
  133 |     expect(missingSecurityHeaders, `Missing security headers: ${missingSecurityHeaders.join(", ")}`).toEqual([]);
  134 |   });
  135 | });
  136 | 
  137 | test.describe("3. Images, Media & Internal Links Verification", () => {
  138 |   for (const route of ["/", "/about", "/services", "/projects", "/gallery", "/contact"]) {
  139 |     test(`All visible images load properly on ${route}`, async ({ page }) => {
  140 |       await page.goto(route, { waitUntil: "domcontentloaded" });
  141 |       await page.waitForLoadState("networkidle").catch(() => {});
  142 | 
  143 |       const brokenImages = await page.evaluate(async () => {
  144 |         const imgs = Array.from(document.querySelectorAll("img"));
  145 |         const broken: { src: string; alt: string }[] = [];
  146 |         for (const img of imgs) {
  147 |           img.scrollIntoView({ behavior: "instant", block: "center" });
  148 |           if (!img.complete) {
  149 |             await new Promise<void>((resolve) => {
  150 |               const timer = setTimeout(resolve, 6000);
  151 |               img.addEventListener("load", () => { clearTimeout(timer); resolve(); }, { once: true });
  152 |               img.addEventListener("error", () => { clearTimeout(timer); resolve(); }, { once: true });
  153 |             });
  154 |           }
  155 |           if (img.naturalWidth === 0) {
  156 |             broken.push({ src: img.getAttribute("src") || "", alt: img.alt || "" });
  157 |           }
  158 |         }
  159 |         return broken;
  160 |       });
  161 | 
  162 |       expect(brokenImages, `Broken images on ${route}`).toEqual([]);
  163 |     });
  164 |   }
  165 | });
  166 | 
  167 | test.describe("4. Forms & Validation Testing", () => {
  168 |   test("Contact form validates required fields, rejects invalid name/phone/email, and submits cleanly", async ({
  169 |     page,
  170 |   }) => {
  171 |     await page.goto("/contact?service=3D%20Elevation", { waitUntil: "domcontentloaded" });
  172 | 
  173 |     // Check preselected service from query param
  174 |     const topicSelect = page.locator("#form-service");
  175 |     await expect(topicSelect).toHaveValue("3D Elevation");
  176 | 
  177 |     // 1. Submit empty form -> should show validation errors
  178 |     await page.getByRole("button", { name: /Send Message/i }).click();
  179 |     await expect(page.getByText(/Please enter your name/i)).toBeVisible();
  180 |     await expect(page.getByText(/Enter a valid 10-digit mobile number/i)).toBeVisible();
  181 |     await expect(page.getByText(/Please describe your requirement/i)).toBeVisible();
  182 | 
  183 |     // 2. Invalid phone & email
  184 |     await page.fill("#form-name", "Arun Kumar");
  185 |     await page.fill("#form-phone", "12345");
  186 |     await page.fill("#form-email", "not-an-email");
  187 |     await page.fill("#form-message", "Need 3D elevation for my new 2BHK home in Coimbatore.");
  188 |     await page.getByRole("button", { name: /Send Message/i }).click();
  189 | 
  190 |     await expect(page.getByText(/Enter a valid 10-digit mobile number/i)).toBeVisible();
  191 |     await expect(page.getByText(/Enter a valid email address/i)).toBeVisible();
  192 | 
  193 |     // 3. Valid WhatsApp submission
  194 |     await page.fill("#form-phone", "+91 98765 43210");
  195 |     await page.fill("#form-email", "arun@example.com");
  196 |     await page.evaluate(() => {
  197 |       (window as unknown as { __openedUrl?: string }).__openedUrl = undefined;
  198 |       window.open = ((url?: string | URL) => {
  199 |         (window as unknown as { __openedUrl?: string }).__openedUrl = String(url);
  200 |         return null;
  201 |       }) as typeof window.open;
  202 |     });
  203 |     await page.getByRole("button", { name: /Send Message/i }).click();
  204 | 
  205 |     await expect(page.getByText(/WhatsApp has opened/i)).toBeVisible();
  206 |     const openedUrl = await page.evaluate(() => (window as unknown as { __openedUrl?: string }).__openedUrl);
  207 |     expect(openedUrl).toContain("https://wa.me/");
  208 |     expect(openedUrl).toContain("Arun%20Kumar");
  209 |   });
  210 | 
  211 |   test("Service detail page interactive sidebar and FAQ accordion work", async ({ page }) => {
  212 |     await page.goto("/services/building-construction", { waitUntil: "domcontentloaded" });
  213 |     await expect(page.getByRole("heading", { level: 1 })).toContainText(/Construction/i);
  214 |     const firstFaqBtn = page.locator("section[aria-label*='FAQ' i] button, button[aria-expanded]").first();
  215 |     if (await firstFaqBtn.isVisible()) {
  216 |       const before = await firstFaqBtn.getAttribute("aria-expanded");
  217 |       await firstFaqBtn.click();
  218 |       const after = await firstFaqBtn.getAttribute("aria-expanded");
  219 |       expect(after).not.toBe(before);
  220 |     }
  221 |   });
  222 | });
  223 | 
  224 | test.describe("5. Interactive Features & Navigation", () => {
  225 |   test("Projects page Ongoing/Completed toggle works", async ({ page }) => {
  226 |     await page.goto("/projects", { waitUntil: "networkidle" });
  227 |     const ongoingBtn = page.getByRole("button", { name: /Ongoing Projects/i });
  228 |     const completedBtn = page.getByRole("button", { name: /Completed Projects/i });
  229 | 
  230 |     await expect(ongoingBtn).toBeVisible();
  231 |     await expect(completedBtn).toBeVisible();
  232 |     await completedBtn.click();
> 233 |     await expect(completedBtn).toHaveAttribute("aria-pressed", "true");
      |                                ^ Error: expect(locator).toHaveAttribute(expected) failed
  234 |   });
  235 | 
  236 |   test("Gallery page view switch and filters work", async ({ page }) => {
  237 |     await page.goto("/gallery", { waitUntil: "domcontentloaded" });
  238 |     const videosBtn = page.getByRole("button", { name: /Videos/i }).first();
  239 |     if (await videosBtn.isVisible()) {
  240 |       await videosBtn.click();
  241 |     }
  242 |     const photosBtn = page.getByRole("button", { name: /Photos|Images/i }).first();
  243 |     if (await photosBtn.isVisible()) {
  244 |       await photosBtn.click();
  245 |     }
  246 |   });
  247 | 
  248 |   test("Mobile navigation opens, navigates, and closes with Escape", async ({ page }) => {
  249 |     await page.setViewportSize({ width: 375, height: 812 });
  250 |     await page.goto("/", { waitUntil: "domcontentloaded" });
  251 | 
  252 |     const menuButton = page.getByRole("button", { name: /Open navigation menu/i });
  253 |     await expect(menuButton).toBeVisible();
  254 |     await menuButton.click();
  255 | 
  256 |     const mobileNav = page.locator("#mobile-navigation");
  257 |     await expect(mobileNav).toBeVisible();
  258 | 
  259 |     await page.keyboard.press("Escape");
  260 |     await expect(mobileNav).toBeHidden();
  261 |   });
  262 | });
  263 | 
  264 | test.describe("6. Responsive Layout & Overflow Testing (10 Viewports)", () => {
  265 |   for (const width of ALL_VIEWPORTS) {
  266 |     test(`Viewport ${width}px has zero horizontal overflow on key pages`, async ({ page }) => {
  267 |       await page.setViewportSize({ width, height: 800 });
  268 |       for (const route of ["/", "/about", "/services", "/projects", "/gallery", "/contact"]) {
  269 |         await page.goto(route, { waitUntil: "domcontentloaded" });
  270 |         const overflow = await page.evaluate(() => {
  271 |           return {
  272 |             scrollWidth: document.documentElement.scrollWidth,
  273 |             innerWidth: window.innerWidth,
  274 |             diff: document.documentElement.scrollWidth - window.innerWidth,
  275 |           };
  276 |         });
  277 |         expect(
  278 |           overflow.diff,
  279 |           `Horizontal overflow on ${route} at ${width}px (scrollWidth=${overflow.scrollWidth}, innerWidth=${overflow.innerWidth})`
  280 |         ).toBeLessThanOrEqual(1);
  281 |       }
  282 |     });
  283 |   }
  284 | });
  285 | 
  286 | test.describe("7. Accessibility & Performance Baseline", () => {
  287 |   for (const route of CORE_ROUTES) {
  288 |     test(`Accessibility & performance baseline on ${route}`, async ({ page }) => {
  289 |       const start = Date.now();
  290 |       await page.goto(route, { waitUntil: "domcontentloaded" });
  291 |       const loadMs = Date.now() - start;
  292 | 
  293 |       const a11y = await page.evaluate(() => {
  294 |         const htmlLang = document.documentElement.lang;
  295 |         const h1Count = document.querySelectorAll("h1").length;
  296 |         const imgsWithoutAlt = Array.from(document.querySelectorAll("img")).filter(
  297 |           (img) => img.getAttribute("alt") === null
  298 |         ).length;
  299 |         return { htmlLang, h1Count, imgsWithoutAlt };
  300 |       });
  301 | 
  302 |       expect(a11y.htmlLang).toBe("en");
  303 |       expect(a11y.h1Count, `${route} should have exactly 1 <h1>`).toBe(1);
  304 |       expect(a11y.imgsWithoutAlt, `${route} has images missing alt attribute`).toBe(0);
  305 |       expect(loadMs).toBeLessThan(15_000);
  306 |     });
  307 |   }
  308 | });
  309 | 
```