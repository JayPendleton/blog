"use client";

import { useState, useId } from "react";

const BLUE = "#4823ED";
const GREEN = "#00FF41";

export default function CreativeCompass() {
const [novelty, setNovelty] = useState(50);
const [value, setValue] = useState(50);

const noveltyId = useId();
const valueId = useId();

const isExploring = novelty >= 50;
const isValuable = value >= 50;

const color = isExploring ? GREEN : BLUE;

const x = 45 + novelty * 3.9;
const y = 310 - value * 2.8;

const result = isExploring
? isValuable
? "Potential serendipity"
: "Experimentation"
: isValuable
? "Refinement"
: "Repetition";

const description = isExploring
? isValuable
? "You are exploring unfamiliar territory and finding personal value. If that value was unexpected, you have experienced serendipity."
: "You are exploring unfamiliar territory. Not every experiment needs to succeed to be worthwhile."
: isValuable
? "You are developing an existing interest or skill. Familiarity can still produce meaningful creative work."
: "Consider whether you are repeating something because it is familiar or because it receives validation.";

return (
<section className="my-10 rounded-xl border border-current/15 p-5 sm:p-8">

{/* Introduction */}
<div className="mb-6">
<h3 className="text-xl font-medium">
Try the Creative Compass
</h3>

<p className="mt-2 text-sm opacity-100">A conceptual tool for creative self-reflection,
not a scientific assessment.
Where is your creativity taking you? Think about something you are currently creating.
</p>
</div>

{/* Interactive SVG */}
<svg
xmlns="http://www.w3.org/2000/svg"
viewBox="0 0 450 360"
className="w-full"
fontFamily="inherit"
role="img"
aria-label={`Creative direction: ${result}`}
>

{/* Refinement */}
<rect
x="45"
y="30"
width="195"
height="140"
fill={BLUE}
fillOpacity=".07"
/>

{/* Serendipity */}
<rect
x="240"
y="30"
width="195"
height="140"
fill={GREEN}
fillOpacity=".09"
/>

{/* Repetition */}
<rect
x="45"
y="170"
width="195"
height="140"
fill={BLUE}
fillOpacity=".025"
/>

{/* Experimentation */}
<rect
x="240"
y="170"
width="195"
height="140"
fill={GREEN}
fillOpacity=".025"
/>

{/* Axes */}
<path
d="M45 30 V310 H435"
stroke="currentColor"
strokeOpacity="1"
strokeWidth="1.2"
fill="none"
/>

{/* Dashed quadrant boundaries */}
<path
d="M240 30 V310 M45 170 H435"
stroke="currentColor"
strokeOpacity="1"
strokeDasharray="5 5"
fill="none"
/>

{/* Quadrant labels */}
<g
fill="currentColor"
textAnchor="middle"
fontSize="13"
fontWeight="500"
>
<text x="142" y="52">
Refinement
</text>

<text x="337" y="52">
Serendipity
</text>

<text x="142" y="294">
Repetition
</text>

<text x="337" y="294">
Experimentation
</text>
</g>

{/* Axis labels */}
<g
fill="#000000"
fontSize="11"
opacity="1"
textAnchor="middle"
>
<text x="240" y="350">
Creative unfamiliarity →
</text>

<text
transform="translate(15 170) rotate(-90)"
>
Personal or creative value →
</text>

<text x="70" y="329">
Familiar
</text>

<text x="400" y="329">
Unfamiliar
</text>
</g>

{/* Creative trajectory */}
<path
d={`M110 255 Q${x} 255 ${x} ${y}`}
stroke={color}
strokeWidth="2"
strokeDasharray="5 5"
fill="none"
style={{
transition: "all 0.15s ease",
}}
/>

{/* Starting point */}
<circle
cx="110"
cy="255"
r="4"
fill={BLUE}
/>

{/* Moving indicator halo */}
<circle
cx={x}
cy={y}
r="14"
fill={color}
opacity=".18"
style={{
transition: "all 0.15s ease",
}}
/>

{/* Moving indicator */}
<circle
cx={x}
cy={y}
r="6"
fill={color}
style={{
transition: "all 0.15s ease",
}}
/>

</svg>

{/* Legend */}
<div
style={{
display: "flex",
justifyContent: "center",
flexWrap: "wrap",
gap: "24px",
marginTop: "16px",
marginBottom: "24px",
fontSize: "14px",
color: "#000000",
}}
>
<div style={{
display: "flex",
alignItems: "center",
gap: "8px",
}}>
<span style={{
display: "inline-block",
width: "10px",
height: "10px",
borderRadius: "50%",
backgroundColor: BLUE,
}} />
Familiar creative paths
</div>

<div style={{
display: "flex",
alignItems: "center",
gap: "8px",
}}>
<span style={{
display: "inline-block",
width: "10px",
height: "10px",
borderRadius: "50%",
backgroundColor: GREEN,
}} />
Exploratory creative paths
</div>
</div>

{/* Unfamiliarity slider */}
<div className="mt-8">

<div className="flex items-center justify-between gap-4">
<label
htmlFor={noveltyId}
className="text-sm font-medium"
>
How unfamiliar is this creative direction? 
</label>

<span className="font-mono text-sm"> {" "}
 <b>{novelty}%</b>
</span>
</div>

<input
id={noveltyId}
type="range"
min="0"
max="100"
value={novelty}
onChange={(e) =>
setNovelty(Number(e.target.value))
}
className="mt-4 w-full cursor-pointer"
style={{ accentColor: color }}
/>

<div className="mt-1 flex justify-between text-xs opacity-50">
{/* <span>Very familiar</span>
<span>Entirely new</span> */}
</div>

</div>

{/* Personal value slider */}
<div className="mt-7">

<div className="flex items-center justify-between gap-4">
<label
htmlFor={valueId}
className="text-sm font-medium"
>
How valuable is the experience to you? 
</label>

<span className="font-mono text-sm"> {" "}
<b>{value}%</b>
</span>
</div>

<input
id={valueId}
type="range"
min="0"
max="100"
value={value}
onChange={(e) =>
setValue(Number(e.target.value))
}
className="mt-4 w-full cursor-pointer"
style={{ accentColor: color }}
/>

<div className="mt-1 flex justify-between text-xs opacity-50">
{/* <span>Little value</span>
<span>Meaningful</span> */}
</div>

</div>

{/* Dynamic feedback */}
<div
className="mt-8 border-t border-current/15 pt-6"
aria-live="polite"
>

<p className="text-xs uppercase tracking-widest opacity-50">
Your creative direction
</p>

<div className="mt-3 flex items-center gap-3">

<span
className="h-3 w-3 rounded-full"
style={{ backgroundColor: color }}
/>

<h4 className="text-2xl font-medium">
{result}
</h4>

</div>

<p className="mt-3 text-sm leading-relaxed opacity-75">
{description}
</p>

</div>

{/* Reset */}
<button
type="button"
onClick={() => {
setNovelty(50);
setValue(50);
}}
className="mt-6 rounded-md border border-current/20 px-4 py-2 text-xs transition-opacity hover:opacity-60"
>
Reset compass
</button>

{/* Closing thought */}
<p className="mt-6 text-sm italic opacity-70">
You cannot plan an unexpected discovery.
But you can choose a path where unexpected
discoveries are possible.
</p>



</section>
);
}