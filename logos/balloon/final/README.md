# RiL logo — deep ink + copper (final kit)

Two versions of the same mark, with identical file names in each folder:

* `deep-ink/` — the ribbon letters with tapered, cut ends
* `deep-ink-soft/` — the same letters rounded everywhere: no points or corners, slightly plumper
* `jet-soft-k/` — as `jet-soft/`, with the R's top-left tip rounding over into a small knob, a subtle hint of the R's upright stroke. Used by the site.
* `jet-soft-b/` — as `jet-soft/`, with a left stem that rises and stops in a rounded tip under the R's curve (an alternative).
* `jet-soft-r/` — as `jet-soft/`, with the R completed by a slimmer full-height left stem (an alternative).
* `jet-soft/` — the rounded letters in near-jet-black (the light version is the same as in `deep-ink-soft/`).

| File | Use |
|---|---|
| `ril-mark.png` | Master logo, transparent background (about 1650 px wide). Slides, posters, documents. |
| `ril-mark-header.png` | Transparent, 360 px tall: the site header (shown at ~59 px, sharp on retina). |
| `ril-mark-header-on-page.png` | Same, rendered on the page tint #faf8f4 so the shadow is baked in, like the site's other figures. |
| `ril-mark-light.png` | Light version (ivory letters, copper dot), transparent: for dark backgrounds, e.g. the ink menu band or dark slides. |
| `ril-mark-light-header.png` | Light version, 360 px tall. |
| `favicon.ico` | Browser-tab icon (16, 32, 48 px): the R with its copper dot on a rounded page-tint tile, readable in light and dark tab bars. |
| `favicon-16.png`, `favicon-32.png` | The same icon as PNGs. |
| `apple-touch-icon.png` | 180 px icon for phones' home screens (iOS rounds the corners itself). |
| `icon-512.png` | 512 px icon for web-app manifests and social previews. |

To try a header mark on any page without editing: `?logo=balloon/final/deep-ink/ril-mark-header-on-page.png`
(or `deep-ink-soft/…`). `?logo=reset` goes back.

To adopt it, in `logos/logo.js` set `var LOGO = "balloon/final/deep-ink/ril-mark-header-on-page.png";` and point the
icon links in each page's `<head>` at the new files, e.g.

```html
<link rel="icon" href="logos/balloon/final/deep-ink/favicon.ico" sizes="any">
<link rel="icon" href="logos/balloon/final/deep-ink/favicon-32.png" type="image/png">
<link rel="apple-touch-icon" href="logos/balloon/final/deep-ink/apple-touch-icon.png">
```

Colours: ink #15171a (letters; the site's #16181b), copper from the site's rust #b0502b, page tint #faf8f4.
