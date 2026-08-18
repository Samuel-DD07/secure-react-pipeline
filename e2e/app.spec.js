const { test, expect } = require("@playwright/test");

test.describe("dorismond.fr portfolio (Next.js, bilingual)", () => {
  test("home redirects to a localized route and shows the hero", async ({
    page,
  }) => {
    await page.goto("/");
    // next-intl detects the browser language, so / -> /fr or /en
    await expect(page).toHaveURL(/\/(fr|en)$/);
    // Section headings are <header> elements too, so target the landmark.
    // The logotype is uppercased in CSS, not in the DOM, so match either way.
    await expect(page.getByRole("banner")).toContainText(/dorismond/i);
    await expect(
      page.getByRole("heading", { level: 1, name: "Samuel Dorismond" })
    ).toBeVisible();
  });

  test("the home page carries every section of the site", async ({ page }) => {
    await page.goto("/fr");

    // The narrative is one page: each numbered section is a heading on it.
    for (const label of ["Projets", "Stack", "Parcours", "Contact"]) {
      await expect(
        page.getByRole("heading", { level: 2, name: label, exact: true })
      ).toBeAttached();
    }

    // Section 01 links out to the full archive.
    await page.getByRole("link", { name: /Parcourir les \d+ projets/i }).click();
    await expect(page).toHaveURL(/\/fr\/projets$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Projets" })
    ).toBeVisible();
    await expect(page.getByRole("button", { name: "Tous" })).toBeVisible();
  });

  test("hero CTA reaches the archive and the contact section", async ({
    page,
  }) => {
    await page.goto("/fr");

    await page.getByRole("link", { name: /Voir mes projets/i }).click();
    await expect(page).toHaveURL(/\/fr\/projets$/);

    // The nav is an index of the home page, so it navigates back to an anchor.
    await page.getByRole("link", { name: /04\/Contact/i }).first().click();
    await expect(page).toHaveURL(/\/fr#contact$/);
    await expect(
      page.getByRole("link", { name: "samuel.dorismond@yahoo.com" })
    ).toBeVisible();
  });

  test("the retired /about and /contact routes still resolve", async ({
    page,
  }) => {
    // They became sections rather than routes; the redirect keeps every
    // pre-existing link working.
    await page.goto("/fr/about");
    await expect(page).toHaveURL(/\/fr#about$/);

    await page.goto("/en/contact");
    await expect(page).toHaveURL(/\/en#contact$/);
  });

  test("switches the language to English", async ({ page }) => {
    await page.goto("/fr/projets");
    // The language switch is a link (it navigates), not a button.
    await page.getByRole("link", { name: "Changer de langue" }).click();
    await expect(page).toHaveURL(/\/en\/projets$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Projects" })
    ).toBeVisible();
  });

  test("skip link is the first tab stop and jumps to main", async ({
    page,
  }) => {
    await page.goto("/fr");
    await page.keyboard.press("Tab");

    const skip = page.getByRole("link", {
      name: "Aller au contenu principal",
    });
    await expect(skip).toBeFocused();

    await skip.click();
    await expect(page).toHaveURL(/#main$/);
  });

  test("category filter is reflected in the URL and is deep-linkable", async ({
    page,
  }) => {
    await page.goto("/fr/projets");

    await page.getByRole("button", { name: "Cybersécurité" }).click();
    await expect(page).toHaveURL(/\?category=cyber$/);
    await expect(
      page.getByRole("button", { name: "Cybersécurité" })
    ).toHaveAttribute("aria-pressed", "true");

    // A deep link restores the same filtered view.
    await page.goto("/fr/projets?category=cyber");
    await expect(
      page.getByRole("button", { name: "Cybersécurité" })
    ).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("button", { name: "Tous" })).toHaveAttribute(
      "aria-pressed",
      "false"
    );

    // Clearing the filter drops the param again.
    await page.getByRole("button", { name: "Tous" }).click();
    await expect(page).toHaveURL(/\/fr\/projets$/);
  });

  test("mobile menu exposes its state and closes on Escape", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/fr");

    const trigger = page.getByRole("button", { name: "Menu" });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");

    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#mobile-nav")).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(page.locator("#mobile-nav")).toBeHidden();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    // Focus returns to the control that opened the menu.
    await expect(trigger).toBeFocused();
  });

  test("unknown localized route renders the translated 404", async ({
    page,
  }) => {
    const response = await page.goto("/fr/pas-une-page");
    expect(response.status()).toBe(404);
    await expect(
      page.getByRole("heading", { name: "Page introuvable" })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Retour à l’accueil" })
    ).toBeVisible();
  });
});
