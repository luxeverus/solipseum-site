// Shared geometry and instancing keep repeated architectural profiles inexpensive.
export function buildOrnaments(T,model,p,materials){
 if(!p.showSurfaces||!p.showOrnaments)return;
 const H=p.floorHeight,L=p.bayLength,a=p.galleryWidth/2,r=p.columnThickness*p.ornamentScale;
 const m=p.opaqueArchitecture?new T.MeshStandardMaterial({color:0xcbd5df,roughness:.55}):new T.MeshBasicMaterial({color:0xb5cce0,transparent:true,opacity:p.ornamentOpacity,depthWrite:false});materials.push(m);
 const profile=[[0,.72],[.08,.72],[.12,.58],[.22,.58],[.27,.46],[.72,.46],[.78,.58],[.88,.58],[.92,.72],[1,.72]].map(([y,x])=>new T.Vector2(x*r,y*r*1.5));
 const g=new T.LatheGeometry(profile,24),positions=[];
 for(let i=-p.decorStart;i<=p.sections+p.decorEnd;i++)for(const s of [-1,1])for(let j=0;j<2;j++){positions.push([s*a,j*H,-i*L],[s*a,(j+1)*H-r*1.5,-i*L]);}
 const o=new T.InstancedMesh(g,m,positions.length),matrix=new T.Matrix4();positions.forEach((v,i)=>{matrix.makeTranslation(...v);o.setMatrixAt(i,matrix)});o.instanceMatrix.needsUpdate=true;model.add(o);
 const depth=(p.sections+p.decorStart+p.decorEnd)*L,mid=(p.decorStart-p.sections-p.decorEnd)*L/2;
 for(const s of [-1,1])for(let j=1;j<=2;j++)for(const dy of [-.35,.35]){const beam=new T.Mesh(new T.BoxGeometry(r*1.45,r*.16,depth),m);beam.position.set(s*a,j*H+dy*p.slabThickness,mid);model.add(beam);}
 if(p.showRelief){
 const rm=p.opaqueArchitecture?new T.MeshStandardMaterial({color:0xdce4eb,roughness:.55}):new T.MeshBasicMaterial({color:0xc0d4e4,transparent:true,opacity:p.reliefOpacity,depthWrite:false});materials.push(rm);
 const radius=Math.min(L*.13,H*.08)*p.reliefScale;
 const offsets=[];for(let i=-p.decorStart;i<p.sections+p.decorEnd;i++)for(const s of [-1,1])for(let j=0;j<2;j++)offsets.push([s*a,j*H+H*.96,-(i+.5)*L]);
 const pts=[];for(let k=0;k<=96;k++){const t=k*Math.PI*2/96,rr=radius*(.78+.22*Math.cos(8*t));pts.push(new T.Vector3(0,rr*Math.sin(t),rr*Math.cos(t)))}
 const geo=new T.TubeGeometry(new T.CatmullRomCurve3(pts,true),96,Math.max(.012,radius*.045),5,true);
 const inst=new T.InstancedMesh(geo,rm,offsets.length);offsets.forEach((v,i)=>{matrix.makeTranslation(...v);inst.setMatrixAt(i,matrix)});inst.instanceMatrix.needsUpdate=true;model.add(inst);
 }
 if(!p.showArchTrim)return;
 // Two concentric mouldings, shared across the entire gallery.
 function repeatArc(points,offsets,radius){
 const curve=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)));
 const g=new T.TubeGeometry(curve,40,radius,6,false);
 const mesh=new T.InstancedMesh(g,m,offsets.length);
 offsets.forEach((v,i)=>{matrix.makeTranslation(...v);mesh.setMatrixAt(i,matrix)});mesh.instanceMatrix.needsUpdate=true;model.add(mesh);
 }
 const roofOffsets=[],sideOffsets=[];
 for(let i=-p.decorStart;i<=p.sections+p.decorEnd;i++)roofOffsets.push([0,2*H,-i*L]);
 for(let i=-p.decorStart;i<p.sections+p.decorEnd;i++)for(const s of [-1,1])for(let j=0;j<2;j++)sideOffsets.push([s*a,j*H+H*.72,-(i+.5)*L]);
 for(const d of [-1,1]){
 const roof=[],side=[];
 const delta=d*r*.42*p.archTrimScale;
 for(let k=0;k<=32;k++){const t=Math.PI*k/32;roof.push([(a+delta)*Math.cos(t),(p.vaultRise+delta)*Math.sin(t),0]);side.push([0,(H*.25+delta)*Math.sin(t),Math.max(.1,L*.42+delta)*Math.cos(t)]);}
 repeatArc(roof,roofOffsets,r*.095*p.archTrimScale);
 repeatArc(side,sideOffsets,r*.095*p.archTrimScale);
 }
}
