// How often a difference at least this large between two lists of runs comes from shuffling the version labels within each
// form: 10,000 shuffles from a fixed seed. of(run) is the figure compared; a form counts when both lists have it.
const sum = l => l.reduce((n, v) => n + v, 0), mean = l => sum(l) / l.length;
export const chance = (x, y, of = r => r.right) => {
  let s = 1; const random = () => ((s = (s * 48271) % 2147483647) / 2147483647), forms = [...new Set([...x, ...y].map(r => r.form))].map(f => [x.filter(r => r.form === f).map(of), y.filter(r => r.form === f).map(of)]).filter(([p, q]) => p.length && q.length);
  const gap = l => Math.abs(sum(l.map(([p, q]) => mean(q) - mean(p)))), seen = gap(forms); let hit = 0;
  for (let i = 0; i < 10000; i++) if (gap(forms.map(([p, q]) => { const l = [...p, ...q]; for (let j = l.length - 1; j > 0; j--) { const k = Math.floor(random() * (j + 1)); [l[j], l[k]] = [l[k], l[j]]; } return [l.slice(0, p.length), l.slice(p.length)]; })) >= seen - 1e-9) hit++;
  return hit / 10000;
};
