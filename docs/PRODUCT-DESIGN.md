# SharpCue Product Design Direction

## Product feel

SharpCue should feel quick, capable, and welcoming at the counter. The interface is shared across barbershops, salons, nail studios, and spas, so the platform itself should not look like it belongs to only one industry. A shop's pass and counter materials carry that shop's own identity.

## Visual foundation

- **Canvas:** warm off-white / light stone for the main app background.
- **Primary text:** near-black charcoal for strong contrast.
- **Primary action and progress accent:** restrained bright lime, used for the main action, active progress, and success states.
- **Secondary surfaces:** clean white cards with subtle neutral borders; use shadows sparingly.
- **Semantic colors:** distinct red for destructive actions, amber for warnings, and green for success. Do not use color alone to convey status.
- **Typography:** a modern, highly legible sans-serif. Use a confident display weight for page headings and clear, regular-weight body text. Numbers such as stamp counts should be prominent and easy to scan.

The exact token values can be tuned in implementation after viewing the palette in the actual UI. Keep the design tokens centralized so contrast or brand adjustments do not require editing every component.

## Product surfaces

### Owner dashboard

- Calm, light interface with clear page hierarchy and a persistent shop context.
- Keep key actions visible: edit card, print/share QR, and view today's activity.
- Present progress and analytics as understandable counts with date ranges and definitions.

### Loyalty Card Builder

- On desktop, place controls beside a live mobile pass preview.
- On mobile, use a stacked layout with an accessible preview toggle or preview section.
- Show how colors, logo, stamp icon, reward copy, and filled stamps appear on the actual customer pass.
- Keep shop-brand customization scoped to the card and counter kit rather than recoloring the whole SharpCue dashboard.

### Customer join and pass

- Optimize for a fast, low-friction phone flow with clear name and phone fields.
- Show why WhatsApp verification is requested and what remains unavailable until verification.
- Make stamp progress and the next reward obvious without urgency or guilt language.
- Keep the web pass readable outdoors and on narrow screens; avoid requiring an app install.

### Staff scanner

- Prioritize camera view, customer identity, current stamp count, and one obvious next action.
- Use large thumb-friendly controls of at least 44px in height.
- Confirm before issuing a stamp; provide a clear undo path and warning when a recent stamp is detected.
- Support manual lookup as a fallback when camera permission or QR scanning fails.

## Interaction and content rules

- Use plain language and show a clear result after every important action.
- Use positive return-cycle language; never imply that a customer loses earned stamps for missing a visit window.
- Identify simulated messaging as simulated.
- Explain what WhatsApp verification enables and give a retry path when code delivery fails.
- Make loading, empty, error, success, warning, and disabled states intentional.
- Respect reduced-motion preferences and avoid decorative motion in the scanner flow.

## Responsive and accessibility requirements

- Design mobile-first for 360px–430px widths, then expand to tablet and desktop.
- Meet WCAG AA contrast targets for text and controls.
- Provide visible keyboard focus and semantic labels for form fields and icon buttons.
- Never communicate status by color alone.
- Keep touch targets at least 44px high and allow adequate spacing around destructive actions.

## Visual validation

Before calling the design direction complete in implementation, inspect at least the owner dashboard, builder, join page, pass, and scanner at mobile widths. Check contrast, content wrapping, one-handed reach, and long shop/reward names.
