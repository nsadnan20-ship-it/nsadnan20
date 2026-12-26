# Project memory

## Product intent & audience

- Web store ("بوابة العامري الذكية", some pages still titled "بوابة الأغبري الذكية") cloned from alamri.app: customer shop, `/admin` panel, `/auth` login route.
- Arabic-language UI, RTL; user communicates in Arabic with friendly "ياباشا" tone.

## Brand personality & voice

- Assistant replies in Arabic, warm/respectful tone; user expects exact replication of alamri.app branding and fast "all at once" execution across pages.

## Visual design & UX direction

- Identity applied project-wide to ALL customer-facing pages (done in one pass):
  - Font: **Tajawal**; primary teal **#0e8fa3** via oklch scale CSS variables in `styles.css`.
  - Hero: dark teal 3-stop gradient + gold decorative glow + gold CTA button ("تصفح المنتجات").
  - Header: teal gradient bar, teal rounded icon logo (replaced old gold circle), gold cart-count badge, gold "دخول" button.
  - Auth pages (login/register): dark teal gradient background, teal rounded logo, teal gradient submit button.
  - Product details: "مشارف على النفاد" badge wording, teal gradient "إضافة للطلب" button turning gold on confirm.
  - Cart ("طلباتي"/checkout): teal gradient send-order and "ابدأ التسوق" buttons.
  - Financial center (المركز المالي) and customer-service pages inherit identity via shared CSS variables.
  - Gold accent **#f99c00** for "مميز" badges.
- Product card pattern: gold "مميز" badge top-right; availability badge top-left (green/orange/red); centered name; inline qty input + add-to-order button; image zoom on hover.
- Replaced ~60 legacy hardcoded colors (old olive-green/gold) across style files with official teal.

## Decisions, constraints & rationale

- Framework: Vite + React.
- Storefront actual entry is `Storefront.tsx` (largest file); other pages link via shared CSS variables so token updates propagate automatically.
- Availability badge logic uses direct style objects instead of string classes.
- Legacy CSS files kept in sync with new identity rather than removed.
- App title updated to بوابة العامري branding (auth page still says "بوابة الأغبري" — possibly intentional or leftover).
- Build verified successfully after full customer-side update.

## Open questions & assumptions

- Deeper per-page replication of alamri.app layout (orders page, cart, header) offered but awaiting user's pick of a specific page.
- Whether "بوابة الأغبري الذكية" naming on auth page is a typo to fix or intended.
- Admin panel pages not yet restyled; target devices beyond mobile browser theming unspecified (`theme-color` meta set to official teal).