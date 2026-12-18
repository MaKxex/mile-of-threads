"use client";

import { onSettled, Show } from "solid-js";
import type { JSX } from "@solidjs/web";
import { cn } from "@/lib/utils";

export const CLOUD_VARIANTS = {
  day: {
    cloudColor: "#fbf8f2",
    skyTopColor: "#3876ba",
    skyBottomColor: "#8cbfe8",
    lightColor: "#fff2d1",
    lightIntensity: 0.28,
    stars: 0,
  },
  night: {
    cloudColor: "#5a6483",
    skyTopColor: "#070b18",
    skyBottomColor: "#1b2748",
    lightColor: "#c7d6ff",
    lightIntensity: 0.14,
    stars: 1,
  },
  dawn: {
    cloudColor: "#e6c6d3",
    skyTopColor: "#2d3d7c",
    skyBottomColor: "#f3a892",
    lightColor: "#ffd0b0",
    lightIntensity: 0.3,
    stars: 0.25,
  },
  sunset: {
    cloudColor: "#e19a8a",
    skyTopColor: "#2b1b52",
    skyBottomColor: "#f27a4e",
    lightColor: "#ffab63",
    lightIntensity: 0.36,
    stars: 0,
  },
} as const;

export type CloudVariant = keyof typeof CLOUD_VARIANTS;

export const WEATHER_PRESETS = {
  // clear: open sky with only a few tiny thin wisps
  clear: { overcast: 0, rain: 0, snow: 0, cloudCover: 0, deck: 0, storm: 0, wisps: 1 },
  // overcast: grey blanket deck behind plenty of cumulus clouds
  overcast: { overcast: 1, rain: 0, snow: 0, cloudCover: 0.85, deck: 0.9, storm: 0.2, wisps: 0 },
  // rain: heavy billowing storm deck and dark thunderclouds
  rain: { overcast: 1, rain: 1, snow: 0, cloudCover: 0.85, deck: 1, storm: 1, wisps: 0 },
  // snow: soft pale winter deck with fewer, lighter clouds
  snow: { overcast: 0.85, rain: 0, snow: 1, cloudCover: 0.65, deck: 0.85, storm: 0.05, wisps: 0 },
} as const;

export type WeatherVariant = keyof typeof WEATHER_PRESETS;

export type CloudShaderProps = {
  className?: string;
  children?: JSX.Element;
  /** Preset palette; individual color props override it. */
  variant?: CloudVariant;
  /** Weather overlay: clear, overcast, rain or snow. */
  weather?: WeatherVariant;
  /** Animation speed multiplier. 1 = default drift. */
  speed?: number;
  /** Number of clouds (1-6). */
  count?: number;
  /** Cloud tint color (hex or rgb string). */
  cloudColor?: string;
  /** Sky color at the top (hex or rgb string). */
  skyTopColor?: string;
  /** Sky color at the bottom (hex or rgb string). */
  skyBottomColor?: string;
  /** Sun/moon glow and rim light color (hex or rgb string). */
  lightColor?: string;
  /** Sun/moon glow intensity. */
  lightIntensity?: number;
  /** Star visibility (0 = none, 1 = full). Enabled by the night variant. */
  stars?: number;
};

const VERT = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// Original cloud shader for Aceternity UI.
// Each cloud is an asymmetric envelope (dome top, flat base) filled with
// domain-warped billow noise. A second density sample above the pixel
// approximates self-shadowing. Clouds drift horizontally and wrap around.
const FRAG = `
precision highp float;

varying vec2 v_uv;

uniform vec2 u_res;
uniform float u_time;
uniform float u_count;
uniform vec3 u_cloud;
uniform vec3 u_skyTop;
uniform vec3 u_skyBottom;
uniform vec3 u_light;
uniform float u_lightIntensity;
uniform float u_stars;
uniform float u_overcast;
uniform float u_rain;
uniform float u_snow;
uniform float u_cloudCover;
uniform float u_deck;
uniform float u_storm;
uniform float u_wisps;
uniform float u_rows;

// Overcast: desaturate toward neutral grey and dim slightly, preserving
// the brightness the time-of-day palette already set.
vec3 overcastTone(vec3 c) {
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  vec3 grey = vec3(l) * vec3(0.92, 0.95, 1.0);
  return mix(c, grey, u_overcast * 0.85) * (1.0 - u_overcast * 0.15);
}

const mat2 R = mat2(0.80, 0.60, -0.60, 0.80);

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(41.31, 289.17))) * 26737.367);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float sum = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 4; i++) {
    sum += amp * vnoise(p);
    p = R * p * 2.03 + 19.19;
    amp *= 0.5;
  }
  return sum;
}

// billow noise: sharp puffy ridges, like cauliflower cloud tops
float billow(vec2 p) {
  float sum = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 5; i++) {
    sum += amp * (1.0 - abs(2.0 * vnoise(p) - 1.0));
    p = R * p * 2.11 + 13.37;
    amp *= 0.5;
  }
  return sum;
}

// raw density for one cloud at point p
float cloudDensity(vec2 p, vec2 c, vec2 r, float seed, float t) {
  vec2 q = p - c;

  // envelope: dome above the center, flat base below
  float ry = q.y > 0.0 ? r.y : r.y * 0.42;
  float env = 1.0 - length(vec2(q.x / r.x, q.y / ry));
  if (env < -0.35) return 0.0;

  // domain-warped billow detail, moves with the cloud, evolves slowly
  vec2 dp = q * (2.4 / r.x) + seed;
  dp += 0.6 * vec2(
    fbm(dp * 1.4 + t * 0.04),
    fbm(dp * 1.4 + 7.7 - t * 0.03)
  );
  float detail = billow(dp * 1.6);

  return env + (detail - 0.62) * 0.62;
}

// shades one cloud and blends it over the current color
vec3 shadeCloud(vec3 color, vec3 sky, vec2 p, vec2 c, vec2 r, float seed, float t, float dist) {
  float d = cloudDensity(p, c, r, seed, t);
  if (d < 0.02) return color;

  // sample density toward the sun (straight up) for self-shadowing
  float dUp = cloudDensity(p + vec2(0.0, r.y * 0.55), c, r, seed, t);
  float occl = clamp((dUp - d) * 1.1 + d * 0.55, 0.0, 1.0);

  vec3 base = overcastTone(u_cloud) * (1.0 - u_storm * 0.28);
  vec3 lit = base * 1.04;
  vec3 shadow = mix(base * 0.60, sky, 0.38);
  vec3 cloudCol = mix(lit, shadow, occl * 0.85);

  float alpha = smoothstep(0.02, 0.38, d);

  // silver lining on thin edges, tinted by the light source
  float rim = smoothstep(0.02, 0.14, d) * (1.0 - smoothstep(0.14, 0.40, d));
  cloudCol += rim * u_light * 0.10 * (1.0 - u_overcast * 0.75);

  // atmospheric perspective: far clouds fade into the sky
  cloudCol = mix(cloudCol, sky, dist * 0.35);
  alpha *= mix(1.0, 0.8, dist);

  return mix(color, cloudCol, alpha);
}

// one drifting cloud: horizontal wrap + gentle vertical bob
vec3 cloudPass(vec3 color, vec3 sky, vec2 p, float aspect, float t,
               float spd, float phase, float y, vec2 r, float seed, float dist) {
  float cx = mix(-r.x - 0.25, aspect + r.x + 0.25, fract(t * spd + phase));
  // y is a fraction of the full page; scale by page height in viewport units.
  float cy = y * max(u_rows, 1.0) + sin(t * 0.05 + phase * 6.2831) * 0.012;
  return shadeCloud(color, sky, p, vec2(cx, cy), r, seed, t, dist);
}

// falling rain streaks: thin slanted lines, wrapping cells, two layers
float rainPass(vec2 p, float t, float cols, float rows, float speed, float seed) {
  vec2 q = vec2((p.x + p.y * 0.16) * cols + seed, p.y * rows + t * speed);
  vec2 id = floor(q);
  vec2 f = fract(q);
  float h = hash(id);
  float x = 0.2 + hash(id + 5.3) * 0.6;
  float line = 1.0 - smoothstep(0.0, 0.09, abs(f.x - x));
  float tail = smoothstep(0.0, 0.35, f.y) * (1.0 - smoothstep(0.45, 1.0, f.y));
  return line * tail * step(0.6, h);
}

float sdSeg(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

// Crisp six-armed snowflake: fold to one 60-degree wedge, then measure
// distance to the spoke and its two V branches.
float crystalDist(vec2 v, float r) {
  const float SECTOR = 1.0471976;
  float ang = atan(v.y, v.x);
  ang = mod(ang + SECTOR * 0.5, SECTOR) - SECTOR * 0.5;
  vec2 q = vec2(cos(ang), sin(ang)) * length(v);
  float d = sdSeg(q, vec2(0.0, 0.0), vec2(r, 0.0));
  d = min(d, sdSeg(q, vec2(0.5 * r, 0.0), vec2(0.82 * r, 0.4 * r)));
  d = min(d, sdSeg(q, vec2(0.5 * r, 0.0), vec2(0.82 * r, -0.4 * r)));
  return d;
}

// slow drifting snow: crisp snowflake glyphs mixed with small round specks,
// no glow; each flake sways and tumbles on its own phase
float snowPass(vec2 p, float t, float scale, float speed, float seed,
               float density, float crystalChance) {
  vec2 q = vec2(p.x * scale, (p.y + t * speed) * scale) + vec2(seed, seed * 1.7);
  vec2 id = floor(q);
  vec2 f = fract(q);
  float h = hash(id);
  vec2 pos = 0.25 + 0.5 * vec2(hash(id + 2.1), hash(id + 7.9));
  pos.x += 0.14 * sin(t * 0.9 + h * 31.0 + hash(id + 6.7) * 6.2831);
  vec2 v = f - pos;
  float rad = length(v);
  float sz = 0.03 + 0.04 * hash(id + 4.4);
  // One screen pixel expressed in this layer's cell units: keeps the
  // shapes smooth and at least ~1px wide instead of aliased hairlines.
  float aa = scale * (max(u_rows, 1.0) / u_res.y);
  float edge = aa * 1.1;
  float shape;
  if (hash(id + 9.2) < crystalChance) {
    if (rad > sz + edge * 2.0) return 0.0;
    float spin = t * (0.2 + 0.3 * hash(id + 3.3)) * (h > 0.5 ? 1.0 : -1.0);
    v = mat2(cos(spin), sin(spin), -sin(spin), cos(spin)) * v;
    float d = crystalDist(v, sz);
    float w = max(sz * 0.11, edge);
    shape = 1.0 - smoothstep(w - edge, w + edge, d);
  } else {
    float dotR = max(sz * (0.22 + 0.22 * hash(id + 8.1)), edge);
    if (rad > dotR + edge) return 0.0;
    shape = 1.0 - smoothstep(dotR - edge, dotR + edge, rad);
  }
  return shape * step(density, h);
}

void main() {
  // One continuous full-page sky. Coordinates use viewport-height units on
  // both axes (isotropic, nothing tiled or repeated), so clouds stay crisp
  // and keep their shape while the canvas spans the whole document.
  float rows = max(u_rows, 1.0);
  float aspect = (u_res.x / u_res.y) * rows;
  vec2 p = vec2(v_uv.x * aspect, v_uv.y * rows);
  float t = u_time;

  vec3 skyBottom = overcastTone(u_skyBottom);
  vec3 sky = mix(skyBottom, overcastTone(u_skyTop), v_uv.y);
  vec3 color = sky;

  // faint haze band near the horizon
  color = mix(color, skyBottom * 1.06, smoothstep(0.35, 0.0, v_uv.y) * 0.5);
  color *= 1.0 - u_storm * 0.12;

  // soft moon/sun glow, upper area (top of the page), muted by cloud cover
  vec2 sunPos = vec2(aspect * 0.78, rows - 0.08);
  float sunDist = length(p - sunPos);
  color += u_light * exp(-sunDist * sunDist * 5.0) * u_lightIntensity
    * (1.0 - u_overcast * 0.92) * (1.0 - u_storm * 0.35);

  // night stars, sparse and twinkling, fading toward the horizon.
  // They sit behind the cloud layers, so overcast/rain hide them only where
  // the clouds are dense and let them peek through gaps.
  if (u_stars > 0.01) {
    vec2 sp = p * 36.0;
    vec2 cell = floor(sp);
    float h = hash(cell);
    vec2 off = (vec2(hash(cell + 3.7), hash(cell + 9.1)) - 0.5) * 0.6;
    float sd = length(fract(sp) - 0.5 - off);
    float twinkle = 0.65 + 0.35 * sin(t * 1.7 + h * 40.0);
    float star = ((1.0 - smoothstep(0.0, 0.04, sd))
      + (1.0 - smoothstep(0.0, 0.14, sd)) * 0.25)
      * step(0.92, h) * twinkle;
    color += vec3(0.85, 0.92, 1.0) * star * u_stars
      * smoothstep(0.0, 0.1, v_uv.y);
  }

  // thin cirrus streaks, stretched horizontally, high in the sky
  float cirrusBand = smoothstep(0.55, 0.8, v_uv.y) * (1.0 - smoothstep(0.9, 1.0, v_uv.y));
  if (u_cloudCover > 0.01 && cirrusBand > 0.01) {
    float streak = fbm(vec2(p.x * 1.6 - t * 0.006, p.y * 12.0));
    float wisp = smoothstep(0.52, 0.78, streak) * cirrusBand;
    color = mix(color, overcastTone(u_cloud) * 0.98, wisp * 0.35 * smoothstep(0.0, 0.5, u_cloudCover));
  }

  // clear-sky wisps: a few tiny, flat, semi-transparent cloudlets
  if (u_wisps > 0.01) {
    color = mix(color, cloudPass(color, sky, p, aspect, t, 0.005, 0.14, 0.76, vec2(0.22, 0.022), 23.1, 0.35), 0.5 * u_wisps);
    color = mix(color, cloudPass(color, sky, p, aspect, t, 0.007, 0.68, 0.58, vec2(0.16, 0.018), 67.4, 0.3), 0.42 * u_wisps);
    color = mix(color, cloudPass(color, sky, p, aspect, t, 0.009, 0.40, 0.38, vec2(0.25, 0.024), 38.9, 0.25), 0.4 * u_wisps);
    color = mix(color, cloudPass(color, sky, p, aspect, t, 0.004, 0.86, 0.86, vec2(0.14, 0.016), 51.2, 0.4), 0.38 * u_wisps);
    color = mix(color, cloudPass(color, sky, p, aspect, t, 0.011, 0.27, 0.48, vec2(0.13, 0.015), 82.6, 0.3), 0.36 * u_wisps);
  }

  // continuous overcast / storm cloud deck
  if (u_deck > 0.01) {
    vec2 q = vec2(p.x * 1.15, p.y * 2.1) + vec2(t * 0.008, 0.0);
    float warp = fbm(q * 1.25 + t * 0.012);
    vec2 qq = q + vec2(warp * 0.8, warp * 0.35);
    float n = fbm(qq * 1.35 + vec2(t * 0.01, 0.0));
    float bill = billow(qq * 1.8 + vec2(t * 0.004, warp));
    float density = mix(n, bill, 0.25 + 0.55 * u_storm)
      + (bill - 0.62) * (0.18 + 0.25 * u_storm);
    float lo = 0.62 - u_deck * 0.38;
    float hi = 0.86 - u_deck * 0.30;
    float cover = smoothstep(lo, hi, density) * u_deck;
    // shading from a neighbouring density sample, like the cumulus pass
    float nUp = fbm((qq + vec2(0.08, 0.16)) * 1.35 + vec2(t * 0.01, 0.0));
    float shade = clamp(0.55 + (nUp - n) * 4.0 + (bill - 0.55) * 0.5, 0.0, 1.0);
    vec3 deckBase = overcastTone(u_cloud) * (1.0 - u_storm * 0.25);
    vec3 deckLit = deckBase * mix(1.04, 0.86, u_storm);
    vec3 deckDark = mix(deckBase * 0.58, vec3(0.15, 0.17, 0.21), u_storm * 0.6);
    vec3 deckCol = mix(deckDark, deckLit, shade);
    color = mix(color, deckCol, cover);
  }

  // cumulus layers: cloudCover (0 = cloudless clear sky) fades them in/out
  float cc = u_count * u_cloudCover;
  if (cc > 0.01) {
    float f = clamp(cc - 4.5, 0.0, 1.0);
    // far layer: small, high, slow
    if (f > 0.001) {
      color = mix(color, cloudPass(color, sky, p, aspect, t, 0.006, 0.10, 0.96, vec2(0.20, 0.10), 43.7, 1.0), f);
    }
    f = clamp(cc - 3.5, 0.0, 1.0);
    if (f > 0.001) {
      color = mix(color, cloudPass(color, sky, p, aspect, t, 0.008, 0.62, 0.88, vec2(0.24, 0.12), 71.3, 0.85), f);
    }

    // middle layer
    f = clamp(cc - 2.5, 0.0, 1.0);
    if (f > 0.001) {
      color = mix(color, cloudPass(color, sky, p, aspect, t, 0.011, 0.33, 0.68, vec2(0.34, 0.16), 17.3, 0.55), f);
    }
    f = clamp(cc - 1.5, 0.0, 1.0);
    if (f > 0.001) {
      color = mix(color, cloudPass(color, sky, p, aspect, t, 0.013, 0.80, 0.50, vec2(0.30, 0.15), 29.9, 0.45), f);
    }

    // near layer: big, low, fast
    f = clamp(cc - 0.5, 0.0, 1.0);
    if (f > 0.001) {
      color = mix(color, cloudPass(color, sky, p, aspect, t, 0.016, 0.05, 0.34, vec2(0.46, 0.20), 91.1, 0.15), f);
    }
    f = clamp(cc, 0.0, 1.0);
    if (f > 0.001) {
      color = mix(color, cloudPass(color, sky, p, aspect, t, 0.020, 0.48, 0.14, vec2(0.56, 0.24), 57.2, 0.0), f);
    }
  }

  // precipitation sits in front of the clouds
  if (u_snow > 0.01) {
    float flake = snowPass(p, t, 30.0, 0.025, 2.3, 0.72, 0.15) * 0.6
      + snowPass(p, t, 20.0, 0.040, 9.7, 0.82, 0.45) * 0.8
      + snowPass(p, t, 12.0, 0.060, 15.1, 0.9, 0.65) * 1.0;
    color = mix(color, vec3(0.95, 0.97, 1.0), clamp(flake, 0.0, 1.0) * u_snow * 0.92);
  }
  if (u_rain > 0.01) {
    float streak = rainPass(p, t, 46.0, 13.0, 14.0, 1.3) * 0.6
      + rainPass(p, t, 62.0, 17.0, 19.0, 7.1) * 0.4;
    color = mix(color, vec3(0.74, 0.80, 0.88), clamp(streak, 0.0, 1.0) * u_rain * 0.5);
  }

  gl_FragColor = vec4(color, 1.0);
}
`;

function parseHex(color: string): [number, number, number] {
  const value = color.trim();
  if (value.startsWith("#")) {
    const hex = value.slice(1);
    if (hex.length === 3) {
      return [
        parseInt(hex[0] + hex[0], 16) / 255,
        parseInt(hex[1] + hex[1], 16) / 255,
        parseInt(hex[2] + hex[2], 16) / 255,
      ];
    }
    return [
      parseInt(hex.slice(0, 2), 16) / 255,
      parseInt(hex.slice(2, 4), 16) / 255,
      parseInt(hex.slice(4, 6), 16) / 255,
    ];
  }
  const rgb = value.match(/[\d.]+/g);
  if (rgb && rgb.length >= 3) {
    return [Number(rgb[0]) / 255, Number(rgb[1]) / 255, Number(rgb[2]) / 255];
  }
  return [0.95, 0.95, 0.95];
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export const CloudShader = (props: CloudShaderProps) => {
  let canvasEl: HTMLCanvasElement | undefined;

  onSettled(() => {
    const canvas = canvasEl;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      premultipliedAlpha: false,
    });
    if (!gl) return;

    const vert = compile(gl, gl.VERTEX_SHADER, VERT);
    const frag = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vert || !frag) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.bindAttribLocation(program, 0, "a_pos");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const loc = {
      res: gl.getUniformLocation(program, "u_res"),
      time: gl.getUniformLocation(program, "u_time"),
      count: gl.getUniformLocation(program, "u_count"),
      cloud: gl.getUniformLocation(program, "u_cloud"),
      skyTop: gl.getUniformLocation(program, "u_skyTop"),
      skyBottom: gl.getUniformLocation(program, "u_skyBottom"),
      light: gl.getUniformLocation(program, "u_light"),
      lightIntensity: gl.getUniformLocation(program, "u_lightIntensity"),
      stars: gl.getUniformLocation(program, "u_stars"),
      overcast: gl.getUniformLocation(program, "u_overcast"),
      rain: gl.getUniformLocation(program, "u_rain"),
      snow: gl.getUniformLocation(program, "u_snow"),
      cloudCover: gl.getUniformLocation(program, "u_cloudCover"),
      deck: gl.getUniformLocation(program, "u_deck"),
      storm: gl.getUniformLocation(program, "u_storm"),
      wisps: gl.getUniformLocation(program, "u_wisps"),
      rows: gl.getUniformLocation(program, "u_rows"),
    };

    let frame = 0;
    let running = true;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const w = Math.max(1, Math.floor(width * dpr));
      const h = Math.max(1, Math.floor(height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform2f(loc.res, w, h);
      // Page height in viewport heights: keeps shader features crisp and
      // screen-sized while the canvas spans the whole document.
      const rows = Math.max(1, height / Math.max(1, window.innerHeight));
      gl.uniform1f(loc.rows, rows);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    resize();

    type RGB = [number, number, number];
    type Palette = {
      cloud: RGB;
      skyTop: RGB;
      skyBottom: RGB;
      light: RGB;
      lightIntensity: number;
      stars: number;
      overcast: number;
      rain: number;
      snow: number;
      cloudCover: number;
      deck: number;
      storm: number;
      wisps: number;
    };
    const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
    const lerpRgb = (a: RGB, b: RGB, k: number): RGB => [
      lerp(a[0], b[0], k),
      lerp(a[1], b[1], k),
      lerp(a[2], b[2], k),
    ];

    const start = performance.now();
    let prevNow = start;
    let current: Palette | undefined;

    const draw = (now: number) => {
      if (!running) return;
      const preset = CLOUD_VARIANTS[props.variant ?? "day"];
      const weatherPreset = WEATHER_PRESETS[props.weather ?? "clear"];
      const target: Palette = {
        cloud: parseHex(props.cloudColor ?? preset.cloudColor),
        skyTop: parseHex(props.skyTopColor ?? preset.skyTopColor),
        skyBottom: parseHex(props.skyBottomColor ?? preset.skyBottomColor),
        light: parseHex(props.lightColor ?? preset.lightColor),
        lightIntensity: props.lightIntensity ?? preset.lightIntensity,
        stars: props.stars ?? preset.stars,
        overcast: weatherPreset.overcast,
        rain: weatherPreset.rain,
        snow: weatherPreset.snow,
        cloudCover: weatherPreset.cloudCover,
        deck: weatherPreset.deck,
        storm: weatherPreset.storm,
        wisps: weatherPreset.wisps,
      };
      const speed = props.speed ?? 1;
      const cloudCount = Math.min(6, Math.max(1, props.count ?? 6));

      if (!current || reduceMotion) {
        current = target;
      } else {
        // Ease toward the target palette so day/night reads as a slow dawn.
        const dt = Math.min(Math.max((now - prevNow) / 1000, 0), 0.1);
        const k = 1 - Math.exp(-dt * 0.85);
        current = {
          cloud: lerpRgb(current.cloud, target.cloud, k),
          skyTop: lerpRgb(current.skyTop, target.skyTop, k),
          skyBottom: lerpRgb(current.skyBottom, target.skyBottom, k),
          light: lerpRgb(current.light, target.light, k),
          lightIntensity: lerp(current.lightIntensity, target.lightIntensity, k),
          stars: lerp(current.stars, target.stars, k),
          overcast: lerp(current.overcast, target.overcast, k),
          rain: lerp(current.rain, target.rain, k),
          snow: lerp(current.snow, target.snow, k),
          cloudCover: lerp(current.cloudCover, target.cloudCover, k),
          deck: lerp(current.deck, target.deck, k),
          storm: lerp(current.storm, target.storm, k),
          wisps: lerp(current.wisps, target.wisps, k),
        };
      }
      prevNow = now;

      const elapsed = reduceMotion ? 0 : ((now - start) / 1000) * speed;

      gl.uniform1f(loc.time, elapsed);
      gl.uniform1f(loc.count, cloudCount);
      gl.uniform3f(loc.cloud, current.cloud[0], current.cloud[1], current.cloud[2]);
      gl.uniform3f(loc.skyTop, current.skyTop[0], current.skyTop[1], current.skyTop[2]);
      gl.uniform3f(loc.skyBottom, current.skyBottom[0], current.skyBottom[1], current.skyBottom[2]);
      gl.uniform3f(loc.light, current.light[0], current.light[1], current.light[2]);
      gl.uniform1f(loc.lightIntensity, current.lightIntensity);
      gl.uniform1f(loc.stars, current.stars);
      gl.uniform1f(loc.overcast, current.overcast);
      gl.uniform1f(loc.rain, current.rain);
      gl.uniform1f(loc.snow, current.snow);
      gl.uniform1f(loc.cloudCover, current.cloudCover);
      gl.uniform1f(loc.deck, current.deck);
      gl.uniform1f(loc.storm, current.storm);
      gl.uniform1f(loc.wisps, current.wisps);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  });

  return (
    <div
      class={cn(
        "relative h-full min-h-80 w-full overflow-hidden",
        props.className,
      )}
    >
      <canvas
        ref={(el) => (canvasEl = el)}
        class="pointer-events-none absolute inset-0 h-full w-full"
      />
      <Show when={props.children}>
        <div class="relative z-10 flex h-full w-full items-center justify-center">
          {props.children}
        </div>
      </Show>
    </div>
  );
};
