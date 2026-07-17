# Damner - HUD Progress Bar API

A tiny serverless endpoint that draws a HUD-style progress bar SVG on demand,
based entirely on the URL you call it with.

## Deployment

1. Push this folder to its own GitHub repo (e.g. `damner-api`).
2. Go to https://vercel.com → sign in with GitHub → "Add New Project" →
   pick this repo → Deploy. No configuration needed, Vercel auto-detects
   the `/api` folder as serverless functions.
3. Vercel gives you a URL like `https://damner-api.vercel.app`.

## Usage in your README

```markdown
![HTML5](https://damner-api.vercel.app/api/progress?label=html5&percent=100)
![CSS3](https://damner-api.vercel.app/api/progress?label=css3&percent=90)
![PYTHON](https://damner-api.vercel.app/api/progress?label=python&percent=95)
```

Change `percent=...` to any number, any time — the bar updates immediately.

## Parameters

| Param      | Required | Example  | Notes                                                                                   |
| ---------- | -------- | -------- | --------------------------------------------------------------------------------------- |
| `label`    | yes      | `HTML5`  | Text shown on the left                                                                  |
| `percent`  | yes      | `80`     | 0-100                                                                                   |
| `color`    | no       | `73E5A6` | Hex without `#`. Omit to auto-pick a color on the blue->green gradient based on percent |
| `width`    | no       | `410`    | Bar width in px, default 410                                                            |
| `segments` | no       | `24`     | Number of HUD segments, default 24                                                      |

## Reference

<div align="center">
   <a href="https://www.github.com/cheakhokkeat">
      <b>DON'T FORGET CHEAKHOK</b>
   </a>
</div>
