---
title: My Zero Cost AI Video Workflow With Wan LTX and ComfyUI
slug: zero-cost-ai-video-workflow-wan-ltx-comfyui
status: published
date: 2026-12-24
updated: 2026-12-25
category: AI Video Workflows
tag: AI Video Workflows
seoTitle: Zero Cost AI Video Workflow With Wan, LTX and ComfyUI
description: A practical step by step zero cost AI video workflow using reference frames, Wan and LTX models in ComfyUI, compute discipline, and DaVinci Resolve finishing.
section: AI video
dek: How I plan shots, lock visual continuity, test motion cheaply in ComfyUI with Wan and LTX, and finish everything like a filmmaker in DaVinci Resolve.
excerpt: Chasing paid AI video tools burns budget fast. Here is the exact zero cost workflow I use to plan shots, lock reference frames, test motion with Wan and LTX in ComfyUI, and finish sequences inside DaVinci Resolve.
cover: /assets/hollywood-dance-intensive-poster.jpg
coverAlt: Production frame representing post production and finishing workflow by Aderemi Abdullah Salako
coverPosition: ''
footnote: Explore my finished editing and visual work in the [portfolio](/portfolio), grab free planning templates from the [Creator Toolkit](/toolkit), or [get in touch](/contact) about an AI video project.
readTime: ''
sourceUrl: ''
---

AI video models change almost every week, which makes it easy to spend more time testing new hype than finishing a single coherent piece.

A calm, repeatable workflow matters far more than chasing every paid subscription. When you work with zero cost open source tools and limited free compute, discipline becomes your biggest advantage.

Over the last few years of combining visual effects direction with my six years in video editing and colour grading, I have settled on a clear pipeline using ComfyUI with open video models like Wan and LTX, followed by real editorial finishing in DaVinci Resolve.

## Why zero cost workflows require stronger planning

Paid cloud platforms encourage guessing. You type a vague prompt, hit generate ten times, and hope one clip looks usable.

When you run locally on modest GPU VRAM or rely on free tier compute sessions, random guessing wastes hours. Planning every shot before opening ComfyUI cuts failed generations dramatically and produces clips that actually cut together as a sequence.

<figure>
  <img src="/assets/journal/zero-cost-ai-video-workflow-wan-ltx-comfyui/wan-ltx-comfyui-pipeline.webp" alt="Four stage zero cost AI video pipeline: Stage 01 Shot Brief, Stage 02 Reference Frame, Stage 03 Wan and LTX Test in ComfyUI, and Stage 04 DaVinci Resolve Finish" width="1200" height="675" loading="lazy" decoding="async" />
  <figcaption>The four stage pipeline I follow so open video models serve a real story instead of generating disconnected clips.</figcaption>
</figure>

## Step by step zero cost AI video workflow

### Step 1: Write every shot in one plain sentence

Before generating a single image, I write a shot list where each shot fits inside one plain sentence.

That sentence names four things: the subject, the action, the lighting direction, and one simple camera movement. If I cannot state the shot clearly in plain English, the prompt will wander and produce unstable motion.

I avoid stacking five visual styles and three camera moves into one prompt. One clean camera move, such as a slow push in or a locked tripod frame, almost always outperforms a complex orbital pan.

### Step 2: Lock a reference frame first

Continuity is the hardest problem in AI video. Without an anchor, a character's face drifts, clothing textures morph, and lighting jumps between shots.

To control drift, I build image to video shots rather than relying on pure text to video. I generate or photograph a clean still reference frame first that locks the subject, wardrobe, room geometry, and colour palette.

When the still looks right, I inspect hands, eyes, and background lines before moving to motion. Fixing a flaw in a still frame takes seconds; fixing it after video generation wastes an entire render.

### Step 3: Choose between Wan and LTX based on the shot

Both Wan and LTX have clear strengths inside ComfyUI.

I reach for LTX when I need fast motion exploration, quick rhythm tests, or lightweight iterations to check whether a camera blocking idea works at all. Its speed lets me test framing without burning my whole compute window.

I reach for Wan when I need richer image to video fidelity, steadier facial identity, or more natural cloth and lighting response for hero shots. Using LTX for fast blocking tests and Wan for final hero renders keeps zero cost workflows practical.

### Step 4: Test small before rendering full length

Inside ComfyUI, I never start at maximum resolution and maximum frame count.

I run a short, lower resolution test render first with fewer sampling steps. That quick preview tells me immediately whether the motion physics feel natural, whether limbs bend correctly, and whether the camera respects the prompt.

Only when the motion seed works do I scale resolution and step count for the final take, saving the exact ComfyUI workflow JSON alongside the rendered clip so I can reproduce or adjust it later.

<figure>
  <img src="/assets/journal/zero-cost-ai-video-workflow-wan-ltx-comfyui/reference-frame-continuity-grid.webp" alt="Continuity control grid showing four locks: Identity Anchor, Light Direction, Motion Budget of 2 to 4 seconds with one camera move, and Structured File Naming with saved JSON workflows" width="1200" height="675" loading="lazy" decoding="async" />
  <figcaption>Four continuity locks that prevent visual drift and keep free tier generations organized for editing.</figcaption>
</figure>

### Step 5: Organize files and finish in DaVinci Resolve

A generated clip on its own is not a film. Craft returns on the timeline.

I name every render clearly by scene, shot, model, and version, such as `SC01_SH02_wan_v03.mp4`. Then I bring the selected takes into DaVinci Resolve.

In Resolve, I trim out the shaky first or last frames where AI motion often warps, conform frame rates to one consistent timeline cadence, clean up small artifacts in Fusion if needed, grade every shot under a unified colour tree, lay fine film grain over the whole sequence, and build full sound design from scratch.

For a deeper look at blending AI renders cleanly with live camera shots, see my follow up guide on [matching ComfyUI Wan and LTX shots in DaVinci Resolve](/blog/comfyui-wan-ltx-continuity-davinci-resolve/).

## Decision rules I actually use

- **Keep AI shots short.** Most generated clips look strongest between two and four seconds. Cutting cleanly before motion degrades hides model limits naturally.
- **Give each shot one motion job.** Either the camera moves gently or the subject moves clearly. Asking for both at once increases morphing.
- **Save every working ComfyUI JSON.** Never rely on memory for seeds, sampler settings, or CFG values.
- **Sound sells realism more than resolution.** Adding grounded room tone, subtle cloth rustle, and realistic ambient sound makes a 720p or 1080p clip feel far more believable than silent 4K upscaling.
- **Disclose AI content clearly where platforms ask.** Transparency protects audience and client trust over the long run.

## Common mistakes that waste compute

1. **Prompting long ten second continuous actions.** Open models lose geometric memory over long single takes. Break the beat into three short shots cut together on rhythm.
2. **Skipping reference frames on character shots.** Text to video alone almost always shifts facial structure from shot to shot.
3. **Leaving default AI sharpness untouched.** Generated clips often have an overly crisp digital edge that clashes with real lenses. Softening micro contrast slightly and adding shared grain in Resolve unifies the sequence.
4. **Forgetting to back up workflow metadata.** Losing the JSON or seed makes client revisions impossible later.

If you want free planning templates for organizing shots and post production passes, visit the [Creator Toolkit](/toolkit). You can also view my work in the [portfolio](/portfolio) or [contact me](/contact) if you need help directing, compositing, and finishing an AI assisted video project.

## Zero cost AI video workflow checklist

- Every shot is written as one plain sentence with subject, action, light, and one camera move.
- A clean reference still locks face, outfit, lighting direction, and palette before motion generation.
- Fast low resolution tests confirm movement physics before committing to full quality renders.
- Working ComfyUI JSON workflows, seeds, and model versions are saved next to the footage.
- Files use consistent scene, shot, model, and version naming before import.
- Unstable head or tail frames are trimmed cleanly in DaVinci Resolve.
- Unified colour grading, shared grain, and full sound design tie all shots into one coherent edit.
- Platform AI disclosure requirements are checked before publishing.
