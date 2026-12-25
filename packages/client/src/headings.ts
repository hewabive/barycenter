import type { Heading } from "@barycenter/nature";
import type { Glyph } from "./glyphs.ts";

export type Steering = Heading | "plan";

export const TONES = {
  along: "#d8e85a",
  north: "#c792ff",
  out: "#5fd0ff",
  plan: "#ffab4a",
  target: "#ff7ab8",
};
export const MODES: { name: Steering; label: string; glyph: Glyph; tone: string; title: string }[] =
  [
    {
      name: "prograde",
      label: "Prograde",
      glyph: "prograde",
      tone: TONES.along,
      title: "Along the path",
    },
    {
      name: "retrograde",
      label: "Retrograde",
      glyph: "retrograde",
      tone: TONES.along,
      title: "Against the path",
    },
    {
      name: "normal",
      label: "Normal",
      glyph: "normal",
      tone: TONES.north,
      title: "Across the plane of the orbit, to its north",
    },
    {
      name: "antinormal",
      label: "Antinormal",
      glyph: "antinormal",
      tone: TONES.north,
      title: "Across the plane of the orbit, to its south",
    },
    {
      name: "outward",
      label: "Outward",
      glyph: "outward",
      tone: TONES.out,
      title: "Away from the body, square to the path",
    },
    {
      name: "inward",
      label: "Inward",
      glyph: "inward",
      tone: TONES.out,
      title: "Toward the body, square to the path",
    },
    {
      name: "hold",
      label: "Hold",
      glyph: "hold",
      tone: "#ffd27a",
      title: "Keep the nose where it points",
    },
    { name: "plan", label: "Plan", glyph: "plan", tone: TONES.plan, title: "Along the next push" },
  ];
