# 08: Walking character in the contact section

**What to build:** When the contact section scrolls into view, the 2D character of Behrad walks in from the edge using the walk frames of the provided transparent sprite sheet (design references folder: 8 frames in a 4×2 grid, 384×512 each; frame 1 standing, frames 2–8 walk cycle). He stops on the standing frame and a speech bubble appears beside the email and LinkedIn buttons: "Hey! Hiring a Product Owner for streaming? Let's talk." It plays once per page visit and never loops. On narrow screens, the character is smaller and placed above the stacked buttons with the bubble beside him. With reduced motion, he is already standing with the bubble showing. The character image is decorative; the bubble is real text.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] Walk-in starts when the contact section enters the viewport, plays once, ends on the standing frame
- [ ] Speech bubble text is real, selectable text
- [ ] Mobile layout: smaller character above the stacked buttons
- [ ] Reduced motion: standing character and bubble shown immediately
- [ ] Character never covers or blocks the contact buttons
- [ ] Sprite asset is optimised for the web
- [ ] Playwright: with reduced motion emulated, the character is visible in its standing state and the bubble text is present without waiting
