---
title: How I Review a Video Cut Before Client Delivery
slug: pre-delivery-video-review-checklist
status: published
date: 2026-12-25
category: Creative Process
tag: Creative Process
seoTitle: How I Review a Video Cut Before Client Delivery
description: "My four pass quality control process before delivering any video edit: muted visual check, eyes closed audio pass, colour continuity check, and exported file review."
section: Creative process
dek: Why watching your own timeline once with sound on misses obvious errors, and the four focused passes I run before sending any delivery link.
excerpt: After hours on the same timeline, your brain fills in missing frames and forgives tiny audio pops. Here is the exact four pass pre delivery review routine I run before sending any client cut.
cover: /assets/journal/pre-delivery-video-review-checklist/four-pass-delivery-review.webp
coverAlt: Four pass pre delivery video review diagram showing Pass 01 Muted Visual, Pass 02 Audio Only, Pass 03 Colour and Scopes, and Pass 04 Export File Check
coverPosition: ''
footnote: Explore my finished client work in the [portfolio](/portfolio), read about my [video editing services](/services), or grab free templates from the [Creator Toolkit](/toolkit).
readTime: ''
sourceUrl: ''
---

When you have spent six hours staring at the same timeline, your brain stops seeing what is actually on screen.

You know what the sentence is supposed to say, so you read past a misspelled caption. You know where the cut happens, so you ignore a one frame black flash. You are used to the music track, so you stop noticing that it creeps over the speaker's voice during the final ten seconds.

Sending a cut with small avoidable errors weakens client trust far more than taking twenty extra minutes to catch them first.

Over six years of editing YouTube videos, vertical reels, and campaign films in DaVinci Resolve, I have built a simple four pass review system that I run before uploading any delivery link.

## Why one single playthrough is never enough

Trying to judge pacing, spelling, sound levels, and colour continuity all in one watch splits your attention four ways.

When your eyes are reading captions, your ears miss a subtle audio click. When you are listening closely to dialogue rhythm, your eyes skip over a slight white balance shift between two camera angles.

Separating quality control into four short, single purpose passes takes very little time and catches almost every mistake before a client ever sees it.

<figure>
  <img src="/assets/journal/pre-delivery-video-review-checklist/four-pass-delivery-review.webp" alt="Four independent quality control passes before delivery: Pass 01 Muted Visual for pacing and captions, Pass 02 Audio Only for mix balance, Pass 03 Colour and Scopes for shot continuity, and Pass 04 Export File Check on real devices" width="1200" height="675" loading="lazy" decoding="async" />
  <figcaption>The four separate review passes I complete before uploading any client draft or final master.</figcaption>
</figure>

## My four pass pre delivery review routine

### Pass 1: The muted visual pass

I turn my speakers completely off and watch the entire timeline from frame one to the final black frame.

Without sound pulling me forward, visual flaws jump out immediately. I watch specifically for:

- One frame flash frames or accidental black gaps at edit points.
- Jittery cuts, awkward jump cuts, or shots that linger two seconds too long.
- Caption spelling, punctuation, timing, and safe zone margins.
- Lower thirds, logos, and end cards aligned cleanly without clipping off the edges.

If the video still feels coherent and visually alive while muted, the picture edit is working.

### Pass 2: The eyes closed audio pass

Next, I turn the volume back up, hit play, and look away from the monitor or close my eyes.

Listening without picture forces you to hear the mix honestly. I listen for:

- Sudden drops into dead silence where room tone failed to bridge a cut.
- Subtle digital pops, mouth clicks, or harsh sibilance on loud consonants.
- Music swelling too loudly underneath speech or cutting off abruptly at the end.
- Volume jumps between clips recorded in different rooms or on different microphones.

If you want the exact mixing targets I use during this pass, see my guide on [sound design for short videos in DaVinci Resolve Fairlight](/blog/sound-design-short-videos-fairlight/).

### Pass 3: The colour and continuity pass

On the third pass, I focus purely on image consistency across cuts.

I scrub through every scene change and compare adjacent shots. Skin tones should stay natural and steady from wide shot to close up, blacks should not jump from milky grey to crushed pitch black between cameras, and highlights on faces or windows should hold clean detail on the Waveform.

For more on keeping faces consistent during this check, read my guide on [building cinematic colour in DaVinci Resolve without crushing skin](/blog/cinematic-colour-davinci-resolve-skin/).

### Pass 4: The real exported file check

Never trust the NLE playback window alone as your final check.

Once DaVinci Resolve finishes rendering, I open the actual exported MP4 or MOV file in a standalone media player and scrub key sections, plus watch the beginning, middle, and ending in real time.

For vertical social deliverables, I also send the exported file to my phone and play it once through phone speakers to confirm vertical framing, caption legibility, and vocal clarity on the exact screen where viewers will see it.

## Decision rules I actually use before delivery

- **Take a ten minute break before reviewing a long edit.** Fresh eyes catch in thirty seconds what tired eyes missed for an hour.
- **Check exact deliverable specs against the brief.** Confirm resolution, frame rate, aspect ratio, file naming, and audio loudness before hitting render.
- **Name every version clearly.** Use clean version labels like `ProjectName_16x9_v01.mp4` rather than `final_final_edit.mp4` so feedback stays anchored to the right file.
- **Never skip checking the very first and very last second.** Stray frames hiding right at `00:00:00` or after the final fade out are the easiest errors to miss and the most obvious to clients.

## Common pre delivery mistakes

1. **Reviewing only on studio headphones.** A mix that feels warm on good headphones can sound muddy or shrill on a phone speaker.
2. **Forgetting to re enable disabled tracks or nodes.** Muting a music track or bypassing a colour node during troubleshooting and forgetting to turn it back on before export happens to every editor who skips Pass 4.
3. **Exporting with the wrong In and Out range.** Leaving stray In and Out markers on the timeline silently chops off half the video if you do not verify total duration on the exported file.
4. **Skipping a spelling check on client names and URLs.** Double check every handle, city name, website link, and date letter by letter against the brief.

You can also read my companion guide on [how clients can prepare footage and briefs before sending files](/blog/prepare-footage-briefs-video-editor/), explore finished deliveries in my [portfolio](/portfolio), or check my [video editing services](/services) and [Creator Toolkit](/toolkit).

## Pre delivery quality control checklist

- Muted visual pass confirms zero flash frames, clean pacing, and accurate captions inside safe zones.
- Eyes closed audio pass confirms clear speech, smooth room tone bridges, no clicks, and balanced music.
- Colour continuity pass verifies steady skin tones, balanced exposure, and safe highlights across cuts.
- All tracks, graphics, captions, and colour nodes are enabled before export.
- Export range covers the entire timeline from exact start to exact end with no trailing stray clips.
- The rendered file itself has been played back outside DaVinci Resolve to verify sync, audio, and picture.
- Vertical social cuts have been checked on an actual phone screen and phone speaker.
- File naming and folder links follow clean version numbering before sending to the client.
