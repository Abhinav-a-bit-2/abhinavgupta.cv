// Sweep a circular cross-section along a trefoil, then draw far faces first.
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const {sin, cos, PI, hypot} = Math;
const rings = 192, sides = 32;
const mesh = Array.from({length:rings}, (_, i) => {
  const t = 2*PI*i/rings;
  const dx = cos(t)+4*cos(2*t), dy = -sin(t)+4*sin(2*t), dz = -3*cos(3*t);
  const r = hypot(dx,dy), length = hypot(r,dz);
  return Array.from({length:sides}, (_, j) => {
    const a = 2*PI*j/sides;
    const u = .68*cos(a), v = .68*sin(a);
    return [
      sin(t)+2*sin(2*t) - (u*dy + v*dx*dz/length)/r,
      cos(t)-2*cos(2*t) + (u*dx - v*dy*dz/length)/r,
      -sin(3*t) + v*r/length
    ];
  });
});

function draw(angle) {
  const points = mesh.map(ring => ring.map(([x,y,z]) => {
    const a = x*cos(angle)+z*sin(angle);
    const b = z*cos(angle)-x*sin(angle);
    return [490+106*(.96*a-.28*y), 398+106*(.28*a+.96*y), b];
  }));
  const faces = [];
  points.forEach((ring,i) => {
    const next = points[(i+1)%rings];
    ring.forEach((p,j) => {
      const k = (j+1)%sides;
      const q = next[j], s = ring[k];
      const normal = (q[0]-p[0])*(s[1]-p[1])-(q[1]-p[1])*(s[0]-p[0]);
      if (normal<0) faces.push([p,q,next[k],s,(q[2]+s[2])/2]);
    });
  });
  ctx.clearRect(0,0,960,800);
  ctx.lineWidth = 1.55;
  ctx.strokeStyle = '#2148d6';
  ctx.lineJoin = 'round';
  faces.sort((a,b)=>a[4]-b[4]);
  for (const [p,q,r,s,z] of faces) {
    ctx.fillStyle = 'hsl(226 95% '+(93+z*3.5)+'%)';
    ctx.beginPath();
    ctx.moveTo(...p);
    ctx.lineTo(...q);
    ctx.lineTo(...r);
    ctx.lineTo(...s);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}
let angle = -.25;
draw(angle);
const rotate = document.querySelector('figure button');
rotate.hidden = false;
rotate.onclick = () => {
  const start = performance.now();
  rotate.disabled = true;
  const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 850;
  function frame(now) {
    const progress = duration ? Math.min(1, Math.max(0,(now-start)/duration)) : 1;
    draw(angle + PI/4*(1-cos(PI*progress)));
    if (progress < 1) requestAnimationFrame(frame);
    else {
      angle += PI/2;
      rotate.disabled = false;
    }
  }
  requestAnimationFrame(frame);
};
