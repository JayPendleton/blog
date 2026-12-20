import { useId } from "react";

const steps = [
{
x: 250,
y: 48,
lines: ["You engage"],
},
{
x: 410,
y: 188,
lines: ["Algorithm", "predicts your", "preferences"],
},
{
x: 250,
y: 350,
lines: ["You are shown more", "of the same content"],
},
{
x: 90,
y: 188,
lines: ["Your", "preferences", "are reinforced"],
},
];

const connections = [
"M 310 58 Q 400 75 410 158",
"M 410 245 Q 390 335 318 350",
"M 182 350 Q 90 330 90 245",
"M 90 158 Q 105 75 190 58",
];

export default function FeedbackLoop() {
const arrowId = useId();
const titleId = useId();

return (
<figure
style={{
width: "100%",
maxWidth: "600px",
margin: "2rem auto",
}}
>
<svg
viewBox="0 0 500 410"
role="img"
aria-labelledby={titleId}
style={{ width: "100%", height: "auto" }}
>
<title id={titleId}>
The algorithmic feedback loop
</title>

<defs>
<marker
id={arrowId}
markerWidth="9"
markerHeight="9"
refX="7"
refY="4"
orient="auto"
>
<path
d="M 0 0 L 8 4 L 0 8"
fill="none"
stroke="#648eac"
strokeWidth="1.5"
/>
</marker>
</defs>

{connections.map((path) => (
<path
key={path}
d={path}
fill="none"
stroke="#648eac"
strokeWidth="1.5"
strokeLinecap="round"
markerEnd={`url(#${arrowId})`}
/>
))}

{steps.map(({ x, y, lines }) => (
<text
key={lines.join(" ")}
x={x}
y={y}
fill="currentColor"
fontSize="15"
textAnchor="middle"
>
{lines.map((line, index) => (
<tspan
key={line}
x={x}
dy={index === 0 ? 0 : 20}
>
{line}
</tspan>
))}
</text>
))}

<text
x="250"
y="197"
fill="currentColor"
fontSize="19"
fontWeight="500"
textAnchor="middle"
>
<tspan x="250">The illusion</tspan>
<tspan x="250" dy="25">of choice</tspan>
</text>
</svg>

<figcaption
style={{
textAlign: "center",
fontSize: "0.875rem",
lineHeight: 1.6,
opacity: 0.65,
}}
>
The environment in which you make those
choices is curated for you.
</figcaption>
</figure>
);
}