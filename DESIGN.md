---
name: Looplane
description: A programmer’s field notebook with a looping pen line and a collection of code bugs.
---

# Bug field notes

The [brief](DESIGN_BRIEF.md) maps each mark to a programming or learning state. A learner follows a pencil guide, checks a few lines of code, then adds a specimen to the page. The existing path is the collection.

## Read the page

Start at the yellow run mark. Its zero-based counter matches the taped scrap in the margin. Each finished lesson fills in its segment of the lane in teal. The yellow mark advances to the next available lesson. A sketched padlock marks a future lesson. The progress sheet stays beside the path on wide screens and follows the path on phones.

The bug carries a pencil on Home. In a narrow lesson it peers over the rule above the question. The numbers across the page count questions from one. On wider pages the note shows the same value of `q`. The annotated fragments are visual shorthand. Examples and exercises still come from the course files.

## Check a line

A correct choice receives a teal swipe. A wrong choice gets a red pen circle, the correct value or ordering, and the existing explanation. The answer check never executes any extra code. Clear labels, numbers, and symbols work with movement disabled.

Each course numbers its own stickers from 01. The ordinal sets the wing pattern, shell ink, and accessories. Results and the path use that same ordinal. Replays show the same print and practice gets a review mark. The last lesson of a finished unit closes the ink loop with a stamp. A level change adds a yellow tab. These events never gate Continue.

## Materials

[Shared tokens](src/styles.css) hold the page scale, paper and ink colors, spacing, motion timing, Bricolage Grotesque headings, Figtree text, JetBrains Mono code and Caveat annotations. [Notebook.jsx](src/components/Notebook.jsx) draws the bugs, padlocks, pen lane, checks and stamps. [Notebook styles](src/notebook.css) manage placement, press states, paper edges and reduced motion.

The hand-drawn assets are original SVG. [Paper texture source](src/paper.svg) is rendered once as a 256px indexed [tile](public/paper.png) so phones can repeat it without calculating noise. The paper, rules, binding, icons and fonts are available offline.
