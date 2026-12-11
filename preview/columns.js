// Closed continuous radial mesh: square plinth, mouldings, notched square shaft, capital and abacus.
export function columnGeometry(T,h,d,p){
 const b=Math.min(.45,p.columnBaseFraction*(p.floorHeight-p.slabThickness)/h),c=p.columnCapitalFraction,r=d/2;
 // [height fraction, radius multiplier, square blend, flute strength, leaf relief]
 // Base rings are radial unions with the unchanged shaft, not morphs of it.
 const rows=[[0,1.72,3,0,0],[b*.025,1.75,3,0,0],[b*.2,1.77,3,0,0],[b*.42,1.75,3,0,0],[b*.45,1.72,3,0,0],[b*.45,1.48,2,0,0],[b*.48,1.48,2,0,0],[b*.72,1.48,2,0,0],[b*.79,1.46,2,0,0],[b*.82,1.41,2,0,0],[b*.82,1.12,2,0,0],[b*.86,1.13,2,0,0],[b*.90,1.21,2,0,0],[b*.93,1.32,2,0,0],[b*.96,1.35,2,0,0],[b*.985,1.32,2,0,0],[b,1.28,2,0,0],[b,1,0,0,0],[1-c,1,0,0,0],[1-c+c*.08,1.04,0,0,0],[1-c+c*.16,1.04,0,0,0],[1-c+c*.22,.94,0,0,0],[1-c+c*.35,1.04,0,0,.5],[1-c+c*.52,1.22,0,0,1],[1-c+c*.66,1.45,0,0,.7],[1-c+c*.72,1.48,0,0,0],[1-c+c*.78,1.55,1,0,0],[1-c+c*.85,1.55,1,0,0],[1-c+c*.85,1.7,1,0,0],[1,1.7,1,0,0]];
 const n=256,vertices=[],indices=[];const cut=p.columnCornerCut*2,bead=p.columnBeadRadius*2;
 // Ray intersection with the union of two rectangles and eight circular beads.
 function section(co,si){
 const x=Math.abs(co),z=Math.abs(si),q=1-cut;
 let t=Math.max(Math.min(1/Math.max(x,1e-9),q/Math.max(z,1e-9)),Math.min(q/Math.max(x,1e-9),1/Math.max(z,1e-9)));
 for(const [cx,cz] of [[1,q],[q,1]]){const dot=x*cx+z*cz,disc=bead*bead-cx*cx-cz*cz+dot*dot;if(disc>=0)t=Math.max(t,dot+Math.sqrt(disc))}
 return t;
 }
 function roundedSquare(co,si,k,corner=cut){
 const x=Math.abs(co),z=Math.abs(si),rad=Math.min(k*.95,corner),q=k-rad;
 const dot=q*(x+z),disc=rad*rad-2*q*q+dot*dot;
 const tx=k/Math.max(x,1e-9),tz=k/Math.max(z,1e-9);
 if(tx*z<=q)return tx;if(tz*x<=q)return tz;
 return dot+Math.sqrt(Math.max(0,disc));
 }
 for(const [y,k,s,f,l] of rows)for(let i=0;i<n;i++){const t=i*2*Math.PI/n,co=Math.cos(t),si=Math.sin(t),sq=1/Math.max(Math.abs(co),Math.abs(si)),leaf=Math.pow(Math.max(0,Math.cos(t*8+y*8)),4);const shaft=section(co,si);const rr=r*(s===3?Math.max(shaft,roundedSquare(co,si,k,.025)):s===2?Math.max(shaft,roundedSquare(co,si,k)):k*(s===1?sq:shaft))*(1+l*p.columnLeafRelief*leaf);vertices.push(rr*co,h*y,rr*si)}
 for(let j=0;j<rows.length-1;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n;indices.push(a,a+n,b,b,a+n,b+n)}
 const bottom=vertices.length/3;vertices.push(0,0,0,0,h,0);const top=(rows.length-1)*n;for(let i=0;i<n;i++){const j=(i+1)%n;indices.push(bottom,i,j,bottom+1,top+j,top+i)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(indices);g.computeVertexNormals();
 // Split smoothing groups at architectural ledges and sharp section corners.
 const pos=g.attributes.position,idx=g.index.array,faces=[],adj=Array.from({length:pos.count},()=>[]);
 for(let i=0;i<idx.length;i+=3){const ids=[idx[i],idx[i+1],idx[i+2]],a=new T.Vector3().fromBufferAttribute(pos,ids[0]),b=new T.Vector3().fromBufferAttribute(pos,ids[1]),c=new T.Vector3().fromBufferAttribute(pos,ids[2]);const normal=b.sub(a).cross(c.sub(a)).normalize();const f={ids,normal};faces.push(f);for(const id of ids)adj[id].push(f)}
 const out=[],norm=[],threshold=Math.cos(Math.PI/6);
 for(const f of faces)for(const id of f.ids){out.push(pos.getX(id),pos.getY(id),pos.getZ(id));const v=new T.Vector3();for(const other of adj[id])if(f.normal.dot(other.normal)>=threshold)v.add(other.normal);v.normalize();norm.push(v.x,v.y,v.z)}
 const result=new T.BufferGeometry();result.setAttribute('position',new T.Float32BufferAttribute(out,3));result.setAttribute('normal',new T.Float32BufferAttribute(norm,3));g.dispose();return result;
}
