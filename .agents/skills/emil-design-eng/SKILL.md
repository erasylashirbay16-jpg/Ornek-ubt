---
name: emil-design-eng
description: Use Emil Kowalski's Design Engineering guidance when implementing or reviewing Örnek ҰБТ component interactions, visual feedback, transitions, or animation.
---

# Emil Kowalski Design Engineering for Örnek ҰБТ

Read the repository's `brand-spec.md` and inspect the affected interaction.

Use [emilkowalski/skills](https://github.com/emilkowalski/skills) at commit `f2a50de0df80919bea4a498af1c7d2b38bce5ebf`. Fetch the pinned commit with `git fetch --depth=1` into a temporary checkout outside the project and check out `FETCH_HEAD` detached. Read `skills/emil-design-eng/SKILL.md` there and apply its relevant design guidance.

Use the project brand's restrained motion in both desktop and mobile flows. Give presses and state changes immediate feedback. Keep frequent interactions quick and use motion only when it explains a change or spatial relationship. Preserve reduced-motion support, avoid continuous movement in exercises, and verify equivalent keyboard and touch behavior where applicable. Use these project guidelines directly if the upstream source is unavailable.
