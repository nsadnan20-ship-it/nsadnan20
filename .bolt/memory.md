# Project memory

## Product intent & audience

- Web store ("بوابة العامري الذكية") cloned from alamri.app: customer shop, `/admin` panel, `/auth` login route. Arabic-language UI, RTL; user communicates in Arabic with friendly "ياباشا" tone.
- User's goal: full 1:1 replication of alamri.app across all pages.

## Brand personality & voice

- Assistant replies in Arabic, warm/respectful tone; user expects exact replication of alamri.app branding and fast "all at once" execution across pages.

## Visual design & UX direction

- Identity applied project-wide (customer + admin) in one pass:
  - Font: **Tajawal**; primary teal **#0e8fa3** via oklch scale CSS variables in `styles.css`; gold accent **#f99c00** ("مميز" badges).
  - Hero: dark teal 3-stop gradient + gold decorative glow + gold CTA ("تصفح المنتجات").
  - Header: teal gradient bar, teal rounded icon logo, gold cart-count badge, gold "دخول" button; announcement ticker above it uses dark teal gradient (alamri style).
  - Auth pages (login/register): dark teal gradient background, teal rounded logo, teal gradient submit button; displayed name "بوابة العامري الذكية".
  - Admin panel (`/admin`): dark teal gradient sidebar, teal rounded logo, title "بوابة العامري الذكية / لوحة التحكم", active menu items use light gold side-bar accent instead of old gold backgrounds.
  - Product details: "مشارف على النفاد" badge, teal gradient "إضافة للطلب" turning gold on confirm; cart/checkout teal gradient buttons; financial & customer-service pages inherit via shared CSS variables.
- Product card pattern: gold "مميز" top-right; availability badge top-left (green/orange/red, inline style objects); centered name; inline qty input + add-to-order button; image zoom on hover.
- Page titles unified to "… | بوابة العامري" (store, cart, checkout, login, register, orders, financial, support); root title "بوابة العامري الذكية | متجر الجملة".
- ~60 legacy hardcoded colors (old olive-green/gold) replaced with official teal.

## Decisions, constraints & rationale

- Framework: Vite + React; actual storefront entry is `Storefront.tsx` (largest file); shared CSS variables propagate token updates to other pages.
- Legacy CSS files kept in sync with new identity rather than removed.
- `theme-color` meta set to official teal (target devices beyond mobile browser unspecified).
- Build verified successfully after full customer + admin update.

## Open questions & assumptions

- Auth pages show a backend-connection error in preview: the connection fix exists in project settings but requires a dev-server restart/reload of the preview to take effect — user may report it again.
- Deeper per-page replication of alamri.app layout (specific elements/features) offered; awaiting user's pick of a specific page.
- Admin panel functional details beyond styling may still differ from alamri.app.