# How close the inside of a solid body comes

What the adiabat of [layers](../layers.md) and the melting of iron in [core-field](../core-field.md) are held to.

Code: `packages/nature/src/interior.ts` (`rockHeatAt`, `ROCK_WARMING`), `heat.ts` (`thawOf`, `siliconOf`).
Tests: `packages/nature/test/interior.test.ts` ("rock that turns over warms downward"), `heat.test.ts` ("iron with sulfur freezes", "Mercury with the").

## The adiabat of the Earth

- Through his 1646 K at 1.5 GPa (his table 3) it stands within 2 K of his table to 30 GPa, 1996 K over the last border and 1961 under it for his 1994 and 1960, and 4 to 8 K under it from 39 to 119 GPa (computed here). He gives ± 35 K at 1.5 GPa, 40 at the borders and 60 at 130 GPa, and 100 K less if the mantle is a mix of harzburgite and basalt.
- His program starts at 1820 K at the first border, his paper at 1839 ± 38. The constants of the program are kept, as with those his table 2 rounds the lower mantle comes out up to 22 K under his table 3, and with the program's 4 (computed here).
- The borders stand at 13.35, 17.9 and 23.83 GPa, where the density of rock steps in PREM, his at 13.7, 17.9 and 23.4, the depths of 410, 520 and 660 km. Between the two it is some 60 or 35 K off his.
- The heat rock has without pressure is 1621 K there, where he draws his gradient of 50 km up to the ground and has 1619.
- Katsura (2022) leaves the border to post-perovskite out and has 2587 ± 60 K at 130.4 GPa, where it is 2624 here.

## Heavy bodies

- From 1600 K without pressure Tackley and others (2013, their section 3.1.3) reckon about 2350 K at the foot of the Earth's mantle and 3630 at that of 10 Earths, where the curve has 2614 and 5041 (computed here): the most it may be too hot.
- Nor need rock that deep follow an adiabat. In their models small planets stand under it and those of 5 Earths and more over it past some 300 GPa, by about 1000 K near the foot, as rock too stiff to turn over warms until it does (their section 3.2.3).

## The start of freezing of a core

- Rubie and others (2015) find 2 to 4 percent of oxygen in the core of the Earth and 0.38 in a body of 0.081 Earths whose rock holds the iron of Mars, where 0.39 follows from the pressure at the edge of its core. Their other four small bodies hold 0.02 to 0.29.
- With sulfur the curve lies within 20 K of the fits of Buono and Walker (2011) at 1 bar and 3 GPa, and up to 98 K under them at 6 and 59 at 10. That is iron alone, not the sulfur: they melt it at 2050 K at 6 GPa, 25 K over the value mostly taken (their section 5.1.3), and it melts at 1970 here.
- Only the way their equation has gone is taken, not its heat: a fourth power of the pressure, it has iron alone fall by 47 K/GPa at no pressure and rise by 62 at 3 and 4 at 8 (computed here), and by that slope a core freezes from its centre or its top.
- 2 and 8 percent freeze from 1894 and 1781 K at 5.1 GPa, where Laneuville and others (2014, their section 3.2) quote 1900 and 1760 K. The core of Mars freezes at 1453 K at its top, within the 1300 to 1500 K that Davies and Pommier (2018) give there.
- Their equation ends at 10 GPa. At 14 the start of freezing falls steeply at first and slowly after (their equation 5), as Pommier and others (2018) find there too. At 20 GPa these find 1970 ± 50 K with 5 percent, where the bend at 10 GPa carried on would have 2066, that at 14 GPa 1873 and the straight way 2006 (computed here).
- The sulfur at which iron and its sulfide melt together is 18.1, 15.4, 14.6, 13.2 and 11.8 percent at 14, 21, 25, 32 and 42 GPa (read off figure 4 of Breuer and others 2015), where the curve has 19.9, 16.2, 14.9, 13.1 and 11.5. At 3 GPa it has 28.9, where Brett and Bell (1969) find 27.1.
- Silicon by place: a body from inside an edge of rust has 6 to 7 percent in its core in Rubie and others (2015, read in full, their section 6), and this edge lies at 0.92 to 1.22 AU in their six runs (their table 4), 290 to 252 K here. The rule goes straight from one to the other (derived here).
- Five of their bodies (their table 7) end with 6.48, 1.2 and 0.98 percent from 1.13, 1.14 and 1.16 AU, where the rule has 1.7, 1.5 and 1.1, and with 0.15 and 0.02 from 1.53 and 1.58, where it has none. Each run has one sharp edge, so a place near it takes all or little, and the rule only their mean.
- The lowering by silicon rests on one measurement: iron with sulfur and 2.8 percent of silicon in the melt starts to freeze about 50 K lower at 15 GPa than with sulfur alone (Tao and Fei 2021, their section 3), 2.3 percent of the melting point of iron there. More silicon is that line carried on, and by the 4 percent they put in the lowering would be 0.6 for each percent.
- Mercury takes 6.5 percent by this rule, where 13.5 to 14.8 is thought (Tao and Fei 2021, after Namur and others 2016), twice as much: its core formed from rock poorer in oxygen than any of Rubie and others, which is not explained here (issue #747). With 6.5 it has 85 km of crust and a core solid to 0.80 of its radius, with 13.5 to 14.8 44 to 42 km and 0.72 to 0.71 (computed here), where 35 ± 18 km is found (Padovan and others 2015).
- By the step at the foot of the rock ([core-field](../core-field.md)) the core of Venus starts at 4737 K, where Armann and Tackley (2012) start it at 4025 K and O'Rourke and Korenaga (2015) at 4000 to 4400 K, that of Mars at 2462 K and that of Mercury, molten through, at 2171 K.

## Metal that sinks through solid rock

- Molten iron with sulfur seeps through solid rock once it fills some 5 percent of the volume, whatever its sulfur, and only what is over that sinks (Yoshino and others 2003). The metal of the cold fills a quarter of the volume, and 64 to 79 percent of it is molten at 1263 K, so it passes both their share and the half asked here at that heat (computed here).
- By their share four to six tenths of that metal would sink at first, richer in sulfur than the whole, and the rest stay until more of it or the rock melts (computed here). Here all of it sinks at once with the sulfur of the whole, as a core has no sulfur of its own.
