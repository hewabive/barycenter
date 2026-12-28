# How close the inside of a solid body comes

What the adiabat of [layers](../layers.md) is held to.

Code: `packages/nature/src/interior.ts` (`rockHeatAt`, `ROCK_WARMING`).
Tests: `packages/nature/test/interior.test.ts` ("rock that turns over warms downward").

## The adiabat of the Earth

- Through his 1646 K at 1.5 GPa (his table 3) it stands within 2 K of his table to 30 GPa, 1996 K over the last border and 1961 under it for his 1994 and 1960, and 4 to 8 K under it from 39 to 119 GPa (computed here). He gives ± 35 K at 1.5 GPa, 40 at the borders and 60 at 130 GPa, and 100 K less if the mantle is a mix of harzburgite and basalt.
- His program starts at 1820 K at the first border, his paper at 1839 ± 38. The constants of the program are kept, as with those his table 2 rounds the lower mantle comes out up to 22 K under his table 3, and with the program's 4 (computed here).
- The borders stand at 13.35, 17.9 and 23.83 GPa, where the density of rock steps in PREM, his at 13.7, 17.9 and 23.4, the depths of 410, 520 and 660 km. Between the two it is some 60 or 35 K off his.
- The heat rock has without pressure is 1621 K there, where he draws his gradient of 50 km up to the ground and has 1619.
- Katsura (2022) leaves the border to post-perovskite out and has 2587 ± 60 K at 130.4 GPa, where it is 2624 here.

## Heavy bodies

- From 1600 K without pressure Tackley and others (2013, their section 3.1.3) reckon about 2350 K at the foot of the Earth's mantle and 3630 at that of 10 Earths, where the curve has 2614 and 5041 (computed here): the most it may be too hot.
- Nor need rock that deep follow an adiabat. In their models small planets stand under it and those of 5 Earths and more over it past some 300 GPa, by about 1000 K near the foot, as rock too stiff to turn over warms until it does (their section 3.2.3).
