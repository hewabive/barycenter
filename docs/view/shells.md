# Shells and jets

Gas thrown off by a dying star, and the jets of a young one.
Code: `packages/client/src/nebula.ts`, `beams.ts`, `belts.ts`.
Tests: `packages/client/test/nebula.test.ts`, `beams.test.ts`.

## Shells in the realistic view

- A shell of gas thrown off by a star glows as its light tears the gas apart (`nebula.ts`).
  - The core gives the mass thrown off, how far its edge has gone and how long ago. The edge overtakes gas that left before as a slow wind (Jacob and others 2013), so the shell holds as much of the mass as it has spent of its 21 000 years (`GATHERED`; chosen for play).
  - It is hollow inside 0.45 of its reach (`HOLLOW`). A rim out to 0.52 (`RIMMED`) holds a sixth of it, and the rest is 0.3 as dense (`THINNED`), all read off figure 3 of Jacob and others (2013), who put 10 to 20 % in the rim. The core tells of no lobes, knots or streaks, so there are none.
  - The star is taken as a black body. Its photons over 13.6 eV free electrons from the inside out, as many as join atoms again (2.6·10^-13 cm³/s; unchecked), and past that front the gas is dark. Those over 24.6 and 54.4 eV mark in the same way where helium has lost one electron and both.
  - The gas is at 11 000 K (`WARM`; unchecked). It shines in five lines: the red and the blue of hydrogen, 2.85 to 1, the two green ones of oxygen that has lost two electrons, struck by free ones, and the violet of bare helium (rates unchecked). The oxygen is that of the Sun (Asplund and others 2009) times the metals of the star. So a shell is blue-green, and its light adds to what lies behind it.
  - Round a core of 80 000 K and 4500 Suns of light it sends from 2500 years on 0.5 to 1.9 of the red light measured on nebulae of its size (computed here, against the line of Frew in figure 4 of Jacob and others 2013).
  - A shell is millions of times wider than its star. Where the near plane is under a hundred-thousandth of the far one the drawing has no far plane (`openFar`), as a float would put it in the wrong place and cut holes in the shell, in either view.
  - It is faint: 0.02 cd/m² a thousand years on and 0.00002 at the end (computed here round the cores of the core), so only a long exposure shows it.

## Envelopes in the plain view

- An envelope thrown off is a ball seen only by the light along each ray through its thin skin: nothing at its middle, bright at its rim, counted once from inside and twice from outside, green within and red at the rim while its star is hotter than 25 000 K, as the planetary nebulae are, and dim red otherwise. The camera may draw back far enough to see it whole. It was looked at only on the software renderer and not on Direct3D.

## Jets in the realistic view

- A jet shines by the light measured on others (`beams.ts`). It stands where the plain view draws one, at its true size.
  - Its red line of oxygen gives 10 to the power 0.75 log L − 4.03 Suns of light for a fall of L Suns (Nisini and others 2018), and the weaker line beside it a third of that (unchecked). This is taken for the light of one jet within 75 AU (`MEASURED_OUT`; chosen for play) of the star, about half a slit of 1″ on the nearest of them.
  - Its light by length falls with the square of the distance past 20 AU (`BEAM_NEAR`; chosen for play), as from 70 to 700 AU on HH 30 (Burrows and others 1996). It is drawn out to 1000 AU, fading from 700 (chosen for play).
  - It is 16 AU wide at half its light 50 AU from the star, where 15 to 20 are measured (Cabrit and others 2007), 19 at 70, where HH 30 is under 20, and grows on by a twentieth of the distance (Burrows and others 1996). At its foot it is 1 AU wide (chosen for play).
  - Its knots are 105 AU apart and one leaves every 2.5 years (`KNOT_YEARS`), as on HH 30 (Burrows and others 1996), so they go at 200 km/s. Between them it keeps 0.4 of its mean light (chosen for play).
  - The dust between the eye and the place its light comes from hides it. For a fall of one Sun of light it sends 0.05 cd/m² 20 AU from the star and 0.009 at 50 (computed here), so only a long exposure shows it. The camera may go out to 600 AU to see it whole.

## Known wrong

- The core makes a white dwarf faint from its first day, at 62 Suns of light for 0.56 Suns, where a real core just bared shines as the giant did for thousands of years more. So shells of gas under some 5000 years are lit too little in the realistic view: 0.006 of the red light measured at 500 years, 0.08 at 2500 and 0.8 or more from 10 000 on (computed here).
- A jet in the realistic view has only the red light of oxygen. Those of hydrogen and sulfur, strong too on HH 30 (Burrows and others 1996), are left out, as no light of them by the light of the fall is at hand, so jets are too dim and too even in color. The glow of falling gas outside its lines is left out too.
