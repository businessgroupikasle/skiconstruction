# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: qa-suite.spec.ts >> 2. Security Headers & Sensitive Information Audit >> Check HTTPS, headers (using response.headers()), and no sensitive info leaks
- Location: tests\qa-suite.spec.ts:101:3

# Error details

```
Error: Missing security headers: content-security-policy, x-frame-options, x-content-type-options, referrer-policy, permissions-policy

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 7

- Array []
+ Array [
+   "content-security-policy",
+   "x-frame-options",
+   "x-content-type-options",
+   "referrer-policy",
+   "permissions-policy",
+ ]
```

# Test source

```ts
  33  |   page.on("console", (msg) => {
  34  |     if (msg.type() === "error") {
  35  |       consoleErrors.push(msg.text());
  36  |     }
  37  |   });
  38  |   page.on("pageerror", (err) => {
  39  |     pageErrors.push(err.message);
  40  |   });
  41  |   page.on("response", (res) => {
  42  |     if (res.status() >= 400 && !res.url().includes("non-existent-page-qa-check")) {
  43  |       failedRequests.push({ url: res.url(), status: res.status() });
  44  |     }
  45  |   });
  46  |   page.on("requestfailed", (req) => {
  47  |     // Ignore aborted media/range requests during navigation
  48  |     if (req.failure()?.errorText !== "net::ERR_ABORTED") {
  49  |       failedRequests.push({ url: req.url(), status: req.failure()?.errorText || "FAILED" });
  50  |     }
  51  |   });
  52  | 
  53  |   return { consoleErrors, pageErrors, failedRequests };
  54  | }
  55  | 
  56  | test.describe("1. HTTP Status, Routing, Console & Network Integrity", () => {
  57  |   for (const route of CORE_ROUTES) {
  58  |     test(`Route ${route} loads cleanly with 200 and zero console/network errors`, async ({ page }) => {
  59  |       const { consoleErrors, pageErrors, failedRequests } = attachRuntimeListeners(page);
  60  |       const response = await page.goto(route, { waitUntil: "domcontentloaded" });
  61  |       expect(response?.status(), `${route} should return 200`).toBe(200);
  62  |       await page.waitForLoadState("networkidle").catch(() => {});
  63  | 
  64  |       expect(pageErrors, `Uncaught page errors on ${route}`).toEqual([]);
  65  |       expect(consoleErrors, `Console errors on ${route}`).toEqual([]);
  66  |       expect(failedRequests, `Failed HTTP requests on ${route}`).toEqual([]);
  67  |     });
  68  |   }
  69  | 
  70  |   for (const slug of SERVICE_SLUGS) {
  71  |     test(`Service detail /services/${slug} loads cleanly`, async ({ page }) => {
  72  |       const { consoleErrors, pageErrors, failedRequests } = attachRuntimeListeners(page);
  73  |       const response = await page.goto(`/services/${slug}`, { waitUntil: "domcontentloaded" });
  74  |       expect(response?.status()).toBe(200);
  75  |       await page.waitForLoadState("networkidle").catch(() => {});
  76  | 
  77  |       expect(pageErrors).toEqual([]);
  78  |       expect(consoleErrors).toEqual([]);
  79  |       expect(failedRequests).toEqual([]);
  80  |     });
  81  |   }
  82  | 
  83  |   test("Legacy redirects, robots.txt, sitemap.xml, and 404 handling work", async ({ request }) => {
  84  |     const robots = await request.get("/robots.txt");
  85  |     expect(robots.status()).toBe(200);
  86  |     expect(await robots.text()).toContain("User-Agent");
  87  | 
  88  |     const sitemap = await request.get("/sitemap.xml");
  89  |     expect(sitemap.status()).toBe(200);
  90  |     expect(await sitemap.text()).toContain("<urlset");
  91  | 
  92  |     const legacy = await request.get("/about-us", { maxRedirects: 0 });
  93  |     expect([301, 308]).toContain(legacy.status());
  94  | 
  95  |     const notFound = await request.get("/non-existent-page-qa-check");
  96  |     expect(notFound.status()).toBe(404);
  97  |   });
  98  | });
  99  | 
  100 | test.describe("2. Security Headers & Sensitive Information Audit", () => {
  101 |   test("Check HTTPS, headers (using response.headers()), and no sensitive info leaks", async ({
  102 |     request,
  103 |     baseURL,
  104 |   }) => {
  105 |     const res = await request.get("/");
  106 |     expect(res.status()).toBe(200);
  107 |     const headers = res.headers();
  108 | 
  109 |     if (baseURL?.startsWith("https://")) {
  110 |       expect(headers["strict-transport-security"]).toBeTruthy();
  111 |     }
  112 |     expect(headers["x-powered-by"]).toBeUndefined();
  113 | 
  114 |     // Log security header findings as test annotations for the QA report
  115 |     const missingSecurityHeaders: string[] = [];
  116 |     for (const h of [
  117 |       "content-security-policy",
  118 |       "x-frame-options",
  119 |       "x-content-type-options",
  120 |       "referrer-policy",
  121 |       "permissions-policy",
  122 |     ]) {
  123 |       if (!headers[h]) missingSecurityHeaders.push(h);
  124 |     }
  125 |     test.info().annotations.push({
  126 |       type: "security-headers-missing",
  127 |       description: missingSecurityHeaders.join(", ") || "none",
  128 |     });
  129 | 
  130 |     const html = await res.text();
  131 |     expect(html).not.toMatch(/sk_live_|AIzaSy|BEGIN RSA PRIVATE KEY|NEXT_PRIVATE_/);
  132 |     // Ensure all security headers are present
> 133 |     expect(missingSecurityHeaders, `Missing security headers: ${missingSecurityHeaders.join(", ")}`).toEqual([]);
      |                                                                                                      ^ Error: Missing security headers: content-security-policy, x-frame-options, x-content-type-options, referrer-policy, permissions-policy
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
  233 |     await expect(completedBtn).toHaveAttribute("aria-pressed", "true");
```