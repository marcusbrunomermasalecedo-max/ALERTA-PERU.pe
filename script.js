const $=id=>document.getElementById(id);
const guarda={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};

// [nombre, latitud, longitud, altitud]
const D=[["Santo Tomás",-14.446,-72.081,3660],["Ccapacmarca",-14.004,-71.999,3565],["Chamaca",-14.299,-71.851,3754],["Colquemarca",-14.281,-72.040,3575],["Livitaca",-14.308,-71.688,3741],["Llusco",-14.335,-72.111,3525],["Quiñota",-14.308,-72.135,3590],["Velille",-14.528,-71.896,3730]];
const CERROS=[["Cerro Chincho",-14.548,-72.186,5],["Cerro Huiscatongo",-14.560,-72.188,4.2],["Nevado Crespo",-14.446,-72.277,6.5]];
const km=(lat,lon)=>({x:(lon+71.96)*107.7,z:-(lat+14.28)*111});
const st=km(D[0][1],D[0][2]);
const junto=(i,dx,dz)=>{const p=km(D[i][1],D[i][2]);return{x:p.x+dx,z:p.z+dz}};
const HIST=[
 {t:"Puente Ccoyo, Ccoyo y Ccasilla",d:"Santo Tomás",f:"13 oct 2026",n:"Hubo una víctima mortal.",p:{x:st.x-3.2,z:st.z+3.2}},
 {t:"Huayllapata",d:"Santo Tomás",f:"13 oct 2026",n:"Daño en cobertura natural.",p:junto(0,4,2.5)},
 {t:"Qquenco",d:"Santo Tomás",f:"7 oct 2026",n:"Daño en cobertura natural.",p:junto(0,3,-4)},
 {t:"Mellototora",d:"Santo Tomás",f:"1 oct 2026",n:"Reportado como extinguido el 2 oct.",p:junto(0,-4,-3)},
 {t:"Huaccoto",d:"Colquemarca",f:"23 oct 2026",n:"Daño en cobertura natural.",p:junto(3,3,2)},
 {t:"Sihuincha",d:"Chamaca",f:"12 oct 2026",n:"Daño en cobertura natural.",p:junto(2,-2.5,2.5)},
 {t:"Ampu",d:"Colquemarca",f:"1 oct 2026",n:"Daño en cobertura natural.",p:junto(3,-2.5,-3)}];
let mios=guarda.get("ach_reportes")||[];
let perfil=guarda.get("ach_perfil");

D.forEach(d=>{$("rDist").add(new Option(d[0]));const r=$("tDist").insertRow();r.insertCell().textContent=d[0];r.insertCell().textContent=d[3]});

/* ---------- fichas de lugares ---------- */
const INFO={
 "Santo Tomás":["Capital de la provincia. Superficie del distrito: 1924 km².","Lluvias en verano y heladas en invierno. Las zonas bajas son más abrigadas.","En las comunidades altas se siembra papa, quinua y cañihua.","Lugares de interés: templo colonial, aguas termales de Chuqkcho y zona arqueológica de Wamanmarca."],
 "Ccapacmarca":["En el extremo norte de la provincia. Superficie: 272 km².","Terrazas, laderas y quebradas; destaca el cerro Pfuyani.","Produce maíz en sus valles y papa nativa en las partes altas."],
 "Chamaca":["Superficie: 674 km².","Es la capital distrital de mayor altitud de la tabla.","El río Velille pasa por su territorio."],
 "Colquemarca":["En el centro de la provincia. Superficie: 449 km².","Laderas empinadas y montañas como Choqechampi y Pfuyani.","Quebradas fértiles y zonas altas ganaderas."],
 "Livitaca":["Superficie: 758 km².","Pastos naturales para la ganadería y matorrales en las zonas bajas.","Fauna: vicuñas, zorros, vizcachas y truchas."],
 "Llusco":["Superficie: 315 km².","Va desde valles cálidos del río Santo Tomás hasta punas muy frías.","Época de lluvias de diciembre a abril."],
 "Quiñota":["El distrito más pequeño: 221 km².","Clima templado en las partes bajas y muy frío en la cordillera.","Crianza de camélidos en las comunidades altas."],
 "Velille":["Superficie: 757 km².","Lo recorre el río Velille, con áreas llanas ganaderas.","Destacan las formaciones rocosas de Alccavictoria."],
 "Cerro Chincho":["Montaña a unos 16 km al suroeste de Santo Tomás."],
 "Cerro Huiscatongo":["Montaña a unos 17 km al suroeste de Santo Tomás."],
 "Nevado Crespo":["Montaña a unos 21 km al oeste de Santo Tomás."]};
const LUGARES=D.map(d=>({n:d[0],lat:d[1],lon:d[2],alt:d[3],tipo:"Distrito"})).concat(CERROS.map(c=>({n:c[0],lat:c[1],lon:c[2],tipo:"Cerro"})));
let fotos=guarda.get("ach_fotos")||{},actual=null;

function abrirLugar(n){
 const l=LUGARES.find(x=>x.n===n);if(!l)return;actual=l;
 $("ficha").hidden=false;$("fTitulo").textContent=l.n;
 $("fTipo").textContent=l.tipo+(l.alt?" · "+l.alt+" msnm":"");
 const ul=$("fDatos");ul.textContent="";
 INFO[l.n].forEach(t=>{const li=document.createElement("li");li.textContent=t;ul.append(li)});
 $("fWeb").href="https://www.google.com/search?tbm=isch&q="+encodeURIComponent(l.n+" Chumbivilcas Cusco");
 $("fSat").href=`https://www.google.com/maps/@${l.lat},${l.lon},4000m/data=!3m1!1e3`;
 document.querySelectorAll("#lugares button").forEach(b=>b.classList.toggle("sel",b.textContent===n));
 pintarFotos();
 const v=$("fVistas");v.textContent="";
 if(M){M.irLugar(l);M.vistas(l).forEach((src,i)=>{const f=document.createElement("figure"),im=document.createElement("img"),c=document.createElement("figcaption");im.src=src;im.alt="Recreación 3D de "+l.n;c.textContent=["Vista cercana","Desde otro lado","Desde el aire"][i];f.append(im,c);v.append(f)})}
}
function pintarFotos(){
 const g=$("fFotos");g.textContent="";
 const lista=fotos[actual.n]||[];
 $("fVacio").hidden=lista.length>0;
 lista.forEach((src,i)=>{const f=document.createElement("figure"),im=document.createElement("img"),b=document.createElement("button");im.src=src;im.alt="Tu foto de "+actual.n;b.textContent="Quitar";b.onclick=()=>{lista.splice(i,1);guarda.set("ach_fotos",fotos);pintarFotos()};f.append(im,b);g.append(f)});
}
$("fSubir").onchange=e=>{
 const file=e.target.files[0],l=actual;e.target.value="";if(!file||!l)return;
 const url=URL.createObjectURL(file),im=new Image();
 $("fError").textContent="";
 im.onerror=()=>{$("fError").textContent="No se pudo leer esa imagen. Prueba con una foto JPG o PNG.";URL.revokeObjectURL(url)};
 im.onload=()=>{
  const k=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=im.width*k;c.height=im.height*k;
  c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(url);
  (fotos[l.n]=fotos[l.n]||[]).push(c.toDataURL("image/jpeg",.72));
  try{localStorage.setItem("ach_fotos",JSON.stringify(fotos))}catch(x){$("fError").textContent="La foto se ve ahora, pero no hay espacio para guardarla."}
  if(actual===l)pintarFotos();
 };
 im.src=url;
};
$("fCerrar").onclick=()=>{$("ficha").hidden=true;actual=null};
LUGARES.forEach(l=>{const b=document.createElement("button");b.textContent=l.n;b.onclick=()=>abrirLugar(l.n);$("lugares").append(b)});

/* ---------- mapa 3D ---------- */
let M=null;
function crearMapa(){
 if(M)return;
 const cont=$("mapa");
 let ren;
 try{ren=new THREE.WebGLRenderer({antialias:true})}catch(e){$("etiquetas").innerHTML='<p style="padding:16px">No se pudo cargar el mapa 3D en este equipo. Las fichas, alertas y números siguen disponibles.</p>';return}
 ren.setPixelRatio(Math.min(devicePixelRatio,1.75));cont.prepend(ren.domElement);
 ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
 const sc=new THREE.Scene();sc.fog=new THREE.Fog(0xbcd0e0,60,230);
 const cam=new THREE.PerspectiveCamera(45,1,.1,900);

 // azar y ruido repetibles
 let semilla=7;const azar=()=>(semilla=(semilla*16807)%2147483647)/2147483647;
 const hash=(x,z)=>{const s=Math.sin(x*127.1+z*311.7)*43758.5453;return s-Math.floor(s)};
 function ruido(x,z){const i=Math.floor(x),j=Math.floor(z),a=x-i,b=z-j,u=a*a*(3-2*a),w=b*b*(3-2*b);
  return (hash(i,j)*(1-u)+hash(i+1,j)*u)*(1-w)+(hash(i,j+1)*(1-u)+hash(i+1,j+1)*u)*w}
 const planos=D.map(d=>km(d[1],d[2]));
 const rio=new THREE.CatmullRomCurve3([[st.x-6,st.z+14],[st.x-2,st.z+5],[st.x-2.2,st.z-1],[planos[5].x+2,planos[5].z+1],[planos[6].x+2,planos[6].z-2],[planos[1].x-4,planos[1].z+9],[planos[1].x-5,-45]].map(p=>new THREE.Vector3(p[0],0,p[1])));
 const puntosRio=rio.getSpacedPoints(260);
 const distRio=(x,z)=>{let m=1e9;for(const p of puntosRio){const d=(x-p.x)**2+(z-p.z)**2;if(d<m)m=d}return Math.sqrt(m)};
 function alto(x,z){
  let f=0,a=1,fr=.075;
  for(let o=0;o<5;o++){const n=1-Math.abs(ruido(x*fr+o*17,z*fr+o*31)*2-1);f+=n*n*a;a*=.48;fr*=2.1}
  let h=f*3.6-1;
  for(const p of planos){const k=Math.exp(-((x-p.x)**2+(z-p.z)**2)/7);h=h*(1-k)+1.6*k}
  for(const c of CERROS){const p=km(c[1],c[2]);h+=c[3]*.8*Math.exp(-((x-p.x)**2+(z-p.z)**2)/5)*(.8+.4*ruido(x*1.3,z*1.3))}
  const d=distRio(x,z),k=Math.exp(-d*d/1.6);
  return h*(1-k)+.5*k;
 }

 // terreno con color según altura y pendiente
 const NX=260,NZ=234,g=new THREE.PlaneGeometry(100,90,NX,NZ);g.rotateX(-Math.PI/2);
 const pos=g.attributes.position;
 for(let i=0;i<pos.count;i++)pos.setY(i,alto(pos.getX(i),pos.getZ(i)));
 g.computeVertexNormals();
 const nor=g.attributes.normal,col=[],c=new THREE.Color(),mez=(hex,k)=>c.lerp(new THREE.Color(hex),Math.max(0,Math.min(1,k)));
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),n=ruido(x*.8,z*.8),m=ruido(x*3,z*3);
  c.set(0x66703a);mez(0xa08d52,(y-1.2)/1.6+(n-.5));mez(0x8c6a45,(y-3.4)/1.2+(m-.5));
  mez(0x6e655e,(.86-nor.getY(i))*5);mez(0xf2f4f8,(y-6+n)/.8);
  if(y<2.4&&hash(Math.floor(x*1.4),Math.floor(z*1.4))>.8)mez(hash(Math.floor(z*1.4),Math.floor(x*1.4))>.5?0x8f9a3e:0x7a5a36,.55);
  c.multiplyScalar(.86+.28*m);col.push(c.r,c.g,c.b);
 }
 g.setAttribute("color",new THREE.Float32BufferAttribute(col,3));
 const lienzo=(n,pinta)=>{const k=document.createElement("canvas");k.width=k.height=n;pinta(k.getContext("2d"),n);return new THREE.CanvasTexture(k)};
 const grano=lienzo(256,(x,n)=>{x.fillStyle="#d8d8d8";x.fillRect(0,0,n,n);for(let i=0;i<9000;i++){const v=150+azar()*105|0;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(azar()*n,azar()*n,1+azar()*2,1+azar()*2)}});
 grano.wrapS=grano.wrapT=THREE.RepeatWrapping;grano.repeat.set(36,32);grano.anisotropy=4;
 const suelo=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,map:grano,roughness:1,metalness:0}));
 suelo.receiveShadow=suelo.castShadow=true;sc.add(suelo);

 // río
 const rv=[],ri=[];
 puntosRio.forEach((p,i)=>{const t=rio.getTangentAt(i/260),nx=-t.z*.28,nz=t.x*.28,y=alto(p.x,p.z)+.07;rv.push(p.x+nx,y,p.z+nz,p.x-nx,y,p.z-nz);if(i<260){const k=i*2;ri.push(k,k+2,k+1,k+1,k+2,k+3)}});
 const rg=new THREE.BufferGeometry();rg.setAttribute("position",new THREE.Float32BufferAttribute(rv,3));rg.setIndex(ri);rg.computeVertexNormals();
 sc.add(new THREE.Mesh(rg,new THREE.MeshStandardMaterial({color:0x3f7f9c,roughness:.15,metalness:.35,side:THREE.DoubleSide})));

 // casas, árboles, ichu y rocas
 const o=new THREE.Object3D();
 function sembrar(geo,color,lista,sombra){const m=new THREE.InstancedMesh(geo,new THREE.MeshStandardMaterial({color,roughness:.95,flatShading:true}),lista.length);
  lista.forEach((e,i)=>{o.position.set(e[0],e[1],e[2]);o.scale.set(e[3],e[4],e[5]);o.rotation.set(0,e[6]||0,0);o.updateMatrix();m.setMatrixAt(i,o.matrix)});
  m.castShadow=sombra;m.receiveShadow=true;m.frustumCulled=false;sc.add(m)}
 const muros=[],tejas=[],calaminas=[];
 planos.forEach((p,i)=>{
  const R=i?4:9;
  for(let a=-R;a<=R;a++)for(let b=-R;b<=R;b++){
   if(Math.hypot(a,b)>R||azar()<.28||(Math.abs(a)<2&&Math.abs(b)<2))continue;
   const x=p.x+a*.15,z=p.z+b*.15,y=alto(x,z),w=.08+azar()*.045,h=.05+azar()*.04,giro=azar()<.5?0:Math.PI/2;
   muros.push([x,y+h/2,z,w,h,w*.8,giro]);(azar()<.7?tejas:calaminas).push([x,y+h+.018,z,w*.78,.04,w*.66,giro+Math.PI/4]);
  }
  const y=alto(p.x,p.z),s=i?.7:1;
  muros.push([p.x,y+.09*s,p.z-.1,.16*s,.18*s,.3*s],[p.x-.1*s,y+.18*s,p.z+.07,.07*s,.36*s,.07*s],[p.x+.1*s,y+.18*s,p.z+.07,.07*s,.36*s,.07*s]);
  tejas.push([p.x,y+.21*s,p.z-.1,.12*s,.08,.22*s,Math.PI/4],[p.x-.1*s,y+.39*s,p.z+.07,.06*s,.08,.06*s,Math.PI/4],[p.x+.1*s,y+.39*s,p.z+.07,.06*s,.08,.06*s,Math.PI/4]);
 });
 sembrar(new THREE.BoxGeometry(1,1,1),0xd9c3a0,muros,true);
 const techo=new THREE.ConeGeometry(1,1,4);
 sembrar(techo,0xa9492f,tejas,true);sembrar(techo,0x9aa1a8,calaminas,true);
 const arboles=[],troncos=[],ichu=[],rocas=[];
 function regar(n,cx,cz,radio,fn){for(let i=0;i<n;i++){const a=azar()*6.283,r=Math.sqrt(azar())*radio,x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r;if(Math.abs(x)<49&&Math.abs(z)<44&&distRio(x,z)>.35)fn(x,alto(x,z),z)}}
 const arbol=(x,y,z)=>{if(y>3.2||planos.some(p=>Math.hypot(x-p.x,z-p.z)<(p===planos[0]?1.35:.65)))return;const s=.09+azar()*.1;troncos.push([x,y+s*.3,z,s*.1,s*.7,s*.1]);arboles.push([x,y+s*.95,z,s*.35,s*(.6+azar()*.35),s*.35,azar()*6])};
 planos.forEach((p,i)=>regar(i?220:900,p.x,p.z,i?3:6,arbol));
 puntosRio.forEach((p,i)=>{if(i%2)regar(8,p.x,p.z,1.2,arbol)});
 const mata=(x,y,z)=>{if(y<5.5){const s=.025+azar()*.035;ichu.push([x,y+s*.5,z,s,s*1.4,s,azar()*6])}};
 regar(7000,st.x,st.z,13,mata);regar(5000,0,0,60,mata);
 const roca=(x,y,z)=>{if(y>2.6){const s=.04+azar()*.14;rocas.push([x,y+s*.2,z,s,s*(.5+azar()*.6),s,azar()*6])}};
 regar(2500,st.x,st.z,16,roca);regar(2500,0,0,60,roca);
 sembrar(new THREE.CylinderGeometry(1,1,1,5),0x5d4330,troncos,true);
 sembrar(new THREE.IcosahedronGeometry(1,1),0x3f5a34,arboles,true);
 sembrar(new THREE.ConeGeometry(1,1,5),0xc2a85c,ichu,false);
 sembrar(new THREE.DodecahedronGeometry(1,0),0x81776e,rocas,true);

 // cielo, nubes y luz
 const cielo=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{arriba:{value:new THREE.Color()},abajo:{value:new THREE.Color()}},
  vertexShader:"varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
  fragmentShader:"uniform vec3 arriba;uniform vec3 abajo;varying float h;void main(){gl_FragColor=vec4(mix(abajo,arriba,pow(max(h,0.),.55)),1.);}"});
 const boveda=new THREE.Mesh(new THREE.SphereGeometry(420,24,16),cielo);sc.add(boveda);
 const bola=(r,gg,b,a)=>lienzo(128,(x,n)=>{const d=x.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);d.addColorStop(0,`rgba(${r},${gg},${b},${a})`);d.addColorStop(1,`rgba(${r},${gg},${b},0)`);x.fillStyle=d;x.fillRect(0,0,n,n)});
 const sprite=(tex,extra)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial(Object.assign({map:tex,transparent:true,depthWrite:false},extra)));sc.add(s);return s};
 const nube=bola(255,255,255,.55),nubes=[];
 for(let i=0;i<14;i++){const x=azar()*140-70,z=azar()*120-60,y=18+azar()*7;for(let k=0;k<6;k++){const s=sprite(nube,{fog:false});s.position.set(x+k*2.4+azar()*2,y+azar()*1.5,z+azar()*3);s.scale.set(8+azar()*5,3+azar()*2,1);nubes.push(s)}}
 const hemi=new THREE.HemisphereLight(0xffffff,0x4a3a28,.6);sc.add(hemi);
 const sol=new THREE.DirectionalLight(0xffffff,1);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);sol.shadow.bias=-.0004;sol.shadow.normalBias=.03;sc.add(sol,sol.target);
 const dirSol=new THREE.Vector3();
 let tarde=false;
 function luz(){
  const q=tarde?{ar:0x2b3668,ab:0xf09a5c,s:0xffa45c,i:1.15,h:.4,d:[-1,.38,.4]}:{ar:0x3f7fd0,ab:0xc4d8e8,s:0xfff2dc,i:1.05,h:.6,d:[-.6,.8,.35]};
  cielo.uniforms.arriba.value.set(q.ar);cielo.uniforms.abajo.value.set(q.ab);sc.fog.color.set(q.ab);sol.color.set(q.s);sol.intensity=q.i;hemi.intensity=q.h;dirSol.set(...q.d).normalize();
  nubes.forEach(n=>n.material.color.set(tarde?0xffc9a8:0xffffff));
  $("hora").textContent=tarde?"Ver de día":"Ver al atardecer";
 }
 $("hora").onclick=()=>{tarde=!tarde;luz()};luz();

 const etiquetas=[];
 function tag(texto,clase,p,sube,prio,alTocar){const el=document.createElement("button");el.type="button";el.className="tag "+clase;el.textContent=texto;el.onclick=alTocar;$("etiquetas").append(el);const e={el,prio,v:new THREE.Vector3(p.x,alto(p.x,p.z)+sube,p.z)};etiquetas.push(e);return e}
 D.forEach((d,i)=>tag(d[0],i?"":"cap",planos[i],.7,i?2:0,()=>abrirLugar(d[0])));
 CERROS.forEach(q=>tag(q[0],"cerro",km(q[1],q[2]),.5,3,()=>abrirLugar(q[0])));

 // fuego y humo
 const texFuego=bola(255,190,90,1),texHumo=bola(130,125,125,.75),fuegos=[];
 function fuego(a){
  const grupo=new THREE.Group();grupo.position.set(a.p.x,alto(a.p.x,a.p.z),a.p.z);sc.add(grupo);
  const nuevo=(tex,extra)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial(Object.assign({map:tex,transparent:true,depthWrite:false},extra)));grupo.add(s);return s};
  const humo=Array.from({length:14},()=>nuevo(texHumo));
  const llamas=Array.from({length:18},(_,i)=>nuevo(texFuego,{color:[0xff3b00,0xff7a00,0xffc23d][i%3],blending:THREE.AdditiveBlending}));
  const e=tag("🔥 "+a.t,"fuego",a.p,1.3,1,()=>{M.ir(a)});
  fuegos.push({grupo,humo,llamas,a,e});
 }
 function animar(t){
  fuegos.forEach((f,i)=>{
   f.llamas.forEach((s,j)=>{const k=(t*1.3+j*.137+i)%1,an=j*2.4,r=(j%6)*.07*(1-k*.6),tam=.34*(1-k)+.05;s.position.set(Math.cos(an)*r,.06+k*.55,Math.sin(an)*r);s.scale.set(tam,tam*1.5,1);s.material.opacity=1-k*.7});
   f.humo.forEach((s,j)=>{const k=(t*.12+j/14+i*.13)%1;s.position.set(k*k*1.4+Math.sin(j*5+t)*.08,.4+k*2.6,k*.4);s.scale.setScalar(.25+k*1.2);s.material.opacity=.8*Math.sin(Math.PI*Math.min(1,k*1.1))});
  });
 }

 // cámara
 const inicio={x:st.x,z:st.z,r:9,th:.45,ph:1.12};
 const v=Object.assign({},inicio);
 let meta={x:st.x,z:st.z,r:9},giro=false;
 const zoom=f=>meta.r=Math.min(130,Math.max(2,meta.r*f));
 const dedos=new Map();let dist=0;
 cont.addEventListener("pointerdown",e=>{if(e.target.closest(".tag"))return;cont.setPointerCapture(e.pointerId);dedos.set(e.pointerId,e);dist=0});
 cont.addEventListener("pointermove",e=>{
  const a=dedos.get(e.pointerId);if(!a)return;dedos.set(e.pointerId,e);
  if(dedos.size===1){v.th-=(e.clientX-a.clientX)*.006;v.ph=Math.min(1.45,Math.max(.2,v.ph-(e.clientY-a.clientY)*.005))}
  else{const[p,q]=[...dedos.values()],d=Math.hypot(p.clientX-q.clientX,p.clientY-q.clientY);if(dist&&d)zoom(dist/d);dist=d}
 });
 ["pointerup","pointercancel"].forEach(n=>cont.addEventListener(n,e=>{dedos.delete(e.pointerId);dist=0}));
 cont.addEventListener("wheel",e=>{e.preventDefault();zoom(e.deltaY>0?1.12:.89)},{passive:false});
 $("mas").onclick=()=>zoom(.75);$("menos").onclick=()=>zoom(1.33);
 $("girar").onclick=()=>{giro=!giro;$("girar").setAttribute("aria-pressed",giro);$("girar").textContent=giro?"Detener giro":"Girar solo"};
 document.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{if(b.dataset.v==="pueblo"){meta={x:st.x,z:st.z,r:9};v.ph=1.12}else{meta={x:-3,z:0,r:cont.clientWidth<500?120:90};v.ph=.8}});

 function colocar(q){
  const y=alto(q.x,q.z);
  cam.position.set(q.x+q.r*Math.sin(q.ph)*Math.sin(q.th),y+q.r*Math.cos(q.ph),q.z+q.r*Math.sin(q.ph)*Math.cos(q.th));
  cam.position.y=Math.max(cam.position.y,alto(cam.position.x,cam.position.z)+.5);
  cam.lookAt(q.x,y+.2,q.z);cam.updateMatrixWorld();boveda.position.copy(cam.position);
  const lado=Math.min(40,Math.max(4,q.r*.9)),s=sol.shadow.camera;
  s.left=s.bottom=-lado;s.right=s.top=lado;s.near=1;s.far=140;s.updateProjectionMatrix();
  sol.target.position.set(q.x,y,q.z);sol.position.copy(sol.target.position).addScaledVector(dirSol,60);
  sc.fog.near=Math.max(18,q.r*1.2);sc.fog.far=Math.max(75,q.r*2.8);
 }
 function tam(){const w=cont.clientWidth,h=cont.clientHeight;if(!w)return;ren.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()}
 new ResizeObserver(tam).observe(cont);tam();
 const quieto=matchMedia("(prefers-reduced-motion: reduce)").matches,tmp=new THREE.Vector3();
 function cuadro(ms){
  const t=quieto?.4:ms/1000;
  for(const k of["x","z","r"])v[k]+=(meta[k]-v[k])*(quieto?1:.08);
  if(giro)v.th+=.0025;
  colocar(v);animar(t);
  const w=cont.clientWidth,h=cont.clientHeight,puestas=[];
  for(const e of[...etiquetas].sort((a,b)=>(b.sel?1:0)-(a.sel?1:0)||a.prio-b.prio)){
   tmp.copy(e.v).project(cam);
   const x=(tmp.x+1)/2*w,yy=(1-tmp.y)/2*h,an=e.el.offsetWidth||e.an||90;e.an=an;
   const r={a:x-an/2,b:x+an/2,c:yy-26,d:yy};
   const ve=tmp.z<1&&r.a>0&&r.b<w&&r.c>0&&r.d<h&&!puestas.some(q=>r.a<q.b&&r.b>q.a&&r.c<q.d&&r.d>q.c);
   e.el.style.visibility=ve?"visible":"hidden";
   if(ve){puestas.push(r);e.el.style.transform=`translate(${r.a}px,${r.c}px)`}
  }
  ren.render(sc,cam);requestAnimationFrame(cuadro);
 }
 M={fuego,
  ir(a){meta={x:a.p.x,z:a.p.z,r:7};fuegos.forEach(f=>f.e.sel=f.a===a)},
  irLugar(l){const p=km(l.lat,l.lon);meta={x:p.x,z:p.z,r:l.tipo==="Cerro"?11:6};v.ph=1.15},
  vistas(l){
   const p=km(l.lat,l.lon),cerro=l.tipo==="Cerro";
   return [[cerro?9:3.4,.5,1.02],[cerro?10:4.5,2.6,1.15],[cerro?18:11,.2,.65]].map(([r,th,ph])=>{colocar({x:p.x,z:p.z,r,th,ph});animar(.4);ren.render(sc,cam);return ren.domElement.toDataURL("image/jpeg",.8)});
  },
  limpiar(){fuegos.filter(f=>f.a.mio).forEach(f=>{f.e.el.remove();etiquetas.splice(etiquetas.indexOf(f.e),1);sc.remove(f.grupo);fuegos.splice(fuegos.indexOf(f),1)})}};
 HIST.concat(mios).forEach(fuego);
 requestAnimationFrame(cuadro);
}

function pintarAlertas(){
 const ul=$("alertas");ul.textContent="";
 mios.concat(HIST).forEach(a=>{
  const li=document.createElement("li"),b=document.createElement("button");
  const el=(tag,txt,cls)=>{const n=document.createElement(tag);n.textContent=txt;if(cls)n.className=cls;b.append(n)};
  el("span",a.mio?"Tu reporte · sin verificar":"Historial · "+a.f,"chip");el("strong",a.t);el("span",a.d+(a.mio?" · "+a.f:". "+a.n),"muted");
  b.onclick=()=>{ul.querySelectorAll("button").forEach(x=>x.classList.remove("sel"));b.classList.add("sel");if(M){M.ir(a);$("mapa").scrollIntoView({block:"nearest",behavior:"smooth"})}};
  li.append(b);ul.append(li);
 });
}

/* ---------- perfil ---------- */
function mostrar(){
 $("registro").hidden=!!perfil;$("app").hidden=!perfil;
 if(!perfil)return;
 $("saludo").textContent="Hola, "+perfil.nombre.split(" ")[0];
 $("menor").hidden=perfil.edad>=18;
 pintarAlertas();
 if(window.THREE)crearMapa();else $("etiquetas").textContent="No se pudo cargar el mapa 3D. Revisa tu internet y recarga la página.";
}
$("fPerfil").onsubmit=e=>{
 e.preventDefault();
 const nombre=$("nombre").value.trim().replace(/\s+/g," "),celular=$("celular").value.replace(/\s/g,""),edad=Number($("edad").value);
 const err=nombre.split(" ").length<2?"Escribe tu nombre y apellido.":!/^9\d{8}$/.test(celular)?"El celular debe tener 9 dígitos y empezar con 9.":!(Number.isInteger(edad)&&edad>=5&&edad<=110)?"Escribe una edad válida en números.":"";
 $("ePerfil").textContent=err;if(err)return;
 perfil={nombre,celular,edad};guarda.set("ach_perfil",perfil);mostrar();window.scrollTo(0,0);
};
$("editar").onclick=()=>{$("nombre").value=perfil.nombre;$("celular").value=perfil.celular;$("edad").value=perfil.edad;$("app").hidden=true;$("registro").hidden=false};
$("borrar").onclick=()=>{guarda.del("ach_perfil");guarda.del("ach_reportes");guarda.del("ach_fotos");fotos={};actual=null;$("ficha").hidden=true;perfil=null;mios=[];if(M)M.limpiar();$("fPerfil").reset();$("fRep").reset();$("envio").hidden=true;$("eRep").textContent="";mostrar()};

/* ---------- reportes ---------- */
$("fRep").onsubmit=e=>{
 e.preventDefault();
 const desc=$("rDesc").value.trim(),i=$("rDist").selectedIndex;
 if(!desc){$("eRep").textContent="Describe el lugar y lo que ves.";return}
 const n=mios.length,a={mio:true,t:desc.slice(0,40),d:D[i][0],f:new Date().toLocaleString("es-PE",{dateStyle:"short",timeStyle:"short"}),p:junto(i,1.5+(n%3),-1.5+(n%4))};
 mios.unshift(a);guarda.set("ach_reportes",mios);pintarAlertas();if(M){M.fuego(a);M.ir(a)}
 $("msg").value=`ALERTA DE INCENDIO\nDistrito: ${a.d}, Chumbivilcas\n${desc}\nReporta: ${perfil.nombre}, celular ${perfil.celular}\nHora: ${a.f}`;
 $("envio").hidden=false;$("copiar").textContent="Copiar mensaje";
 $("eRep").textContent="Anotado en tu mapa. Las autoridades NO fueron avisadas: llama al 116 o al 105.";
 $("rDesc").value="";
};
$("copiar").onclick=()=>{const sel=()=>{$("msg").select();$("copiar").textContent="Texto seleccionado: cópialo"};
 try{navigator.clipboard.writeText($("msg").value).then(()=>$("copiar").textContent="Copiado",sel)}catch(e){sel()}};
mostrar();