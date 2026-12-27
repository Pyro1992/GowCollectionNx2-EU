#version 460
// FSR 1.0 EASU (AMD FidelityFX Super Resolution 1.0, MIT licence), full precision: the game's picture enlarged to the screen
layout(binding = 0) uniform sampler2D t;
layout(std140, binding = 0) uniform U { vec4 a, b, c; }; // a: border x,y, used size  b: output size, 1 / source size
layout(location = 0) out vec4 o;
void grad(inout vec2 dir, inout float len, float w, float lA, float lB, float lC, float lD, float lE) {
    float m = max(abs(lD - lC), abs(lC - lB)), dx = lD - lB;
    dir.x += dx * w;
    float s = m > 0.0 ? clamp(abs(dx) / m, 0.0, 1.0) : 0.0;
    len += s * s * w;
    m = max(abs(lE - lC), abs(lC - lA));
    float dy = lE - lA;
    dir.y += dy * w;
    s = m > 0.0 ? clamp(abs(dy) / m, 0.0, 1.0) : 0.0;
    len += s * s * w;
}
void tap(inout vec4 acc, vec2 off, vec2 dir, vec2 len, float lob, float clp, vec3 c) {
    vec2 v = vec2(dot(off, dir), dot(off, vec2(-dir.y, dir.x))) * len;
    float d2 = min(dot(v, v), clp), wB = 0.4 * d2 - 1.0, wA = lob * d2 - 1.0;
    wB *= wB, wA *= wA;
    float w = (1.5625 * wB - 0.5625) * wA;
    acc += vec4(c * w, w);
}
vec3 at(ivec2 p) { return texelFetch(t, clamp(p, ivec2(a.xy), ivec2(a.xy + a.zw) - 1), 0).rgb; }
float lum(vec3 c) { return c.r * 0.5 + c.b * 0.5 + c.g; }
void main() {
    vec2 pp = gl_FragCoord.xy * (a.zw / b.xy) - 0.5, fp = floor(pp);
    pp -= fp;
    ivec2 q = ivec2(fp) + ivec2(a.xy);
    vec3 B = at(q + ivec2(0, -1)), C = at(q + ivec2(1, -1));
    vec3 E = at(q + ivec2(-1, 0)), F = at(q), G = at(q + ivec2(1, 0)), H = at(q + ivec2(2, 0));
    vec3 I = at(q + ivec2(-1, 1)), J = at(q + ivec2(0, 1)), K = at(q + ivec2(1, 1)), L = at(q + ivec2(2, 1));
    vec3 N = at(q + ivec2(0, 2)), O = at(q + ivec2(1, 2));
    float bL = lum(B), cL = lum(C), eL = lum(E), fL = lum(F), gL = lum(G), hL = lum(H);
    float iL = lum(I), jL = lum(J), kL = lum(K), lL = lum(L), nL = lum(N), oL = lum(O);
    vec2 dir = vec2(0.0);
    float len = 0.0;
    grad(dir, len, (1.0 - pp.x) * (1.0 - pp.y), bL, eL, fL, gL, jL);
    grad(dir, len, pp.x * (1.0 - pp.y), cL, fL, gL, hL, kL);
    grad(dir, len, (1.0 - pp.x) * pp.y, fL, iL, jL, kL, nL);
    grad(dir, len, pp.x * pp.y, gL, jL, kL, lL, oL);
    float r = dot(dir, dir);
    dir = r < 1.0 / 32768.0 ? vec2(1.0, 0.0) : dir * inversesqrt(r);
    len *= 0.5;
    len *= len;
    float st = 1.0 / max(abs(dir.x), abs(dir.y));
    vec2 l2 = vec2(1.0 + (st - 1.0) * len, 1.0 - 0.5 * len);
    float lob = 0.5 - 0.29 * len, clp = 1.0 / lob;
    vec4 s = vec4(0.0);
    tap(s, vec2(0, -1) - pp, dir, l2, lob, clp, B);
    tap(s, vec2(1, -1) - pp, dir, l2, lob, clp, C);
    tap(s, vec2(-1, 1) - pp, dir, l2, lob, clp, I);
    tap(s, vec2(0, 1) - pp, dir, l2, lob, clp, J);
    tap(s, vec2(0, 0) - pp, dir, l2, lob, clp, F);
    tap(s, vec2(-1, 0) - pp, dir, l2, lob, clp, E);
    tap(s, vec2(1, 1) - pp, dir, l2, lob, clp, K);
    tap(s, vec2(2, 1) - pp, dir, l2, lob, clp, L);
    tap(s, vec2(2, 0) - pp, dir, l2, lob, clp, H);
    tap(s, vec2(1, 0) - pp, dir, l2, lob, clp, G);
    tap(s, vec2(1, 2) - pp, dir, l2, lob, clp, O);
    tap(s, vec2(0, 2) - pp, dir, l2, lob, clp, N);
    o = vec4(clamp(s.rgb / s.a, min(min(F, G), min(J, K)), max(max(F, G), max(J, K))), 1.0);
}
