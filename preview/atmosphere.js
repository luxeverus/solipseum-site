// Deterministic, lightweight environment; no external assets.
export function createAtmosphere(T,scene){
 const group=new T.Group();scene.add(group);
 let seed=1847;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const positions=[],colors=[];
 for(let i=0;i<2400;i++){const y=rand()*2-1,a=rand()*Math.PI*2,r=420, s=Math.sqrt(1-y*y);positions.push(r*s*Math.cos(a),r*y,r*s*Math.sin(a));const b=.25+rand()*.75;colors.push(b*.8,b*.88,b);}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 const m=new T.PointsMaterial({size:.65,vertexColors:true,transparent:true,opacity:.4,depthWrite:false,fog:false,sizeAttenuation:true});group.add(new T.Points(g,m));
 const fog=new T.FogExp2(0x060910,0);
 return {update(p){group.visible=p.showStars;m.opacity=p.starOpacity;m.size=p.starSize;fog.density=p.hazeDensity;scene.fog=p.showHaze?fog:null;}};
}
