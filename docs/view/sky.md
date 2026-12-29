# Sky

The stars and the Milky Way behind a system, and how a black hole bends them.
Code: `packages/client/src/heaven.ts`, `space.ts`, `shaders.ts`.
Tests: `packages/client/test/heaven.test.ts`.

## Stars and the Milky Way in the realistic view

- The sky of this view holds the stars of the sky of the Earth to magnitude 8, some 33 000. Their number by magnitude and by the angle to the plane and the center of the Galaxy is a published formula, without dust (Bahcall and Soneira 1980). Below 20° from the plane it is held at its value there, and over magnitude 4 it falls as in an even space (chosen for play). A star of magnitude 0 gives 2.54 millionths of a lux (`ZERO_LUX`; Bará 2017). The temperatures of the stars are chosen for play. No star shows beside a sunlit body, as none does in photographs.
- Between the counted stars the sky glows with the light of all fainter ones, the Milky Way (`createGalaxy`). When the exposure first passes 3 (`GALAXY_SHOWN`; below it this light is under a twentieth of the first step of the screen, computed here) the light along each line of sight is summed once, through a disk of stars, the bulge and clouds of dust, into a texture. A frame only reads it, bent by a black hole as the stars are, and leaves it out below that exposure.
- At the Sun the disk gives 0.045 Suns of light a cubic parsec (`DISK_LIGHT`; Flynn and others 2006 find 0.056). It is 218 pc high, the light of their column over that of their volume, and falls over 4.5 kpc, within the 3.5 to 5 they name for blue light. The Sun stands 8.2 kpc from the center and 25 pc over the plane (Bland-Hawthorn and Gerhard 2016). Half of the light comes from stars fainter than absolute magnitude 0.5 (`LUMINOUS`), and stars seen over magnitude 8 are left out, as they are counted.
- The dust falls over 5 kpc (Misiriotis and others 2006) and is 140 pc high, where they have 100. At the Sun it dims by 1.8 magnitudes a kpc, and blue 1.23 times as much as green (`DUST_BENT`, unchecked). It lies in clouds of up to 200 pc and sends on half of the light it stops (chosen for play), which adds 0.22 to 0.35 to the light of the stars (computed here).
- Its height and depth, the roughness of the clouds, and the bulge of 5 billion Suns of light are fit to a map of the sky over the air, read back from the colors of its figure 6 (Masana and others 2021). By bands of 3 to 30 degrees the light so summed is within 0.3 of that map, and within 0.1 on the mean, and one sky read back from its pictures is within 0.4 (computed here). Where the clouds lie comes from the seed, so the sky is like that of the Earth and not the same.
- A body gets more light of the sky on the side of the center of the Galaxy, 1.27 of the mean, and less at the poles of the Galaxy, 0.70 (`nightOf`; computed here from the same map).

## Black holes

- A black hole gives no light and is drawn by what it does to the light behind it: a black ball 2.6 horizons in radius, the shadow a hole casts, and a sky of stars bent around it. Each star of the sky is moved outward from the hole by the angle a point lens gives, with the Einstein angle of a hole seen from the distance of the eye, the root of two horizons over that distance, and made brighter as a lens does, up to three times.
- The same stars are drawn once more for each hole as their second image, mirrored inside that ring and dimmer. The sky is one cloud of points, so a hole costs one more draw of it and nothing per pixel. The bending is that of a weak field, wrong close to the shadow, and the bodies of the system are not bent, only the sky.

## Known wrong

- In the realistic view stars fainter than magnitude 8 are only a smooth glow, though a long exposure would show many of them one by one. The counted stars and the glow together light level ground with 3.6·10⁻⁷ W/m² (computed here), and bodies are lit with 3·10⁻⁷ (`SKY_LIGHT`). Rings get no light from the sky.
