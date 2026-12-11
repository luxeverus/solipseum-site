// Closed continuous radial mesh: square plinth, mouldings, fluted shaft, capital and abacus.
export function columnGeometry(T,h,d,p){
 const b=p.columnBaseFraction,c=p.columnCapitalFraction,r=d/2;
 // [height fraction, radius multiplier, square blend, flute strength, leaf relief]
 const rows=[[0,1.5,1,0,0],[b*.16,1.5,1,0,0],[b*.16,1.32,1,0,0],[b*.32,1.32,1,0,0],[b*.32,1.3,0,0,0],[b*.43,1.42,0,0,0],[b*.55,1.3,0,0,0],[b*.68,1.08,0,0,0],[b*.8,1.18,0,0,0],[b,1,0,0,0],[b+.012,1,0,1,0],[(b+1-c)/2,.96,0,1,0],[1-c-.012,.88,0,1,0],[1-c,.88,0,0,0],[1-c+c*.08,1.04,0,0,0],[1-c+c*.16,1.04,0,0,0],[1-c+c*.22,.94,0,0,0],[1-c+c*.35,1.04,0,0,.5],[1-c+c*.52,1.22,0,0,1],[1-c+c*.66,1.45,0,0,.7],[1-c+c*.72,1.48,0,0,0],[1-c+c*.78,1.55,1,0,0],[1-c+c*.85,1.55,1,0,0],[1-c+c*.85,1.7,1,0,0],[1,1.7,1,0,0]];
 const n=p.columnFlutes*8,vertices=[],indices=[];
 for(const [y,k,s,f,l] of rows)for(let i=0;i<n;i++){const t=i*2*Math.PI/n,co=Math.cos(t),si=Math.sin(t),sq=1/Math.max(Math.abs(co),Math.abs(si)),groove=(1-Math.cos(t*p.columnFlutes))/2,leaf=Math.pow(Math.max(0,Math.cos(t*8+y*8)),4);const rr=r*k*(1+s*(sq-1))*(1-f*p.columnFluteDepth*groove+l*p.columnLeafRelief*leaf);vertices.push(rr*co,h*y,rr*si)}
 for(let j=0;j<rows.length-1;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n;indices.push(a,a+n,b,b,a+n,b+n)}
 const bottom=vertices.length/3;vertices.push(0,0,0,0,h,0);const top=(rows.length-1)*n;for(let i=0;i<n;i++){const j=(i+1)%n;indices.push(bottom,i,j,bottom+1,top+j,top+i)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(indices);g.computeVertexNormals();return g;
}
