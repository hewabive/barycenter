# Evaporation

What an open sea and wet land give to the air, by the balance of the ground.
Code: `packages/nature/src/evaporation.ts` (`evaporationOf`, `groundLit`, `airTakes`, `coolingOf`), `rain.ts` (`rainOf`).
Tests: `packages/nature/test/evaporation.test.ts`, `rain.test.ts`.

- The ground of each band takes in the light that passes its air. It gives that off as infrared light, as heat to the air that sweeps it and as vapor, and its own warmth is the one at which the three add up to the light (Pierrehumbert 2010, his section 6.2 and equations 6.34 to 6.38). No scale lies over the bands, and no warmth ends it: his ground under air of 240 K gives 1.81 W/m² as vapor and under 300 K 125, and the code gives 2.1, as its vapor is that over supercooled water, and 126 (computed here).
- The air over it is at the warmth of the band and 80 percent full of vapor (`HUMID`; the low air of his figure 6.1).
- Heat and vapor go by the wind times 0.0014 of the air it moves (`DRAG`), his drag of open water at 10 m in air that neither rises nor sinks. The wind is 7.4 m/s (`WIND`), the middle of the 7.2 to 7.8 that five fields of the wind over the ice-free sea give at 10 m (Kent and others 2013, their figure 12d). It is the Earth's, laid on every body.

## The infrared light of the ground

- Under a clear sky the ground loses a share of the light it sends by its warmth: his figure 6.1, read at 210 to 316 K under 0.001 to 100 mbar of carbon dioxide for a bar of air (`COOLING`), 0.24 at 288 K under 1 mbar. From 340 K on it is the net loss of the two line-by-line columns of Yang and others (2016, their figure 3b), 2 W/m² at 340 K and under 1 at 360 (read off the figure).
- Another pull or a thicker air is read as another warmth and another pressure of carbon dioxide. The gas grows as the pressure of the air over a bar times 10 m/s² over the pull, and the vapor as that to the power 0.6 (`COOLING_WET`; a fit to his three cases at 280 K under 1 mbar: 0.102 at 1 m/s², 0.507 at 100, 0.094 under 10 bar, each within 8 percent). Air under a bar is read as a bar, as he finds 0.299 there for 0.303.
- Cloud takes a third off that loss: 56 W/m² under all skies for 84 under clear ones, the measured Earth (`CLOUDED`; Wild and others 2019, their table 2).

## The light the air takes

- Vapor takes near infrared light by the ten strengths of three bands of Chou and Suarez (1999, their table 2), its path scaled by the pressure and warmth it lies at as they scale it, slanted by 1.66. The vapor thins upward as in air that cools 1.35 times as fast as air that stays full as it rises (`STEEPER`; a fit to the Earth, whose air cools by 6.5 K a kilometre where full air of 288 K would by 4.8). So the rain of the Earth does not test it. How that rain grows does (below), and the light that hot full air takes tests the law without the 1.35.
- It takes visible light by their 0.00075 a gram on a square centimetre, but in a fifth of that light (`SEEN_LINED`), so that this fifth can close and the rest stays open: a fit to the two line-by-line columns of Yang and others (2016). They take 0.45 of the light of a Sun at 340 K and 0.54 to 0.56 at 360, and this law, in full air as theirs, 0.45 and 0.57 (computed here).
- Each band is weighed by its part of the light of a black body as hot as the star, over its part of the Sun's. So the light of a red star is taken more: at 300 K 0.45 to 0.46 of that of 3400 K for 0.24 of a Sun's in those columns, and 0.41 for 0.22 here (computed here).
- Ozone takes 0.02 of a Sun's light short of 0.4 µm and 0.017 of the visible, under air with over 10 mbar of oxygen (`OZONE_OXYGEN`, chosen for play), and haze, cloud and the other gases 0.0479 (`HAZE`; a fit to the 80 of 240 W/m² the air of the Earth takes, Wild and others 2019).
- A band is known by the light it keeps, air and ground together ([band-heat](band-heat.md)). What its ground would keep of what reaches it is read off that as if its star were a Sun, and the light kept is shared again by what the air takes of its own star (derived here).

## Checks

- The Earth so made evaporates and rains 2.82 mm a day, fitted to no rain, where 2.69 are measured by satellites and gauges (Adler and others 2018) and 2.76 found by Trenberth, Fasullo and Mackaro (2011). Winds of 7.2 and 7.8 m/s give 2.80 and 2.88. Its ground takes 155 W/m² of light and loses 56 as infrared light and 80 as vapor (computed here).
- By latitude it gives as much vapor from 10 to 50 degrees as ERA-Interim has (Siler and others 2018, read off their figure 1), with a root mean square miss of 7 W/m² and 14 at most. Within 10 degrees of the equator it gives 137 for 114, and from 60 to 70 degrees south 3 for 18 (computed here); [rain](rain.md) says why.
- That rain grows by 2.9 percent a kelvin as carbon dioxide doubles and by 3.4 to 3.5 as the light grows (computed here). Models of the whole air lie between 1.4 and 3.4 (O'Gorman and others 2012, their section 4.1), about 2 in most (Held and Soden 2006, their section 3), one of them at 1.5 for carbon dioxide and 2.4 for light (Bala and others 2008), and the ideal one of O'Gorman and Schneider (2008) grows by 2.5 with what holds heat and by 3.2 with light.
- From cold to hot the ground gives what the column of Pierrehumbert (2002, read in full) gives within 18 percent, or 3 W/m² at 250 K: by the warmth of the air in the cold, and by the light from some 300 K on ([evidence](evidence/rain.md) E1).
- Wet ground over 10 °C on that Earth gives off as vapor 1.33 times the share it would under full air, where Priestley and Taylor (1972, read in full) measure 1.26, from 1.08 to 1.34 (computed here; E2). The code does not use that number.
- So growth by light stands at the top of the range. The rain measured from 1989 to 2008 grew by 3.4 ± 0.9 (O'Gorman and others 2012, their table 1).
- Under the light of a star of 3400 K, at the warmth of the Earth and with as much light kept, it rains 25 percent less (computed here); the integral of figure 10 of Shields and others (2013) over the globe gives 23 percent less, where their text says about 10.

## Known wrong

- The share of cloud is held as warmth changes. Models differ even in the sign of what clouds then do to the rain (O'Gorman and others 2012), and no work held here gives that share for another warmth.
- Rain falls too fast as the Earth cools: by 3.0 to 3.1 percent a kelvin over 3.6 to 5.7 K (computed here), where eight models of the last ice age have 1.1 to 2.4 (Boos 2012, read in full; [evidence](evidence/rain.md) E3).
- Nothing stills the wind where the air is warmer than the ground. So under 300 W/m² the ground gives 43 percent more at 340 K than at 307 (computed here), where Pierrehumbert (2002) has 22 with the wind stilled and some 38 without. Weathering then holds a hot world back more than it should.
- The wind of other worlds is not known here. Half the wind takes 15 to 16 percent off the rain of worlds held to stars of 3000 and 3400 K, and twice the wind adds 23 to 24 (computed here).
- Over 316 K no work held here gives the infrared loss of ground whose air is not full, so it falls from 21 W/m² at 316 K to 2 at 340 by a line. No column is held for ground over 373 K, where the air of Kasting (1988, his figure 2, read off it) takes about 0.48 of the light and that of the code 0.60.
- Only vapor and carbon dioxide hold the infrared light of the ground. Under hydrogen or methane the ground here loses too much and evaporates too little.
