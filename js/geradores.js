// Geradores de exercícios infinitos para assuntos de cálculo que mais caem:
// sub-redes IPv4, conversão de bases e permissões Linux (chmod).
(function () {
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];

  // Monta questão no formato do banco (correta primeiro), completando distratores únicos.
  function montar(tema, enun, certa, distratores, exp, reserva) {
    const set = new Set([String(certa)]);
    const alt = [String(certa)];
    for (const d of distratores) {
      const s = String(d);
      if (!set.has(s)) { set.add(s); alt.push(s); }
      if (alt.length === 5) break;
    }
    let guard = 0;
    while (alt.length < 5 && guard++ < 200) {
      const s = String(reserva());
      if (!set.has(s)) { set.add(s); alt.push(s); }
    }
    return { id: 'gen-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7), tema, dif: 2, enun, alt, exp, gerada: true };
  }

  // ---------- Sub-redes ----------
  const ipStr = n => [24, 16, 8, 0].map(s => (n >>> s) & 255).join('.');
  const mascara = p => (p === 0 ? 0 : (0xFFFFFFFF << (32 - p)) >>> 0);

  function subrede() {
    const p = rnd(20, 30);
    const ip = ((rnd(1, 223) << 24) >>> 0) + rnd(0, 0xFFFFFF);
    const m = mascara(p);
    const rede = (ip & m) >>> 0;
    const bloco = 2 ** (32 - p);
    const bc = (rede + bloco - 1) >>> 0;
    const hosts = bloco - 2;
    const alvo = `${ipStr(ip)}/${p}`;
    const exp = `Prefixo /${p} → máscara ${ipStr(m)}; ${32 - p} bits de host → bloco de ${bloco} endereços. ` +
      `Rede = ${ipStr(rede)}, broadcast = ${ipStr(bc)}, primeiro host = ${ipStr(rede + 1)}, último host = ${ipStr(bc - 1)}, hosts utilizáveis = 2^${32 - p} − 2 = ${hosts}. ` +
      `Método rápido: no octeto "interessante", o bloco é 256 − valor da máscara; a rede é o maior múltiplo do bloco que não ultrapassa o IP.`;
    const reservaIP = () => ipStr((rede + bloco * rnd(-3, 3) + rnd(-1, 1)) >>> 0);
    const tipo = rnd(0, 4);
    if (tipo === 0) {
      return montar('redes', `Qual é o endereço de REDE do host ${alvo}?`, ipStr(rede),
        [ipStr(rede + bloco), ipStr((rede - bloco) >>> 0), ipStr((ip & mascara(p - 1)) >>> 0), ipStr(bc), ipStr(rede + 1)], exp, reservaIP);
    }
    if (tipo === 1) {
      return montar('redes', `Qual é o endereço de BROADCAST da sub-rede do host ${alvo}?`, ipStr(bc),
        [ipStr(bc + bloco), ipStr(bc - 1), ipStr(rede), ipStr((rede + bloco / 2 - 1) >>> 0), ipStr((rede + 2 * bloco - 1) >>> 0)], exp, reservaIP);
    }
    if (tipo === 2) {
      return montar('redes', `Quantos endereços de host utilizáveis existem em uma sub-rede /${p}?`, hosts,
        [bloco, bloco / 2 - 2, bloco * 2 - 2, bloco - 1, bloco / 2], exp, () => 2 ** rnd(2, 12) - pick([0, 1, 2]));
    }
    if (tipo === 3) {
      return montar('redes', `Qual máscara decimal corresponde ao prefixo /${p}?`, ipStr(m),
        [ipStr(mascara(p - 1)), ipStr(mascara(p + 1)), ipStr(mascara(p - 8 > 0 ? p - 8 : p + 2)), ipStr(mascara(p - 2))], exp,
        () => ipStr(mascara(rnd(16, 30))));
    }
    return montar('redes', `Qual é o ÚLTIMO endereço de host utilizável da sub-rede de ${alvo}?`, ipStr(bc - 1),
      [ipStr(bc), ipStr(bc - 2), ipStr(rede + 1), ipStr(bc + bloco - 1), ipStr(bc + 1)], exp, reservaIP);
  }

  // ---------- Conversão de bases ----------
  const bin8 = n => n.toString(2).padStart(8, '0');
  const hex = n => n.toString(16).toUpperCase();

  function bases() {
    const n = rnd(17, 255);
    const tipo = rnd(0, 4);
    const vizinhos = [n + 1, n - 1, n + 2, n - 2, n ^ 16, n ^ 4, n + 16, n - 16, n ^ 1].filter(x => x > 0 && x < 256 && x !== n);
    const exp = `${n} em decimal = ${bin8(n)} em binário = ${hex(n)} em hexadecimal. ` +
      `Binário → decimal: some as potências de 2 dos bits 1 (128, 64, 32, 16, 8, 4, 2, 1). ` +
      `Binário ↔ hex: agrupe de 4 em 4 bits (${bin8(n).slice(0, 4)} = ${hex(n >> 4)}, ${bin8(n).slice(4)} = ${hex(n & 15)}).`;
    const res = () => rnd(17, 255);
    if (tipo === 0) return montar('hw', `Converta o decimal ${n} para binário (8 bits).`, bin8(n), vizinhos.map(bin8), exp, () => bin8(res()));
    if (tipo === 1) return montar('hw', `Converta o binário ${bin8(n)} para decimal.`, n, vizinhos, exp, res);
    if (tipo === 2) return montar('hw', `Converta o hexadecimal ${hex(n)} para decimal.`, n, vizinhos, exp, res);
    if (tipo === 3) return montar('hw', `Converta o decimal ${n} para hexadecimal.`, hex(n), vizinhos.map(hex), exp, () => hex(res()));
    return montar('hw', `Converta o binário ${bin8(n)} para hexadecimal.`, hex(n), vizinhos.map(hex), exp, () => hex(res()));
  }

  // ---------- chmod ----------
  const simb = d => (d & 4 ? 'r' : '-') + (d & 2 ? 'w' : '-') + (d & 1 ? 'x' : '-');
  function chmod() {
    const comuns = [7, 6, 5, 4, 0, 7, 5, 4];
    const oct = [pick([7, 6, 7, 5]), pick(comuns), pick(comuns)];
    const s = o => o.map(simb).join('');
    const variar = () => { const c = oct.slice(); const i = rnd(0, 2); let d; do { d = rnd(0, 7); } while (d === c[i]); c[i] = d; return c; };
    const vs = Array.from({ length: 12 }, variar);
    const exp = `r = 4, w = 2, x = 1; some por grupo (dono, grupo, outros). ${oct.join('')} → ` +
      oct.map(d => `${d} = ${simb(d)}`).join(', ') + ` → ${s(oct)}.`;
    if (rnd(0, 1) === 0) {
      return montar('so', `Após "chmod ${oct.join('')} arquivo", qual é a permissão em notação simbólica?`, s(oct), vs.map(s), exp, () => s(variar()));
    }
    return montar('so', `Qual valor octal corresponde à permissão ${s(oct)}?`, oct.join(''), vs.map(v => v.join('')), exp, () => variar().join(''));
  }

  window.GERADORES = {
    subrede: { nome: 'Sub-redes IPv4 (infinito)', fn: subrede },
    bases:   { nome: 'Conversão de bases (infinito)', fn: bases },
    chmod:   { nome: 'Permissões Linux / chmod (infinito)', fn: chmod }
  };
})();
