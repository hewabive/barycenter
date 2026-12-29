# Gas passing between two stars

The star that gives, the stream, and where it lands. The disk it feeds is in [swirls](swirls.md); how much passes is in [pairs](../nature/pairs.md).
Code: `packages/client/src/passing.ts`, `faces.ts`, `brooks.ts`.
Tests: `packages/client/test/passing.test.ts`, `faces.test.ts`, `brooks.test.ts`.

## A star as a drop

- A star that fills half of its lobe or more beside a companion is drawn in the shape it has: the surface on which gravity, the pull of the companion and the turning of the pair balance, found for each point of the ball, a drop with its tip toward the companion when the lobe is full. The frame of such a star is turned to the companion at every tick, so its spots keep their places as the pair turns. A full lobe is drawn as wide as the distance between the two makes it, and the glow starts at the narrowest width of the drop.
- A star drawn as a drop beside a companion shines unevenly (`faces.ts`), once for each point of the ball as the view is first shown.
  - It sends as the pull at its face to the power 1 where it carries its heat outward as light (Mourard and others 2018), over 8000 K, and 0.32 where it boils, under 6500 K (`DARKENED`; Lucy's law in Wilson and Devinney 1973, who find 0.29 and 0.45 on two pairs); the heats are chosen for play (`CALMED`). The light of the whole star stays what the core gives. So the tip toward the companion is dark and the poles are bright.
  - It sends back what falls on it of the light of its companion, of the disk around that one and of the spot where the stream lands: all of it where it is calm, half where it boils (`SENT_BACK`; 0.4 to 0.5 by Rucinski in Wilson and Devinney 1973, the whole unchecked). The disk shades it from all that lies behind the rim.

## The gas

- Gas that one star passes to another is reckoned from what the core tells of the pair: its masses, radii, heat, distance and the rate (`passing.ts`).
  - The stream falls from the point between the stars by their pull and the turn of the pair alone. Its density falls off sideways as a bell as wide as sound in it goes while the pair turns by one radian, over the root of the pull there (computed here), so by some hundredths of the distance. It leaves the lobe of its star with the heat of the dark tip there and cools to what the light of its star and of the rim or the star it strikes keeps it at.
  - It lands on the star where its path meets it, and is a disk otherwise. The disk reaches to 0.88 of the lobe, where the tides of the pair cut it (Manara and others 2019a), and gets the gas the core lets the star keep.
  - A ring of the disk shines what its gas loses there (Bell and Lin 1994, their equation 2) and what it takes in of the light of both stars. Its height follows from the heat at its middle, by their opacities and equation 1, for gas that carries its heat outward as light, with a viscosity of 0.1 (`STIRRED`; chosen for play), and from the push of that light. It is held under half of the distance from the star (`TALLEST`; chosen for play). The hot thick part, whose gas is ionized and dims its own light, ends where that work alone keeps less than 2000 K (`KINDLED`; Bell and Lin 1994).
  - For Beta Lyrae A that gives a rim 6.0 Suns high on each side of the middle at 30 Suns from the star (computed here), where 6.5 ± 1.0 is measured (Mourard and others 2018).
  - Where the stream strikes the rim it gives off half of what it falls through. Whether that light gets out at once depends on how deep the stream is there (Armitage and Livio 1998), and the share `d / (1 + d)` of it is held back, `d` being that depth. Gas with none held back shines where it is struck. Held back, it is carried on along the rim and fades by a factor e in the 1.7 radians in which the gas of the rim shines its heat away.
  - Heat held back swells the rim into a bulge behind the stream, as they find. It is shared with the gas of the rim that passes through the stream, each kilogram holds three times the square of the speed of sound (`HELD_HEAT`; computed here, with the work against the pull of the star), and the bulge is held under half of the distance from the star too. It heaps up over 1 radian (`HEAPING`; computed here: sound crosses the height of the disk in that time). It makes the rim 1.7 times as high round a star of 28 000 K whose stream is 700 deep (computed here).
  - Where the stream strikes a star aslant, the part of its speed that goes straight down is stopped at once, in a spot as long as the stream's cut through the face. The rest slides on along the equator and fades by a factor e in 1 radian (`SLIDES`; chosen for play).
  - All of it shines as a black body, darker toward the limb by the law of Eddington, and as much of it as its depth fills. Where it is cool enough for dust, under 1300 to 1600 K (`DUSTY`; chosen for play), it sends back 0.2 of the light too. It hides the star behind it, with its glare.

## The stream

- The stream is drawn as gas too (`brooks.ts`). A map of the plane of the pair holds how thick it is, which way that grows and how much heat it has of its own, and the shader follows each line of sight through it.
  - Before the point between the stars the gas rests in their pull, so it rises out of the face of its star as a neck. That layer thins to nothing over the 8 bell widths behind the point, or half of the way to the middle of the star if that is less (`ROOTED`; chosen for play).
  - Each face of a deep stream is lit by what stands before it: its own star, the star it strikes and the spot there, or else the wall of the rim, which fills half of the sky where the stream meets it. So its far side is dark. A stream seen through is lit all through.
  - It melts into the rim over half of the height of the wall (`BROOK_MERGED`; chosen for play), and ends on the face of a star.
  - Gas of 2300 to 3500 K holds no dust and lets nearly all light through, so the stream of a pair wide apart that passes 4·10^-7 Suns a year stops 0.0003 of it at most (computed here). The realistic view leaves such a stream unseen. The plain view draws no stream thinner than one depth through its middle (`PLAIN_THROUGH`; chosen for play), to show what feeds the disk. A stream that light passes writes no depth, so what lies behind it is still drawn. It has no face to meet the wall with, so it runs on into the rim before it fades (`BROOK_SUNK`; chosen for play).
  - It has no glow of hydrogen, by which real pairs that pass little gas are known. A line is no brighter than a black body over its own narrow width, so the red and the blue one add under 0.004 to the light of a deep stream, and the light of the stars that frees electrons under 0.006 (computed here). They outshine only the thinnest streams, by up to 40 at 4·10^-7 Suns a year beside a star of 14 000 K, and all that light is a millionth as bright as the face of either star (computed here).

## The view it opens on

- A view that opens on a star inside a disk that its companion feeds, or flies to it, ends at least 20 degrees over the slope of the disk (`OVER_DISK`; chosen for play): the view stands upright by the turn of the star, and the disk lies in the plane of the pair, so a seat near the equator of the star may be in the gas.

## Known wrong

- Of the gas one star passes to another the realistic view leaves out what it gives off as it comes to rest on the star. That is half of its rate times the square of what the gas at the inner edge of the disk is faster than the face of the star. With the slow day the core gives the star that takes it, it is from 0.2 to some 700 times the light of the star in four pairs with a disk (computed here). But a star comes to turn as fast as that gas once it has taken 5 to 10 % of its mass from a disk (Packet 1981), and these took from 13 to 48 %, so little should be left to give.
- The disk and the spot light no body but the star the gas comes from. The arms of the disk keep their place, where those of Pjanka (2020) shift by up to 0.05 of the distance of the pair within hundredths of its turn. Gas of the stream that runs on over a thin disk, a twentieth of it where the stream is twice as thick as the disk (Armitage and Livio 1998), is not drawn; in the pairs looked at such a stream is seen through.
- The realistic view does not heat a star that keeps its round shape by the light of its companion, which is 0.06 of its own or less in five pairs with passing gas (computed here).
