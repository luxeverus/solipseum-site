// Procedural placeholders, deliberately independent of architectural geometry.
export function buildInterior(T,model,p,materials){
 if(!p.showRooms||!p.showSurfaces||!p.showInterior)return;
 const a=p.galleryWidth/2,H=p.floorHeight,L=p.bayLength;
 const mat=(color)=>{const m=new T.MeshStandardMaterial({color,roughness:.75,metalness:.12});materials.push(m);return m};
 const red=mat(0x9d3434),white=mat(0xc8c4b9);const wood=mat(0x392b25),metal=mat(0x77776d),black=mat(0x17191e),ivory=mat(0xb8b3a0),leaf=mat(0x314936),pot=mat(0x59483c);
 function room(s,j,i){const g=new T.Group();g.position.set(s*(a+p.roomDepth*.55),j*H,-(i+.5)*L);g.rotation.y=-s*Math.PI/2;g.scale.setScalar(Math.min(p.interiorScale,L/4,p.roomDepth/6,H/5));model.add(g);return g}
 function box(g,w,h,d,m,x,y,z){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);g.add(o);return o}
 function cyl(g,r1,r2,h,m,x,y,z){const o=new T.Mesh(new T.CylinderGeometry(r1,r2,h,12),m);o.position.set(x,y,z);g.add(o);return o}
 function organ(g){box(g,2.8,.9,.75,wood,0,.45,-.45);box(g,2.8,2.7,.18,wood,0,2.1,-.8);for(let i=0;i<13;i++){const h=1.3+1.6*(1-Math.abs(i-6)/6);cyl(g,.075,.075,h,metal,(i-6)*.19,1+h/2,-.62)}box(g,1.5,.12,.48,ivory,0,.95,.05);for(let i=0;i<20;i++)box(g,.025,.035,.23,black,(i-9.5)*.07,1.03,-.04);box(g,1,.12,.38,wood,0,.52,.85);for(const x of [-.4,.4])box(g,.08,.5,.3,wood,x,.25,.85)}
 function piano(g){box(g,1.7,.28,1.9,black,0,.85,-.25);box(g,1.55,.08,.42,ivory,0,.79,.83);for(const [x,z] of [[-.65,.65],[.65,.65],[0,-.9]])box(g,.09,.7,.09,wood,x,.35,z);const lid=box(g,1.7,.06,1.8,black,0,1.3,-.25);lid.rotation.z=.32;box(g,.12,.7,.12,wood,.6,1.15,-.2).rotation.z=-.2}
 function construction(g){for(const x of [-1.3,1.3]){box(g,.32,.08,.32,metal,x,.04,1.1);box(g,.07,1.1,.07,metal,x,.55,1.1)}for(let i=0;i<20;i++){const o=box(g,.135,.12,.025,i%2?red:white,(i-9.5)*.13,.88,1.1);o.rotation.z=-.2}for(let i=0;i<4;i++)box(g,.12,.12,1.4,wood,-1+i*.25,.08,-.9)}
 function stand(g,x,z){cyl(g,.18,.22,.05,metal,x,.025,z);cyl(g,.025,.025,1.1,metal,x,.6,z);box(g,.48,.32,.035,black,x,1.22,z).rotation.x=-.4;box(g,.37,.25,.02,ivory,x,1.24,z+.04).rotation.x=-.4}
 function shelves(g){for(const x of [-1.15,1.15])box(g,.12,2.8,.45,wood,x,1.4,-.6);for(let j=0;j<5;j++){box(g,2.4,.08,.48,wood,0,.15+j*.55,-.6);for(let i=0;i<12;i++){const h=.22+((i*7+j*3)%5)*.045;box(g,.14,h,.3,i%3===0?metal:i%3===1?wood:black,(i-5.5)*.18,.19+j*.55+h/2,-.6)}}}
 function kiosk(g){box(g,.55,.12,.55,metal,0,.06,0);box(g,.12,1.1,.12,metal,0,.6,0);box(g,.75,.48,.12,black,0,1.3,0);const m=new T.MeshBasicMaterial({color:0x668eaa});materials.push(m);box(g,.65,.38,.015,m,0,1.3,.068)}
 function plant(g,x,z){cyl(g,.23,.17,.35,pot,x,.175,z);for(let i=0;i<7;i++){const t=i*2.4;const o=new T.Mesh(new T.SphereGeometry(.19,8,6),leaf);o.scale.set(.55,1.5,.55);o.position.set(x+Math.cos(t)*.19,.45+i*.065,z+Math.sin(t)*.19);g.add(o)}}
 for(const s of [-1,1])for(let j=0;j<2;j++)for(let i=0;i<p.sections;i++){const g=room(s,j,i);if(i===0&&j===1){if(s<0){organ(g);stand(g,-1.15,.95);stand(g,1.15,.95)}else{piano(g);construction(g)}}else if(i===0&&j===0){if(s<0)shelves(g);else kiosk(g)}else if(i%2===0)shelves(g);else kiosk(g);plant(g,1.35,.6)}
}
