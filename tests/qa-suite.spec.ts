import { test, expect, type Page } from "@playwright/test";

const CORE_ROUTES = [
  "/",
  "/about",
  "/services",
  "/projects",
  "/gallery",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
  "/sitemap",
];

const SERVICE_SLUGS = [
  "building-construction",
  "construction-consulting",
  "lbs-plan-approval",
  "vastu-plan",
  "3d-elevation-design",
  "bank-loan-estimate",
  "dtcp-lpa-approval",
  "real-estate",
];

const ALL_VIEWPORTS = [320, 375, 390, 430, 768, 820, 1024, 1280, 1440, 1920] as const;

function attachRuntimeListeners(page: Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const failedRequests: { url: string; status: number | string }[] = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") {
      consoleErrors.push(msg.text());
    }
  });
  page.on("pageerror", (err) => {
    pageErrors.push(err.message);
  });
  page.on("response", (res) => {
    if (res.status() >= 400 && !res.url().includes("non-existent-page-qa-check")) {
      failedRequests.push({ url: res.url(), status: res.status() });
    }
  });
  page.on("requestfailed", (req) => {
    // Ignore aborted media/range requests during navigation
    if (req.failure()?.errorText !== "net::ERR_ABORTED") {
      failedRequests.push({ url: req.url(), status: req.failure()?.errorText || "FAILED" });
    }
  });

  return { consoleErrors, pageErrors, failedRequests };
}

test.describe("1. HTTP Status, Routing, Console & Network Integrity", () => {
  for (const route of CORE_ROUTES) {
    test(`Route ${route} loads cleanly with 200 and zero console/network errors`, async ({ page }) => {
      const { consoleErrors, pageErrors, failedRequests } = attachRuntimeListeners(page);
      const response = await page.goto(route, { waitUntil: "domcontentloaded" });
      expect(response?.status(), `${route} should return 200`).toBe(200);
      await page.waitForLoadState("networkidle").catch(() => {});

      expect(pageErrors, `Uncaught page errors on ${route}`).toEqual([]);
      expect(consoleErrors, `Console errors on ${route}`).toEqual([]);
      expect(failedRequests, `Failed HTTP requests on ${route}`).toEqual([]);
    });
  }

  for (const slug of SERVICE_SLUGS) {
    test(`Service detail /services/${slug} loads cleanly`, async ({ page }) => {
      const { consoleErrors, pageErrors, failedRequests } = attachRuntimeListeners(page);
      const response = await page.goto(`/services/${slug}`, { waitUntil: "domcontentloaded" });
      expect(response?.status()).toBe(200);
      await page.waitForLoadState("networkidle").catch(() => {});

      expect(pageErrors).toEqual([]);
      expect(consoleErrors).toEqual([]);
      expect(failedRequests).toEqual([]);
    });
  }

  test("Legacy redirects, robots.txt, sitemap.xml, and 404 handling work", async ({ request }) => {
    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);
    expect(await robots.text()).toContain("User-Agent");

    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    expect(await sitemap.text()).toContain("<urlset");

    const legacy = await request.get("/about-us", { maxRedirects: 0 });
    expect([301, 308]).toContain(legacy.status());

    const notFound = await request.get("/non-existent-page-qa-check");
    expect(notFound.status()).toBe(404);
  });
});

test.describe("2. Security Headers & Sensitive Information Audit", () => {
  test("Check HTTPS, headers (using response.headers()), and no sensitive info leaks", async ({
    request,
    baseURL,
  }) => {
    const res = await request.get("/");
    expect(res.status()).toBe(200);
    const headers = res.headers();

    if (baseURL?.startsWith("https://")) {
      expect(headers["strict-transport-security"]).toBeTruthy();
    }
    expect(headers["x-powered-by"]).toBeUndefined();

    // Log security header findings as test annotations for the QA report
    const missingSecurityHeaders: string[] = [];
    for (const h of [
      "content-security-policy",
      "x-frame-options",
      "x-content-type-options",
      "referrer-policy",
      "permissions-policy",
    ]) {
      if (!headers[h]) missingSecurityHeaders.push(h);
    }
    test.info().annotations.push({
      type: "security-headers-missing",
      description: missingSecurityHeaders.join(", ") || "none",
    });

    const html = await res.text();
    expect(html).not.toMatch(/sk_live_|AIzaSy|BEGIN RSA PRIVATE KEY|NEXT_PRIVATE_/);
    // Ensure all security headers are present
    expect(missingSecurityHeaders, `Missing security headers: ${missingSecurityHeaders.join(", ")}`).toEqual([]);
  });
});

test.describe("3. Images, Media & Internal Links Verification", () => {
  for (const route of ["/", "/about", "/services", "/projects", "/gallery", "/contact"]) {
    test(`All visible images load properly on ${route}`, async ({ page }) => {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      await page.waitForLoadState("networkidle").catch(() => {});

      const brokenImages = await page.evaluate(async () => {
        const imgs = Array.from(document.querySelectorAll("img"));
        const broken: { src: string; alt: string }[] = [];
        for (const img of imgs) {
          img.scrollIntoView({ behavior: "instant", block: "center" });
          if (!img.complete) {
            await new Promise<void>((resolve) => {
              const timer = setTimeout(resolve, 6000);
              img.addEventListener("load", () => { clearTimeout(timer); resolve(); }, { once: true });
              img.addEventListener("error", () => { clearTimeout(timer); resolve(); }, { once: true });
            });
          }
          if (img.naturalWidth === 0) {
            broken.push({ src: img.getAttribute("src") || "", alt: img.alt || "" });
          }
        }
        return broken;
      });

      expect(brokenImages, `Broken images on ${route}`).toEqual([]);
    });
  }
});

test.describe("4. Forms & Validation Testing", () => {
  test("Contact form validates required fields, rejects invalid name/phone/email, and submits cleanly", async ({
    page,
  }) => {
    await page.goto("/contact?service=3D%20Elevation", { waitUntil: "domcontentloaded" });

    // Check preselected service from query param
    const topicSelect = page.locator("#form-service");
    await expect(topicSelect).toHaveValue("3D Elevation");

    // 1. Submit empty form -> should show validation errors
    await page.getByRole("button", { name: /Send Message/i }).click();
    await expect(page.getByText(/Please enter your name/i)).toBeVisible();
    await expect(page.getByText(/Enter a valid 10-digit mobile number/i)).toBeVisible();
    await expect(page.getByText(/Please describe your requirement/i)).toBeVisible();

    // 2. Invalid phone & email
    await page.fill("#form-name", "Arun Kumar");
    await page.fill("#form-phone", "12345");
    await page.fill("#form-email", "not-an-email");
    await page.fill("#form-message", "Need 3D elevation for my new 2BHK home in Coimbatore.");
    await page.getByRole("button", { name: /Send Message/i }).click();

    await expect(page.getByText(/Enter a valid 10-digit mobile number/i)).toBeVisible();
    await expect(page.getByText(/Enter a valid email address/i)).toBeVisible();

    // 3. Valid WhatsApp submission
    await page.fill("#form-phone", "+91 98765 43210");
    await page.fill("#form-email", "arun@example.com");
    await page.evaluate(() => {
      (window as unknown as { __openedUrl?: string }).__openedUrl = undefined;
      window.open = ((url?: string | URL) => {
        (window as unknown as { __openedUrl?: string }).__openedUrl = String(url);
        return null;
      }) as typeof window.open;
    });
    await page.getByRole("button", { name: /Send Message/i }).click();

    await expect(page.getByText(/WhatsApp has opened/i)).toBeVisible();
    const openedUrl = await page.evaluate(() => (window as unknown as { __openedUrl?: string }).__openedUrl);
    expect(openedUrl).toContain("https://wa.me/");
    expect(openedUrl).toContain("Arun%20Kumar");
  });

  test("Service detail page interactive sidebar and FAQ accordion work", async ({ page }) => {
    await page.goto("/services/building-construction", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Construction/i);
    const firstFaqBtn = page.locator("section[aria-label*='FAQ' i] button, button[aria-expanded]").first();
    if (await firstFaqBtn.isVisible()) {
      const before = await firstFaqBtn.getAttribute("aria-expanded");
      await firstFaqBtn.click();
      const after = await firstFaqBtn.getAttribute("aria-expanded");
      expect(after).not.toBe(before);
    }
  });
});

test.describe("5. Interactive Features & Navigation", () => {
  test("Projects page Ongoing/Completed toggle works", async ({ page }) => {
    await page.goto("/projects", { waitUntil: "networkidle" });
    const ongoingBtn = page.getByRole("button", { name: /Ongoing Projects/i });
    const completedBtn = page.getByRole("button", { name: /Completed Projects/i });

    await expect(ongoingBtn).toBeVisible();
    await expect(completedBtn).toBeVisible();
    await completedBtn.click();
    await expect(completedBtn).toHaveAttribute("aria-pressed", "true");
  });

  test("Gallery page view switch and filters work", async ({ page }) => {
    await page.goto("/gallery", { waitUntil: "domcontentloaded" });
    const videosBtn = page.getByRole("button", { name: /Videos/i }).first();
    if (await videosBtn.isVisible()) {
      await videosBtn.click();
    }
    const photosBtn = page.getByRole("button", { name: /Photos|Images/i }).first();
    if (await photosBtn.isVisible()) {
      await photosBtn.click();
    }
  });

  test("Mobile navigation opens, navigates, and closes with Escape", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const menuButton = page.getByRole("button", { name: /Open navigation menu/i });
    await expect(menuButton).toBeVisible();
    await menuButton.click();

    const mobileNav = page.locator("#mobile-navigation");
    await expect(mobileNav).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(mobileNav).toBeHidden();
  });
});

test.describe("6. Responsive Layout & Overflow Testing (10 Viewports)", () => {
  for (const width of ALL_VIEWPORTS) {
    test(`Viewport ${width}px has zero horizontal overflow on key pages`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      for (const route of ["/", "/about", "/services", "/projects", "/gallery", "/contact"]) {
        await page.goto(route, { waitUntil: "domcontentloaded" });
        const overflow = await page.evaluate(() => {
          return {
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            diff: document.documentElement.scrollWidth - window.innerWidth,
          };
        });
        expect(
          overflow.diff,
          `Horizontal overflow on ${route} at ${width}px (scrollWidth=${overflow.scrollWidth}, innerWidth=${overflow.innerWidth})`
        ).toBeLessThanOrEqual(1);
      }
    });
  }
});

test.describe("7. Accessibility & Performance Baseline", () => {
  for (const route of CORE_ROUTES) {
    test(`Accessibility & performance baseline on ${route}`, async ({ page }) => {
      const start = Date.now();
      await page.goto(route, { waitUntil: "domcontentloaded" });
      const loadMs = Date.now() - start;

      const a11y = await page.evaluate(() => {
        const htmlLang = document.documentElement.lang;
        const h1Count = document.querySelectorAll("h1").length;
        const imgsWithoutAlt = Array.from(document.querySelectorAll("img")).filter(
          (img) => img.getAttribute("alt") === null
        ).length;
        return { htmlLang, h1Count, imgsWithoutAlt };
      });

      expect(a11y.htmlLang).toBe("en");
      expect(a11y.h1Count, `${route} should have exactly 1 <h1>`).toBe(1);
      expect(a11y.imgsWithoutAlt, `${route} has images missing alt attribute`).toBe(0);
      expect(loadMs).toBeLessThan(15_000);
    });
  }
});
