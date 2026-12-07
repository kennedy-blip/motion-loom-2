export function cubicBezier(x1, y1, x2, y2, t) {
  const sample = (a, b, u) => 3 * (1-u) ** 2 * u * a + 3 * (1-u) * u ** 2 * b + u ** 3
  const derivative = (a, b, u) => 3*(1-u)**2*a + 6*(1-u)*u*(b-a) + 3*u**2*(1-b)
  let u = Math.max(0, Math.min(1, t))
  for (let i=0; i<6; i++) { const dx = sample(x1,x2,u)-t, slope = derivative(x1,x2,u); if (Math.abs(dx)<1e-8) break; if (Math.abs(slope)<1e-6) break; const next=u-dx/slope; if(next<0||next>1) break; u=next }
  let lo=0, hi=1
  for(let i=0;i<28;i++){ const x=sample(x1,x2,u); if(Math.abs(x-t)<1e-7) break; if(x<t) lo=u; else hi=u; u=(lo+hi)/2 }
  return sample(y1,y2,u)
}
export function springAt(t,{stiffness=180,damping=12,mass=1,velocity=0}={},from=0,to=1) {
  const w0=Math.sqrt(stiffness/mass), z=damping/(2*Math.sqrt(stiffness*mass)), y0=from-to
  let y, v
  if(z<1-1e-7){ const wd=w0*Math.sqrt(1-z*z), a=y0, b=(velocity+z*w0*y0)/wd; y=Math.exp(-z*w0*t)*(a*Math.cos(wd*t)+b*Math.sin(wd*t)); v=Math.exp(-z*w0*t)*((-z*w0)*(a*Math.cos(wd*t)+b*Math.sin(wd*t))+wd*(-a*Math.sin(wd*t)+b*Math.cos(wd*t))) }
  else if(z<=1+1e-7){ const b=velocity+w0*y0; y=Math.exp(-w0*t)*(y0+b*t); v=Math.exp(-w0*t)*(b-w0*(y0+b*t)) }
  else { const q=Math.sqrt(z*z-1), r1=-w0*(z-q), r2=-w0*(z+q), c1=(velocity-r2*y0)/(r1-r2), c2=y0-c1; y=c1*Math.exp(r1*t)+c2*Math.exp(r2*t); v=c1*r1*Math.exp(r1*t)+c2*r2*Math.exp(r2*t) }
  return {value:to+y,velocity:v}
}
export function rdp(points,epsilon=0.002) {
  if(points.length<3) return points.slice()
  const first=points[0], last=points.at(-1), dx=last.x-first.x, dy=last.y-first.y, denom=dx*dx+dy*dy
  let max=epsilon, index=-1
  for(let i=1;i<points.length-1;i++){ const p=points[i], u=denom?Math.max(0,Math.min(1,((p.x-first.x)*dx+(p.y-first.y)*dy)/denom)):0, d=Math.hypot(p.x-first.x-u*dx,p.y-first.y-u*dy); if(d>max){max=d;index=i} }
  if(index<0) return [first,last]
  return [...rdp(points.slice(0,index+1),epsilon).slice(0,-1),...rdp(points.slice(index),epsilon)]
}
export function cssLinear(points) { return `linear(${rdp(points).map(p=>`${p.y.toFixed(4)} ${(p.x*100).toFixed(1)}%`).join(', ')})` }