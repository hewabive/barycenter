# Detail and cost

How sharp a picture is drawn, when it is drawn, and what is left out to save work.
Code: `packages/client/src/grade.ts`, `gauge.ts`, `space.ts`.
Tests: `packages/client/test/grade.test.ts`, `gauge.test.ts`.

## Detail of the realistic view

- The list of detail sets how sharp this view is, never how bright it is or what is in it (`GRADES`). High draws every pixel, Medium 0.8 of them across and down, Low 0.6; the maps of dust get 1, 0.75 and 0.5 of their cells each way, and an edge 4, 4 and 2 samples, on a handheld none (all chosen for play). The page is stretched over the same room, and names stay sharp. The mean of a frame is the same within 0.015 at the three (computed here).
- Auto, which a page starts with, goes a grade down when frames come later than 20.5 ms (`LATE_GAP`; chosen for play, over the 20 of a screen with 50 a second), and than 45 ms on a handheld that only follows the clock (`HANDHELD_LATE`; chosen for play), and tries the next one up after a calm spell, ever more seldom if the card cannot keep it.
- Once the picture has been still for 0.2 s it is drawn at High, and a lone picture after that stays there; only frames in a row are motion. The camera glides on for long after a turn, so a shift under 0.1 of a pixel draws nothing (`SHIFT_SEEN`; chosen for play).
- The choice belongs to the machine: the browser keeps it, and a link to a view does not carry it. An address may name it as `graphics=low` to look into a report.

## What is left out

- A solid body with no air, clouds or smog is drawn by a shader without the sky (`SKYLESS`): the light of air and clouds takes about as much work a pixel as the ground itself and would add nothing there. For the same reason the grains of the ground are reckoned only where a pixel is small enough to show them, and the shading of the chart only while the chart shows.

## When a frame is drawn

- The scene is drawn on demand: after a new view, a camera move or a resize, and continuously only while time runs and something on screen moves, flows on the chart or bodies seen from orbit. A paused game with a still camera draws nothing.
- On the chart a frame is about 32 draw calls and 65,000 triangles. The cube maps take about 17 MB for the home body, 8 MB for the star, which is kept at 8 bits a channel, with 2.4 MB once for the grain of every star, and 1 MB for every other body on a desktop, and 4, 2 and 0.3 MB on a handheld, and a visited body takes as much as the home body while it is in focus.
- Where the graphics card cannot draw into float textures the maps fall back to 8 bits a channel, and a gas giant keeps straight bands without eddies. The speed of the shaders on a real phone has not been measured: the development machine draws in software, where a frame takes seven times longer than before bodies had a look.
- None of these three was checked on Direct3D, only on the software renderer.
