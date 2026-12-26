# DaVinci Resolve Colour Grading Starter Guide — Remi Visuals

By Aderemi Abdullah Salako (https://aderemisalako.me)

## The Six-Node Base Tree Order
Keep every node focused on a single job so client revisions stay clean and fast:

1. **Node 01 — Exposure:** Balance Lift, Gamma, and Gain against the Waveform scope. Keep highlight rolloff smooth on foreheads and windows without crushing shadow detail.
2. **Node 02 — White Balance:** Adjust Temperature and Tint using the RGB Parade so neutral whites and deep shadows carry no accidental green or yellow cast.
3. **Node 03 — Colour Space Transform (for Log footage):** Transform camera Log into DaVinci Wide Gamut / DaVinci Intermediate (with an output CST to Rec.709 Gamma 2.4 at the end of the tree). Skip input Log CST on standard 8-bit Rec.709 phone clips.
4. **Node 04 — Parallel Skin Protection:** Use gentle Hue vs Hue and Hue vs Sat curves (or a soft feathered qualifier) to keep skin sitting naturally along the Vectorscope skin-tone indicator line.
5. **Node 05 — Mood & Selective Focus:** Shape contrast with Pivot, add subtle split toning if the story calls for it, and use soft Power Windows to drop distracting background brightness by a quarter stop.
6. **Node 06 — Fine Film Grain:** Place subtle grain last at low opacity so it unifies corrected skin, backgrounds, and mixed cameras evenly.

## Multi-Camera Matching Routine
- Pick your cleanest, best-exposed clip of the main subject, balance it, and **Grab Still**.
- Use **Split Screen / Image Wipe** to match secondary cameras and smartphones against that anchor frame.
- Soften harsh smartphone sharpening slightly (Midtone Detail -5 to -10) so mobile clips blend naturally with mirrorless lenses.
- Apply shared creative mood at the **Group Post-Clip** level after individual clips match.

## Final Colour Check Before Render
- [ ] Step back from the monitor for 10 seconds to reset eye adaptation.
- [ ] Crop a temporary window onto a cheek and verify placement on the Vectorscope.
- [ ] Play every graded shot in real-time motion to spot qualifier chatter or 8-bit banding.
- [ ] Scrub rapidly across adjacent cuts to confirm steady brightness and skin warmth.
