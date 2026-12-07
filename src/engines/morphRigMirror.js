export function alignClosedContours(a,b) {
  if(!a.length||!b.length) return {a:a.slice(),b:b.slice(),shift:0}
  const n=Math.max(a.length,b.length), resample=(pts,count)=>Array.from({length:count},(_,i)=>{const p=i*(pts.length-1)/Math.max(1,count-1),j=Math.floor(p),u=p-j,x=pts[j],y=pts[Math.min(j+1,pts.length-1)];return {x:x.x+(y.x-x.x)*u,y:x.y+(y.y-x.y)*u}})
  const A=resample(a,n), B=resample(b,n); let best=Infinity, shift=0
  for(let s=0;s<n;s++){let cost=0;for(let i=0;i<n;i++){const p=A[i],q=B[(i+s)%n];cost+=(p.x-q.x)**2+(p.y-q.y)**2}if(cost<best){best=cost;shift=s}}
  return {a:A,b:B.map((_,i)=>B[(i+shift)%n]),shift}
}
export function solveTwoBoneIK(root,target,l1,l2,pole=1) {
  const dx=target.x-root.x,dy=target.y-root.y,d=Math.hypot(dx,dy)||1, reach=Math.min(d,.999*(l1+l2)), ux=dx/d,uy=dy/d
  const along=(l1*l1-l2*l2+reach*reach)/(2*reach), height=Math.sqrt(Math.max(0,l1*l1-along*along))*Math.sign(pole||1)
  const elbow={x:root.x+ux*along-uy*height,y:root.y+uy*along+ux*height}
  return {elbow,effector:{x:root.x+ux*reach,y:root.y+uy*reach}}
}
export function simplifyStroke(points,tolerance=2){return points.length<3?points.slice():points.filter((p,i)=>i===0||i===points.length-1||Math.hypot(p.x-points[i-1].x,p.y-points[i-1].y)>tolerance)}
