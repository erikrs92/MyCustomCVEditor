// Convierte las líneas de texto de un PDF de LinkedIn (columna lateral y principal) en datos del CV.
(function (root) {
  const H = {
    contact: /^(contact|contacto)$/i,
    skills: /^(top skills|aptitudes principales|principales aptitudes)$/i,
    langs: /^(languages|idiomas)$/i,
    other: /^(certifications|certificaciones|honors-awards|honors & awards|publications|publicaciones|patents|patentes|licenses & certifications|licencias y certificaciones|courses|cursos|projects|proyectos|volunteer experience|voluntariado)$/i,
    summary: /^(summary|resumen|extracto|acerca de|about|info)$/i,
    exp: /^(experience|experiencia)$/i,
    edu: /^(education|educación|educacion|formación|formacion)$/i,
  };
  const DATE = /(\d{4}).{0,6}[-–—].{0,40}?(present|actualidad|presente|actualmente|\d{4})/i;
  const FOOTER = /^(page \d+ of \d+|página \d+ de \d+)$/i;

  function sectionize(lines, keys) {
    const out = { _head: [] };
    let cur = '_head';
    for (const l of lines) {
      const k = keys.find(k => H[k].test(l.trim()));
      if (k) { cur = k; out[cur] = out[cur] || []; continue; }
      out[cur].push(l);
    }
    return out;
  }
  const clean = ls => ls.map(l => l.trim()).filter(l => l && !FOOTER.test(l));

  // Une las líneas cortadas por el ancho de la página; conserva viñetas y finales de oración.
  function reflow(lines) {
    const out = [];
    for (const l of lines) {
      const prev = out[out.length - 1];
      const bullet = /^[-•·*▪●]\s/.test(l);
      if (prev === undefined || bullet || /[.:;!?)]$/.test(prev) && /^[A-ZÁÉÍÓÚÑ¿¡0-9]/.test(l)) out.push(l);
      else out[out.length - 1] = prev + ' ' + l;
    }
    return out.join('\n');
  }

  function parseEntries(lines) {
    const idx = [];
    lines.forEach((l, i) => { if (DATE.test(l) && i >= 1) idx.push(i); });
    return idx.map((di, n) => {
      const role = lines[di - 1];
      let orgIdx = di - 2;
      // línea de duración total ("3 años 2 meses") entre empresa y cargo
      if (orgIdx >= 1 && /^\d+\s*(years?|años?|months?|meses?|yr|mo)/i.test(lines[orgIdx])) orgIdx--;
      const org = orgIdx >= 0 ? lines[orgIdx] : '';
      const end = n + 1 < idx.length ? idx[n + 1] - 2 : lines.length;
      let desc = lines.slice(di + 1, Math.max(end, di + 1));
      if (desc.length > 1 && desc[0].length <= 40 && !/[.:;]$/.test(desc[0]) && !/^[-•·*]/.test(desc[0]) && desc[0].split(' ').length <= 4) desc = desc.slice(1);
      return { role, org, dates: lines[di].replace(/\s*\(.*\)\s*$/, ''), desc: reflow(desc) };
    });
  }

  function parseEdu(lines) {
    const res = [];
    lines.forEach((l, i) => {
      const m = l.match(/^(.*?)\s*[·•]?\s*\((.*\d{4}.*)\)\s*$/);
      if (m && i >= 1) res.push({ org: lines[i - 1], role: m[1].replace(/\s*[·•]\s*$/, ''), dates: m[2], desc: '' });
    });
    return res;
  }

  function mergeParens(lines) {
    const out = [];
    for (let i = 0; i < lines.length; i++) {
      let l = lines[i];
      while ((l.match(/\(/g) || []).length > (l.match(/\)/g) || []).length && i + 1 < lines.length) l += ' ' + lines[++i];
      out.push(l);
    }
    return out;
  }

  function parse(sideLines, mainLines) {
    const side = sectionize(clean(sideLines), ['contact', 'skills', 'langs', 'other']);
    const main = sectionize(clean(mainLines), ['summary', 'exp', 'edu', 'other']);
    const d = {};
    const head = main._head;
    d.name = head[0] || '';
    d.city = head.length > 2 ? head[head.length - 1] : '';
    d.title = head.slice(1, head.length > 2 ? -1 : undefined).join(' ');
    const contact = (side.contact || []).concat(side._head);
    d.email = (contact.join(' ').match(/[\w.+-]+@[\w-]+\.[\w.-]+/) || [''])[0];
    d.phone = (contact.map(l => l.match(/\+?\d[\d\s().-]{6,}\d/)).find(Boolean) || [''])[0].trim();
    const web = contact.find(l => /linkedin\.com|www\./i.test(l)) || '';
    d.web = web.replace(/\s*\(.*\)\s*$/, '').trim();
    d.summary = reflow(main.summary || []);
    d.exp = parseEntries(main.exp || []);
    d.edu = parseEdu(main.edu || []);
    d.skills = (side.skills || []).join(', ');
    d.langs = mergeParens(side.langs || []).join(', ');
    return d;
  }
  root.parseLinkedIn = parse;
  if (typeof module !== 'undefined') module.exports = parse;
})(typeof window !== 'undefined' ? window : globalThis);
