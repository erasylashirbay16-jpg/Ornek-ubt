---
name: design-taste-frontend
description: Apply Leonxlnx Taste Skill to Örnek ҰБТ frontend design, redesign, implementation, and visual review throughout the repository, including mobile layouts and practice screens.
---

# Taste Skill for Örnek ҰБТ

Read the repository's `brand-spec.md` and inspect the affected screens before deciding how to apply Taste Skill.

The upstream source is [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill), pinned to version 2.5.1 at commit `952435f63acece7d2fcb4b4d3c1786c1c43603e0`. Fetch this commit into a temporary directory outside the repository when working on frontend design. Read `skills/taste-skill/SKILL.md` there and use the references and assets alongside it as applicable. Pass the pinned commit SHA to `git fetch --depth=1` and check out `FETCH_HEAD` detached. The upstream material is available under its accompanying license and asset terms.

Adapt the upstream guidance to a Kazakh-language learning product. Use the existing design tokens, typefaces, artwork, and interface copy. Apply layout, typography, spacing, visual hierarchy, component consistency, and restrained motion to the relevant screens. Allow practical information density in practice, question navigation, and results. Preserve reduced-motion support and keep continuous animation out of exercises. Keep accessibility and the repository's protected application contracts intact. Use upstream templates or scripts only when they fit the existing stack and the requested change.

If the upstream source is unavailable, apply the guidance in this file and the brand spec. Review the affected flows in a browser at mobile and desktop sizes. Check for horizontal overflow, clipped Kazakh text, visible keyboard focus, readable feedback, and layouts that remain usable in loading, empty, error, and result states as applicable.
