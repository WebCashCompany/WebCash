// Camada fina sobre WebGL2: compila em segundo plano e avisa quando a placa falha.
import { VERT } from './planetas.glsl.js';

export function criarMotor(canvas, alpha, aoPerder) {
  const op = { antialias: false, alpha, premultipliedAlpha: true, depth: false, stencil: false, powerPreference: 'high-performance' };
  let gl = null, par = null, vs = null, ruido = null, atual = null;
  const progs = new Map(), fontes = new Map();
  try { gl = canvas.getContext('webgl2', op); } catch { /* sem WebGL2 */ }
  if (!gl) return null;

  function iniciar() {
    progs.clear(); atual = null;
    par = gl.getExtension('KHR_parallel_shader_compile');
    vs = gl.createShader(gl.VERTEX_SHADER); gl.shaderSource(vs, VERT); gl.compileShader(vs);
    gl.bindVertexArray(gl.createVertexArray());
    // ruído 32³ que se repete: uma leitura de textura no lugar de oito contas por ponto
    const n = 32, d = new Uint8Array(n ** 3); let h = 1234567;
    for (let i = 0; i < d.length; i++) { h = Math.imul(h ^ h >>> 15, 2246822507) + 0x9e3779b9 | 0; d[i] = (h ^ h >>> 13) & 255; }
    ruido = gl.createTexture(); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_3D, ruido);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage3D(gl.TEXTURE_3D, 0, gl.R8, n, n, n, 0, gl.RED, gl.UNSIGNED_BYTE, d);
    for (const [p, v] of [['WRAP_S', 'REPEAT'], ['WRAP_T', 'REPEAT'], ['WRAP_R', 'REPEAT'], ['MIN_FILTER', 'LINEAR'], ['MAG_FILTER', 'LINEAR']]) gl.texParameteri(gl.TEXTURE_3D, gl['TEXTURE_' + p], gl[v]);
    gl.enable(gl.BLEND); gl.enable(gl.SCISSOR_TEST);
  }
  function pedir(nome) {
    if (progs.has(nome)) return progs.get(nome);
    const pr = gl.createProgram(), fs = gl.createShader(gl.FRAGMENT_SHADER), e = { pr, fs, ok: false, falhou: false, u: null };
    gl.shaderSource(fs, fontes.get(nome)); gl.compileShader(fs); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
    progs.set(nome, e); return e;
  }
  let sinc = 0; // sem a extensão, confere no máximo um programa por quadro
  function pronto(nome) {
    const e = pedir(nome); if (e.ok) return true; if (e.falhou || gl.isContextLost()) return false;
    if (par ? !gl.getProgramParameter(e.pr, par.COMPLETION_STATUS_KHR) : sinc++ > 0) return false;
    if (!gl.getProgramParameter(e.pr, gl.LINK_STATUS)) {
      if (!gl.isContextLost()) { e.falhou = true; console.error('Shader', nome, gl.getShaderInfoLog(e.fs) || gl.getProgramInfoLog(e.pr)); }
      return false;
    }
    e.u = {}; const T = { [gl.FLOAT]: '1fv', [gl.FLOAT_VEC2]: '2fv', [gl.FLOAT_VEC3]: '3fv', [gl.FLOAT_VEC4]: '4fv' };
    gl.useProgram(e.pr); atual = nome;
    for (let i = 0, n = gl.getProgramParameter(e.pr, gl.ACTIVE_UNIFORMS); i < n; i++) {
      const a = gl.getActiveUniform(e.pr, i), k = a.name.replace('[0]', ''), l = gl.getUniformLocation(e.pr, a.name);
      if (a.type === gl.SAMPLER_2D || a.type === gl.SAMPLER_3D) gl.uniform1i(l, { uTx: 0, uNm: 1, uRd: 2, uAr: 3 }[k]);
      else e.u[k] = a.type === gl.FLOAT_MAT3 ? v => gl.uniformMatrix3fv(l, false, v) : v => gl['uniform' + T[a.type]](l, typeof v === 'number' ? [v] : v);
    }
    return e.ok = true;
  }
  const MODOS = { opaco: [1, 0], tela: [1, 'ONE_MINUS_SRC_COLOR'], alfa: [1, 'ONE_MINUS_SRC_ALPHA'] };

  let perdas = 0, prazo = 0;
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); perdas++; clearTimeout(prazo); if (perdas > 1) aoPerder(true); else { aoPerder(false); prazo = setTimeout(() => aoPerder(true), 4000); } });
  canvas.addEventListener('webglcontextrestored', () => { clearTimeout(prazo); iniciar(); m.aoVoltar?.(); });
  iniciar();
  const m = {
    gl, pronto, pedir,
    registrar(o) { for (const [k, v] of Object.entries(o)) fontes.set(k, v); },
    perdido: () => gl.isContextLost(),
    falhou: nome => !!progs.get(nome)?.falhou,
    quadro() { sinc = 0; gl.viewport(0, 0, canvas.width, canvas.height); },
    limpar() { gl.scissor(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); },
    // rect em px do canvas, origem embaixo; null = tela toda
    desenhar(nome, modo, rect, ...us) {
      if (!pronto(nome)) return false;
      let [x, y, w, h] = rect || [0, 0, canvas.width, canvas.height]; const x2 = Math.min(canvas.width, Math.ceil(x + w)), y2 = Math.min(canvas.height, Math.ceil(y + h)); x = Math.max(0, Math.floor(x)); y = Math.max(0, Math.floor(y));
      if (x2 <= x || y2 <= y) return true;
      const e = progs.get(nome); if (atual !== nome) { gl.useProgram(e.pr); atual = nome; }
      for (const o of us) for (const k in o) e.u[k]?.(o[k]);
      const b = MODOS[modo]; gl.blendFunc(b[0], b[1] && gl[b[1]]); gl.scissor(x, y, x2 - x, y2 - y); gl.drawArrays(gl.TRIANGLES, 0, 3); return true;
    },
  };
  return m;
}
