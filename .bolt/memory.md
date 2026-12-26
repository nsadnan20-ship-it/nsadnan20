# Project memory

## Product intent & audience

- App is a web store ("بوابة العامري الذكية" style) cloned from alamri.app: customer shop, `/admin` panel, and `/auth` login route.
- User communicates in Arabic ("ياباشا" friendly tone); Arabic-language UI assumed.

## Brand personality & voice

- Assistant replies in Arabic with a warm, respectful tone (user uses "ياباشا").
- User values fidelity to the reference site — expects exact replication of alamri.app branding.

## Visual design & UX direction

- Identity extracted from alamri.app and applied project-wide:
  - Font: **Tajawal** (replaced Cairo) across all pages.
  - Primary color: teal **#0e8fa3** with full oklch scale (light/dark variants) in `styles.css`; legacy files (`aghbari.css` etc.) migrated from olive-green to teal.
  - Light teal background; gradients: dark hero, light header, gold badge gradient (orange **#f99c00** for "مميز" badges).
  - `theme-color` meta set to official teal for mobile browser chrome.
- Product card pattern (matching alamri.app): gold "مميز" badge top-right for featured items; availability badge top-left (green available / orange low-stock-near-depletion / red unavailable); centered product name; inline numeric quantity input + "إضافة للطلب" button directly on card; slight image zoom on hover.
- RTL/Arabic layout in effect.

## Decisions, constraints & rationale

- Framework: Vite + React.
- Design tokens defined as CSS variables in `styles.css`; legacy CSS files (`aghbari.css`, general styles) kept in sync with new identity rather than removed.
- Availability badge logic simplified to direct style objects instead of split string classes.
- App title updated to match بوابة العامري branding.
- Build verified successfully after identity changes.

## Open questions & assumptions

- Assumed full clone of alamri.app behavior (shop/admin/auth) is desired; only branding applied so far — deeper per-page detail work (header, cart, login) awaiting user's pick.
- Target devices/platforms beyond mobile browser theming not specified.