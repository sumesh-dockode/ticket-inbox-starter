# WHY.md

Short answers. Refer to your own files.

## Part A — what caused each bug

1. Compact view console error:
2. Quick search showing older results:
3. Status reverting after reload:
4. Viewer seeing platform tickets:
5. API token / sidebar badge:

## Questions

1. Which components use `'use client'`, and why can't each run on the server?
2. Where do refreshed tokens get written to cookies, and why there?
3. Three requests get `token_expired` at the same moment. What does your code do, step by step?
4. Did you cache the ticket list across requests? Why or why not?
5. On `/stats`: what does a user see 61–65 seconds after the data was first loaded, and what stops a billing user from seeing platform's stats?
6. What's the difference between React's `cache()` and `'use cache'`? Where did you use each?
7. What didn't you finish, and what would you do next?
