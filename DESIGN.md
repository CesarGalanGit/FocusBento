# FocusBento — Direction contract

## The scene

A desk at the edge of a forest after hours. The interface is the desk: warm paper, deep
green, a lamp, a notebook and a timer. Four atmospheres change the weather around that desk,
not the desk's job.

## Visual system

- **Grid:** four cards around one hero timer. Three columns on desktop, two on tablet, one on
  mobile. The sound card runs full height on desktop.
- **Type:** each theme carries one family — Schibsted Grotesk (Claro sereno), Bricolage
  Grotesque (Bosque nocturno), Chakra Petch (Neón), Gabarito (Retro cálido). Display and UI
  share the family; hierarchy comes from weight, size and tracking.
- **Color:** one neutral ground, one accent family per theme, and a color-drenched timer
  surface that is always distinct from the base cards. Text is never gradient.
- **Shape:** soft radii in Claro, Bosque and Retro; near-square corners in Neón. Radii are
  tokenised so themes change geometry as well as color.
- **Scenery:** CSS/SVG only — moonlight, pines, fireflies, a perspective grid, a paper arc.
  It sits behind the work and never competes with type.

## Motion

- 140–340 ms for interface state; the timer ring runs on a linear 380 ms tick.
- One signature moment: a circular View Transition reveal from the theme menu.
- Reward motion only where something happened: goal completion burst, timer completion mark,
  live sound bars. No ambient animation on cards or text.
- Reduced motion removes the reveal, entrance rise, fireflies and decorative loops.

## Interaction rules

- Every control is reachable by keyboard; menus use arrow keys, Escape and roving focus.
- Hover styles only under `(hover: hover) and (pointer: fine)`.
- Minimum 44 px touch targets on mobile surfaces; 16 px inputs on phones.
- Persistent state lives under `focusbento:v1:*`; writes are debounced and flushed on unload.
- Audio is synthesised, starts only on a gesture, and has a global mute.

## Bans

No gradient text, no emoji icons, no decorative glass panels, no one-sided accent bars, no
hard offset shadows, no zero-offset colored halos, no generic warm-cream-and-serif default.
