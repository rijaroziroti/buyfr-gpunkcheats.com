# Marathon supporting blog indexation

Supporting guides use `noindex` and canonicalize to the closest primary guide. The two replacement guides for weapons and inventory remain indexable with self-canonicals.

| Supporting URL | Primary URL |
| --- | --- |
| `/blog/elite/` | `/blog/features/` |
| `/blog/buy-marathon-combat-assist-ranked/` | `/blog/buy-guide/` |
| `/blog/undetected-marathon-cheats/` | `/blog/are-marathon-cheats-safe/` |
| `/blog/marathon-combat-assist-silent-magic-bullet/` | `/blog/recoil/` |
| `/blog/marathon-resources-aim/` | `/blog/recoil/` |
| `/blog/marathon-esp-ESP/` | `/blog/esp/` |
| `/blog/marathon-anti-cheat-undetected/` | `/blog/are-marathon-cheats-safe/` |
| `/blog/roles/` | `/blog/lite-vs-pro/` |
| `/blog/vehicles/` | `/blog/map-overlay/` |
| `/blog/cameras/` | `/blog/fov/` |

The audit configuration is maintained in `scripts/seo-support-config.mjs` and runtime blog canonical rules in `src/config/blogSeoIndex.ts`.
