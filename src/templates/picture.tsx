/* Stand-ins for photos, drawn with the palette. Replace each with an <img>. */
const SCENES = {
  sea: ["bg-blue-200", "bg-blue-500", "bg-yellow-300"],
  hills: ["bg-yellow-100", "bg-green-600", "bg-red-400"],
  night: ["bg-purple-900", "bg-purple-700", "bg-base-200"],
  dunes: ["bg-red-100", "bg-yellow-400", "bg-magenta-400"],
  lake: ["bg-cyan-100", "bg-cyan-600", "bg-red-300"],
  field: ["bg-blue-100", "bg-yellow-500", "bg-yellow-200"],
}
export type Scene = keyof typeof SCENES

export function Picture({ scene, alt }: { scene: Scene; alt: string }) {
  const [sky, land, sun] = SCENES[scene]
  return (
    <span
      role="img"
      aria-label={alt}
      className={`relative block aspect-3/2 w-full overflow-hidden rounded-md ${sky}`}
    >
      <span
        className={`absolute top-1/5 right-1/5 aspect-square w-1/6 rounded-full ${sun}`}
      />
      <span
        className={`absolute top-3/5 -left-1/4 h-full w-full rounded-[50%] opacity-70 ${land}`}
      />
      <span
        className={`absolute top-2/3 left-1/5 h-full w-[120%] rounded-[50%] ${land}`}
      />
    </span>
  )
}
