# Lesson 21 Practice

## Live page
https://germlkg11-ctrl.github.io/lesson21-practice/

## What I built
A practice page with a responsive image (srcset/sizes), a lazy-loaded image, a mobile-first card grid, and cards built from an array with a tag filter.

## What I learned
- **Rule order:** at 1200px both min-width blocks are true and have the same specificity, so the later rule wins. The 1000px block must come after the 700px block, or the page shows two columns instead of three.
- **for...of:** it takes each item of an array in turn and gives it a name, so I don't need a counter `i`, `.length` or `entries[i]`. It does the same work as the counting loop with less bookkeeping. If the array is empty, the inside runs zero times.

## Screenshots
Add one at phone width (390) and one at desktop (1200).
