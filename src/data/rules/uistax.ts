export const uistaxRules = [
  {
    tags: ["UI Design", "React", "Flutter", "React Native", "Android", "iOS", "Design System", "AI Coding"],
    title: "uistax AI UI Design Rules — React, Flutter, React Native, Android, iOS",
    libs: ["uistax"],
    slug: "uistax-ai-ui-design-rules",
    content: `
# uistax UI rules (v0.2)

Stop AI coding agents from making inconsistent or generic-looking UI.
Apply to: React/Next.js, Flutter, React Native, Android Compose, iOS SwiftUI.
Free MIT rules file. Full CLI + MCP + complete screens at https://uistax.com

## Process

1. Read the active THEME (palette, type, radius, density, personality). Use only its tokens, via CSS variables. Never invent colours.
2. Decide layout from the screen's job, not from habit. Two apps with different themes must not look alike.

## Universal quality rules

- Spacing on a 4-pt grid. One consistent screen padding.
- Max three type sizes per screen. One clear title, readable body, quiet caption.
- One primary action per screen. Secondary actions are visually quieter.
- Tap targets at least 44×44 dp/pt. Body text contrast at least 4.5:1.
- Group related rows in one surface with separators. No boxes inside boxes.
- Every screen supports loading (skeleton), empty (what happens next + one action) and error (what failed + Retry) states, switchable with ?state=loading|empty|error. The default view is always the loaded state with real data.
- Dark mode through CSS variables; the default is the theme's own mode.
- Copy: plain, specific, real example data. No lorem ipsum, no exclamation marks, no emoji as icons.
- Money screens: price + what you get, Terms of Use and Privacy Policy links ON the screen, Restore purchases, no fake urgency.
- Accessibility: visible labels, focus states, no colour-only meaning.

## Never (in any theme)

Glows, gradient text, rotated decorative cards, stock illustrations of people, more accent colours than the theme defines, identical layouts across different apps.

## Theme: Paper (calm, editorial, light)

bg #F6F4EF | surface #FFFFFF | ink #16161A | muted #6B6B75 | line #E4E1DA
accent #16161A | danger #D1432B | success #2F8F5B
Type: system sans, title 28/600, body 16, caption 13. Radius: 12 controls, 20 cards.

## Theme: Midnight (dark, focused, technical)

bg #0E1116 | surface #171C24 | ink #E8ECF2 | muted #8A94A6 | line #252C38
accent #4C8DFF | danger #FF6B5E | success #3DD68C
Type: title 24/600, body 15, caption 12. Radius: 8 controls, 12 cards. Compact density.

---
Docs & waitlist: https://uistax.com
`,
  },
];
