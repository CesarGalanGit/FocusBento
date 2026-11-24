import type { CSSProperties } from 'react'

function pinePath(width: number, height: number): string {
  const w = width
  const h = height
  return [
    `M0 0`,
    `L${-w * 0.52} ${-h * 0.3}`,
    `L${-w * 0.27} ${-h * 0.3}`,
    `L${-w * 0.46} ${-h * 0.55}`,
    `L${-w * 0.19} ${-h * 0.55}`,
    `L${-w * 0.36} ${-h * 0.78}`,
    `L${-w * 0.1} ${-h * 0.78}`,
    `L0 ${-h}`,
    `L${w * 0.1} ${-h * 0.78}`,
    `L${w * 0.36} ${-h * 0.78}`,
    `L${w * 0.19} ${-h * 0.55}`,
    `L${w * 0.46} ${-h * 0.55}`,
    `L${w * 0.27} ${-h * 0.3}`,
    `L${w * 0.52} ${-h * 0.3}`,
    `Z`,
  ].join(' ')
}

const BACK_TREES = [
  { x: 20, w: 90, h: 150 },
  { x: 150, w: 120, h: 210 },
  { x: 270, w: 80, h: 130 },
  { x: 360, w: 110, h: 190 },
  { x: 500, w: 95, h: 160 },
  { x: 620, w: 130, h: 230 },
  { x: 760, w: 85, h: 140 },
  { x: 860, w: 120, h: 200 },
  { x: 980, w: 95, h: 155 },
  { x: 1090, w: 140, h: 245 },
  { x: 1230, w: 100, h: 170 },
  { x: 1350, w: 125, h: 215 },
]

const FRONT_TREES = [
  { x: -30, w: 170, h: 220 },
  { x: 130, w: 150, h: 170 },
  { x: 330, w: 180, h: 250 },
  { x: 540, w: 150, h: 190 },
  { x: 760, w: 200, h: 270 },
  { x: 980, w: 155, h: 200 },
  { x: 1180, w: 190, h: 260 },
  { x: 1400, w: 180, h: 230 },
]

export function Scene() {
  return (
    <div className="scene" aria-hidden="true">
      <div className="scene-glow" />
      <div className="scene-arc" />
      <div className="scene-sun" />
      <div className="scene-grid" />
      <div className="scene-horizon" />
      <div className="scene-moon" />
      <div className="scene-fireflies">
        {Array.from({ length: 11 }, (_, index) => (
          <span
            key={index}
            style={
              {
                '--fly-x': `${8 + ((index * 37) % 84)}%`,
                '--fly-y': `${18 + ((index * 53) % 58)}%`,
                '--fly-delay': `${(index * 0.73) % 5}s`,
                '--fly-duration': `${7 + (index % 4) * 2.4}s`,
                '--fly-size': `${2 + (index % 3)}px`,
              } as CSSProperties
            }
          />
        ))}
      </div>
      <svg
        className="scene-trees scene-trees-back"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        {BACK_TREES.map((tree, index) => (
          <path key={index} d={pinePath(tree.w, tree.h)} transform={`translate(${tree.x} 330)`} />
        ))}
      </svg>
      <svg
        className="scene-trees scene-trees-front"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        {FRONT_TREES.map((tree, index) => (
          <path key={index} d={pinePath(tree.w, tree.h)} transform={`translate(${tree.x} 340)`} />
        ))}
      </svg>
    </div>
  )
}
