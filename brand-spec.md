# Örnek redesign

Mode: visual overhaul; preserve all application contracts.
Audience: Kazakhstan students preparing for ҰБТ, on phones and desktops.
Visual language: white educational workspace, violet actions, and pale violet panels.
Design dials: variance 6, motion 3, density 6, asset dependence 6, brand fidelity 8.

## Identity and assets
- Existing Örnek wordmark: site/assets/ornek-wordmark.svg; light-on-dark adaptation: site/assets/ornek-wordmark-dark.svg.
- Existing custom subject artwork: subject-art.webp, history-art.webp, profile-math-art.webp, physics-art.webp.
- Fonts: existing local Onest (headings), Golos (body); Kazakh characters remain covered by the original font assets.
- Canvas #fff; tinted surfaces #f7f5fc; text #211a31; secondary #625873; violet #5d39b6; correct feedback #15563a on #e5f5eb.
- Spacing: 4px base, 8/12/16/24/32/48/64 rhythm.
- Radius: controls 10–12px, panels 20px, hero 24px.
- Borders: #ddd6ea; selected controls use #eee6fd and a violet border. Use a visible violet focus ring.
- Motion: 160–240ms ease-out state feedback; reduced-motion respected. No continuous movement in exercises.

## Protected contracts
All question/data files, exercise engines, answers, scoring, timers, storage keys, auth, forms, consent, locale and navigation actions remain unchanged. Existing document IDs and handler names are retained. New rail controls invoke existing actions. Informational sections retain the latest source version; the retired countdown is not restored.

## Validation
Compare all protected files to the source baseline, run existing bank integrity checks, verify assets and JavaScript syntax, then inspect the deployed interface and primary flows.
