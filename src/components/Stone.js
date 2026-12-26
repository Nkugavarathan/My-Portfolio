import React, { useEffect, useRef } from "react"

// Rotate the rock in object space so the mineral texture follows its surface.
const vertex = `
attribute vec3 position;
uniform float time;
varying vec3 stone;
varying vec3 view;
void main() {
  stone = position;
  float angle = time * .25;
  float tilt = .33 * sin(time * .39);
  float c = cos(angle), s = sin(angle);
  vec3 p = vec3(c * position.x + s * position.z, position.y,
                c * position.z - s * position.x);
  p.xy = mat2(cos(tilt), sin(tilt), -sin(tilt), cos(tilt)) * p.xy;
  view = p;
  p.y += .035 * sin(time * .88);
  gl_Position = vec4(.81 * p.xy, -.65 * p.z, 1.);
}`

const fragment = `
precision highp float;
varying vec3 view;
varying vec3 stone;
float hash(vec3 p) {
  p = fract(p * .1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f*f*(3.-2.*f);
  vec2 d = vec2(0.,1.);
  return mix(
    mix(mix(hash(i),hash(i+d.yxx),f.x),mix(hash(i+d.xyx),hash(i+d.yyx),f.x),f.y),
    mix(mix(hash(i+d.xxy),hash(i+d.yxy),f.x),mix(hash(i+d.xyy),hash(i+d.yyy),f.x),f.y),f.z);
}
void main() {
  vec3 n = normalize(cross(dFdx(view), dFdy(view)));
  float grain = noise(stone*110.) + noise(stone*245.) - 1.;
  float mineral = noise(stone*7.) + .5*noise(stone*26.) - .75;
  float key = max(dot(n,normalize(vec3(-.7,.85,.55))),0.);
  float rim = pow(1.-max(0.,n.z), 3.);
  vec3 color = mix(vec3(.09,.085,.15),vec3(.65,.64,.72),key);
  color += vec3(.22,.19,.45)*max(0.,n.x);
  color += rim*vec3(.25,.23,.34);
  color += (.15*mineral + .18*grain) * (.5+key);
  gl_FragColor = vec4(color,1.);
}`

// A closed, irregular sphere with broad faces and smaller chipped facets.
function buildMesh() {
  const vertices = []
  const rows = 54
  const columns = 96
  const point = (i, j) => {
    const lon = (i % columns) * 2 * Math.PI / columns
    const lat = Math.PI * j / rows
    const x = Math.sin(lat) * Math.cos(lon)
    const y = Math.cos(lat)
    const z = Math.sin(lat) * Math.sin(lon)
    const seed = Math.sin(127.1 * (i % columns) + 311.7 * j) * 43758.5453
    const chip = (seed - Math.floor(seed) - .5) * Math.sin(lat)
    const radius = 1 + .095 * Math.sin(4*x + 2*z) * Math.cos(3*y - z)
      + .065 * Math.cos(5*z - y) * Math.sin(5*y + x)
      + .028 * Math.sin(12*x + 8*y) * Math.cos(9*z - 7*y)
      + .018 * chip
    return [x * radius * 1.04, y * radius * .93, z * radius]
  }
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < columns; i++) {
      const a = point(i, j), b = point(i + 1, j)
      const c = point(i, j + 1), d = point(i + 1, j + 1)
      vertices.push(...a, ...b, ...c, ...c, ...b, ...d)
    }
  }
  return new Float32Array(vertices)
}

export default function Stone() {
  const canvas = useRef(null)
  useEffect(() => {
    const element = canvas.current
    const gl = element.getContext("webgl", { antialias: true })
    if (!gl || !gl.getExtension("OES_standard_derivatives")) return

    const program = gl.createProgram()
    function attach(type, source) {
      const shader = gl.createShader(type)
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      gl.attachShader(program, shader)
      gl.deleteShader(shader)
    }
    attach(gl.VERTEX_SHADER, vertex)
    attach(gl.FRAGMENT_SHADER, "#extension GL_OES_standard_derivatives : enable\n" + fragment)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program)
      return
    }
    element.classList.add("ready")
    gl.useProgram(program)
    const buffer = gl.createBuffer()
    const mesh = buildMesh()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, mesh, gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, "position")
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 3, gl.FLOAT, false, 0, 0)
    gl.enable(gl.DEPTH_TEST)
    const time = gl.getUniformLocation(program, "time")
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame, last, visible = false, elapsed = 0
    function draw(now) {
      if (last === undefined || now - last >= 32) {
        elapsed += last === undefined ? 0 : (now - last) / 1000
        last = now
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
        gl.uniform1f(time, elapsed)
        gl.drawArrays(gl.TRIANGLES, 0, mesh.length / 3)
      }
      if (visible && !motion.matches) frame = requestAnimationFrame(draw)
    }
    function update() {
      cancelAnimationFrame(frame)
      last = undefined
      if (visible) frame = requestAnimationFrame(draw)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(element)
    motion.addEventListener("change", update)
    return () => {
      observer.disconnect()
      motion.removeEventListener("change", update)
      cancelAnimationFrame(frame)
      element.classList.remove("ready")
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    }
  }, [])

  return <canvas className="stone" ref={canvas} width="720" height="720" aria-hidden="true" />
}
