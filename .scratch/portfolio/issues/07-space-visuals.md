# 07: Space visuals: starfield, nebula, glow

**What to build:** The site gets its dark space mood, built entirely in code (the Canva reference in the design references folder is mood only; none of its artwork ships). A single decorative canvas starfield, hidden from assistive technology, at two intensities: full behind the hero and contact section, calm behind Case Study and About pages. With a mouse, stars near the cursor connect with faint constellation lines and the field shifts slightly in depth layers. On touch devices, stars drift slowly. With reduced motion, the starfield is a static frame. The animation pauses when off-screen or when the tab is hidden. Nebula glow and glowing Poppins headings are CSS only.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] Full intensity on hero and contact; calm intensity on other pages
- [ ] Constellation lines and light parallax on fine pointers only
- [ ] Slow ambient drift on touch devices
- [ ] Static frame with reduced motion
- [ ] Animation pauses when off-screen or the tab is hidden
- [ ] Canvas is hidden from assistive technology and never blocks clicks or text selection
- [ ] Body text keeps WCAG AA contrast over the starfield and glow
- [ ] Lighthouse performance on mobile stays at 95 or above with the starfield running
