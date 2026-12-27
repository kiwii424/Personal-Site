# Personal-Site

My personal website: one page with four views (home, resume, footprints, more me), in English and Chinese, plus a demo page for each of ten projects.

Visit it at **[meredithhuang.com](https://meredithhuang.com)**.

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
| `demo-attention.html` | CUDA attention kernel written seven times: latency against sequence length, what each version changes, Llama-3.2-1B quantization results |
| `demo-dcsformer.html` | Attention-style RTL block in SystemVerilog: FSM and datapath diagram, the score of each design version |
| `demo-gatv2.html` | GATv2 node classification: model layout, training setup, loss curve |
| `demo-eda.html` | Four EDA algorithms in C++: FM cut per pass, an A* routing result, a robust vs non-robust ATPG test |
| `demo-rtl.html` | Area- and timing-tuned SystemVerilog designs: score by version, the MIPS pipeline, a cycle-time sweep, what each change taught |
| `demo-fir.html` | FIR filter on a Zynq FPGA: system diagram, the measured 22.9x speedup over SciPy |

## How it is built

Everything is static files under `public/`, with no build step. `index.html` holds the page, its CSS and the site content as one inline data object; React 18, d3 and topojson load from a CDN and Babel standalone compiles the JSX in the browser. `intro.jsx` and `intro.css` are the opening animation, and `uploads/` has the resume PDF and images.

## Preview

```
python3 -m http.server -d public
```
