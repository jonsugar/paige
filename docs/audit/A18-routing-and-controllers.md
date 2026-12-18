---
id: A18
title: Routing and controllers
priority: low
phase: 4
agent: general
model: openai/gpt-6.1-terra
thinking: medium
depends_on: []
parallel_safe: false
skills: [laravel-best-practices, inertia-react-development, wayfinder-development]
---
# A18 — Simplify presentational routes safely

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A18.

Compare `PricingController`, `ServiceController` and render-only closures in `routes/web.php`. Inspect Wayfinder action imports, route names, tests and generated client contracts before changing any handler.

Consider direct Inertia routes for static pages and resource declarations only for exact conventional matches. Keep custom auth routes explicit. Departures require approval under `.ai/rules/routes.md:10` and `.ai/rules/controllers.md:34`. Avoid page renames governed by `.ai/rules/controllers.md:38` and `.ai/rules/pages.md:14`. Flag ambiguous reset notification naming separately if changing it would broaden scope.

- [ ] Compare methods, URIs, names, middleware, page components and props before/after. Retain current handlers where simplification has no clear benefit.
- [ ] Run affected route tests, regenerate Wayfinder and check frontend types/build for broken imports.
