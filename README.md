# Personal-Site

My personal website: one page with four views (home, resume, footprints, more me), in English and Chinese, plus a demo page for each of four projects.

## What is on it

| View | What it shows |
|---|---|
| Home | Short intro, location, contact links, and entries to the other three views; an opening print-style animation with my portrait illustration plays once per session |
| Resume | Education, publications, research, competitions, projects, skills, activities, contact; coursework subpages for NYCU and UIUC; resume PDF download |
| Footprints | World map of places I have traveled, with dates and a note for each trip |
| More me | Interests outside engineering (dance, scuba, horse riding, music) |

Project demo pages, linked from the resume's project list:

| Page | What it shows |
|---|---|
| `demo-edm.html` | Conditional EDM diffusion model written from scratch: a grid of generated samples, the UNet and sampler design, the guidance-strength tradeoff, results |
| `demo-rag.html` | Question answering over research papers: a worked question with the retrieved evidence, the retrieval pipeline, the research pipeline compared with the deployed cloud service |
| `demo-openroad.html` | Parameter sweep over the OpenROAD RTL-to-GDS flow: power vs clock period Pareto chart, knob sensitivity chart, findings |
| `demo-cuda.html` | CUDA forward convolution for a LeNet-5-style network: the optimization steps from the CPU baseline to the final kernel and what each step does |

## How it is built

Everything is static files under `public/`, with no build step. `index.html` holds the page, its CSS and the site content as one inline data object; React 18, d3 and topojson load from a CDN and Babel standalone compiles the JSX in the browser. `intro.jsx` and `intro.css` are the opening animation, and `uploads/` has the resume PDF and images. Netlify serves `public/` directly from the `main` branch (`netlify.toml`).

## Preview

```
python3 -m http.server -d public
```
