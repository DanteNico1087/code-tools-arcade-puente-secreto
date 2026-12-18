// Arte de píxeles. El fondo se dibuja una sola vez en un lienzo auxiliar.
const lienzo = document.querySelector("canvas");
const fondo = document.createElement("canvas");
fondo.width = lienzo.width;
fondo.height = lienzo.height;
let g = fondo.getContext("2d");
const botella = document.querySelector("#usar img");
const {sin,cos,PI,round,floor} = Math;
let semilla = 76;
function azar(n) {
  semilla = (semilla * 16807) % 2147483647;
  return floor(semilla / 2147483647 * n);
}
function r(x,y,w,h,color) {
  g.fillStyle=color;
  g.fillRect(round(x),round(y),round(w),round(h));
}
function luz(x,y,radio,color) {
  const degradado = g.createRadialGradient(x,y,0,x,y,radio);
  degradado.addColorStop(0,color);
  degradado.addColorStop(1,color.slice(0,7)+"00");
  r(x-radio,y-radio,2*radio,2*radio,degradado);
}
function disco(x,y,radio,color) {
  for(let i=-radio;i<=radio;i++) {
    const m=round(Math.sqrt(radio*radio-i*i));
    r(x-m,y+i,2*m+1,1,color);
  }
}
function diamante(x,y,s,c) {
  for(let i=-s;i<=s;i++) {
    const a=round((s-Math.abs(i))*.72);
    r(x-a,y+i,2*a+1,1,c);
  }
}
function destello(x,y,s,c) {
  r(x-s,y,2*s+1,1,c);r(x,y-s-1,1,2*s+3,c);r(x,y,1,1,"white");
}
function cielo() {
  const cielo=g.createLinearGradient(0,0,0,228);
  ["#0c1231","#243679","#6652a3","#cc7cac","#534780","#1c2652","#101636","#04081c","#030518"].forEach((c,i)=>cielo.addColorStop(i/8,c));
  r(0,0,390,240,cielo);
  for(let i=0;i<165;i++) r(azar(390),azar(84),azar(2)+1,1,"#b4eeff9c");
  luz(199,43,70,"#75edff99");
  disco(199,40,22,"#a5cfff");disco(199,39,21,"#deffff");
  for(let i=0;i<16;i++)disco(188+azar(23),26+azar(25),1+azar(4),"#92deff47");
  for(let i=0;i<68;i++){
    const x=azar(390),y=43+azar(39);
    r(x,y,8+azar(40),1+azar(3),"#ffb1da47");
    r(x+6,y-2,azar(18),2,"#ffc9dd44");
  }
  // Agujas y acueductos en tres planos de profundidad.
  for(let k=0;k<3;k++) {
    const tinta=["#524885","#302e65","#161e46"][k];
    for(let x=-3;x<397;x+=8+azar(10)) {
      const y=65+azar(22)+k*19-Math.abs(x-195)*.18;
      const w=7+azar(13);
      r(x,y,w,61,tinta);r(x+2,y-5,w-4,6,tinta);
      if(azar(3)===0){
        for(let m=0;m<9;m++)r(x+w/2-m/2,y-21+m*2,m+1,2,tinta);
        r(x+w/2,y-26,1,10,tinta);
      }
      for(let u=0;u<6;u++) r(x+1+azar(w-2),y+azar(22),1,2,"#ffb88290");
    }
    r(0,86+k*17,390,6,tinta);
    for(let x=0;x<400;x+=32){
      for(let m=0;m<6;m++)r(x+m,92+k*17+m*2,23-3*m,2,tinta);
      r(x+7,94+k*17,7,75,tinta);
    }
  }
  const niebla=g.createLinearGradient(0,120,0,228);
  niebla.addColorStop(0,"#0e153900");niebla.addColorStop(.32,"#0e173dd9");niebla.addColorStop(1,"#040417");
  r(0,120,390,120,niebla);
}
function enredadera(x,y,h) {
  r(x,y,1,h,"#105158");
  for(let m=0;m<h;m+=3){
    const izq=azar(2);
    r(x-izq*3,y+m,4,2,azar(2)?"#15716b":"#1b5760");
    r(x-izq*4+1,y+m,2,1,"#4fb58b");
  }
}
function columna(x,y,h) {
  r(x-10,y-h,21,h,"#0c132d");
  for(let j=0;j<h-4;j+=11){
    r(x-8,y-h+j,17,10,"#394672");r(x-7,y-h+j,4,10,"#53639a");
    r(x-7,y-h+j,15,1,"#788bc4");r(x+4,y-h+j,4,10,"#263158");
    r(x-2+azar(6),y-h+j+azar(7),3,2,"#20294a");
  }
  for(const v of [y-h,y-7]){
    r(x-13,v,27,7,"#141e3c");r(x-12,v,25,5,"#485c8c");r(x-12,v,24,1,"#849dca");
    r(x-11,v+2,6,2,"#667cb3");
  }
  for(let i=0;i<6;i++)enredadera(x-12+azar(24),y-h-2,3+azar(18));
}
function ruinas() {
  for (let lado=0;lado<2;lado++){
    g.save();
    if(lado){g.translate(390,0);g.scale(-1,1);}
    for(let i=0;i<50;i++){
      const x=azar(131);
      disco(x,64+azar(22),4+azar(9),"#112447");
    }
    columna(9,90,79);columna(39,86,46);columna(114,87,29);
    for(let i=0;i<10;i++){
      const x=i*13,y=75+azar(6);
      r(x,y,14,20,"#0f1938");r(x,y,13,5,"#34436b");r(x,y,13,1,"#577697");
      for(let m=0;m<12;m++){
        const u=x+azar(14),v=y-azar(8);
        r(u,v,2,y-v+1,"#14756a");r(u+1,v-1,2,3,"#4bc69d");
      }
    }
    // El borde cae en capas de roca fracturada.
    r(0,87,130,154,"#080f27");
    for(let i=0;i<4;i++){
      for(let j=0;j<7;j++) {
        const x=j*21-(i%2)*9,y=196+i*12;
        const w=Math.min(20,129-x);
        if(w<1) continue;
        r(x,y,w,11,["#34436a","#253157","#192443","#10192f"][i]);
        r(x,y,w,2,"#6674a24a");
        r(x+w-4,y+2,4,8,"#10132f77");
        r(x+azar(6),y+azar(7),4,2,"#0c163359");
      }
    }
    for(let i=0;i<5;i++)for(let j=0;j<5;j++) {
      const x=j*26,y=86+i*22;
      const c=["#596894","#62749c","#53638f","#566996","#66779f"][azar(5)];
      r(x,y,26,22,"#1c294d");r(x+1,y+1,25,20,"#364670");
      r(x+1,y+1,24,18,c);r(x+2,y+1,22,1,"#91aaca");
      r(x+1,y+2,1,15,"#8198be");r(x+22,y+17,4,3,"#31416a");
      for(let m=0;m<8;m++) r(x+2+azar(18),y+2+azar(15),1+azar(5),1+azar(2),azar(2)?"#bddaff26":"#23345142");
      if(azar(3)===0) for(let m=0;m<4;m++)r(x+6+m*2,y+1+m*2,3,2,"#344671");
    }
    for(let i=0;i<63;i++){
      const x=azar(126),y=193+azar(5);
      r(x,y,5,3,"#154150");r(x,y-1,5,2,"#24917f");
      if(azar(3)===0)enredadera(x,y,3+azar(32));
    }
    for(let i=0;i<75;i++){
      const x=azar(26),y=86+azar(109);
      r(x,y,4,4,"#132c42");r(x+2,y-3,3,6,"#196864");r(x+3,y-3,2,2,"#52c097");
    }
    for(let j of [0,4]){
      for(let i=0;i<14;i++) r(126+azar(4),86+22*j+azar(19),2,3,"#2f9f8b");
    }
    // Marcas de peligro en el borde, excepto en la entrada central.
    for(let y of [94,116,160,182])for(let j=0;j<3;j++)r(126,y+j*3,3,1,"#ffb970");
    for(let i=0;i<3;i++){
      r(112+i*3,135+i*2,3,2,"#aefaff");r(112+i*3,143-i*2,3,2,"#aefaff");
    }
    g.restore();
  }
}
cielo();ruinas();
g=lienzo.getContext("2d");
function antorcha(x,y,t) {
  r(x-5,y,11,4,"#11142a");r(x-2,y+4,5,6,"#392331");
  r(x-4,y,9,1,"#ffbd64");
  luz(x,y-5,21,"#ff7d4288");
  diamante(x,y-6,6,"#ff7336");diamante(x+sin(t*12),y-8,4,"#ffbd40");
  diamante(x,y-4,3,"#fff9bd");
  r(x+3*sin(t*7),y-10-(t*17%9),1,2,"#ffcd6e");
}
function portal(t,fin) {
  const x=351,y=143;
  const oro=fin?"#fffbcc":"#ffd581";
  luz(x,123,37,fin?"#ffbd6aa8":"#ffb15f52");
  for(let i=0;i<9;i++){
    const a=PI*i/8;
    const u=x+cos(a)*19,v=y-24-sin(a)*19;
    r(u-5,v-6,11,13,"#161d3f");r(u-4,v-5,9,9,"#69799f");r(u-3,v-5,7,2,"#9cacca");
  }
  disco(x,y-24,14,oro);r(x-14,y-24,29,24,oro);
  disco(x,y-24,12,"#41243c");r(x-12,y-24,25,24,"#41243c");
  for(let i=0;i<10;i++){
    const a=i*1.8+t*3;
    r(x+sin(a)*10,y-((t*14+i*3)%29),1,2,oro);
  }
  for(let u of [x-23,x+16]){
    for(let i=0;i<3;i++){
      r(u-1,y-23+i*8,10,9,"#172249");r(u,y-22+i*8,8,7,"#697eae");r(u+1,y-22+i*8,2,7,"#a2afd4");
    }
    r(u-2,y-3,12,5,"#27355c");r(u-2,y-3,12,1,oro);
  }
  r(x-16,y-1,33,4,"#5e4964");r(x-15,y-1,31,2,oro);
  diamante(x,y-44,9,"#413356");diamante(x,y-44,6,oro);diamante(x,y-44,3,"#fa9649");
  luz(x,y-15,20+sin(t*4)*3,fin?"#fff599ff":"#ffa94477");
  if(!fin)destello(x,y-16,3,oro);
}
function puente(ahora) {
  const t=ahora/1000;
  for(let i=0;i<TOTAL;i++){
    const x=130+i*26;
    const p=(ahora-inicio)/MS_POR_BALDOSA-i;
    if(inicio===null || p<=0) break;
    const lista=i<visibles;
    const y=130+(lista?0:round(28*(1-p)**2));
    g.save();
    g.globalAlpha=lista?1:Math.min(1,p*2.7);
    luz(x+13,y+11,32,"#9947ffb0");
    r(x,y,26,23,"#261849");r(x+1,y+1,24,20,"#603195");
    r(x+1,y+1,24,17,"#a96aff");r(x+2,y+2,22,15,"#7150bb");
    r(x+1,y+1,24,2,"#ebd5ff");r(x+1,y+17,24,2,"#d2a2ff");
    r(x+6,y+9,14,1,"#ba8cff");
    diamante(x+13,y+9,6,"#432b86");diamante(x+13,y+9,4,lista?"#f3ecff":"#c592ff");
    diamante(x+13,y+9,2,"#9969ec");
    if(!lista || p<1.35){
      luz(x+13,y+10,24,"#e8adffb8");
      for(let k=0;k<8;k++)r(x+12+sin(k*3.9)*11,y-((k*8+t*34)%23),2,2,"#f8e4ff");
    }
    g.restore();
  }
  if(!puedeCruzar()){
    for(let k=0;k<5;k++)r(130,131+k*4,2,3,inicio===null?"#ffb96a":"#ffd9ff");
  }
}
// Personaje de 17 píxeles, con capucha, orejas y bufanda al viento.
const heroe=[
 "  kk         kk  ",
 "  kakk     kkak  ",
 "  kcaakkkkkaack  ",
 "  kdcctttttcdck  ",
 "  kdctwwtttttck  ",
 " kacttttttttttak ",
 " kacttccccccctck ",
 " kdcckkkkkkkkkak ",
 " kdcknnnnnnnnnkk ",
 " kacknnnwwnnwwnk ",
 "  kcknnnyynnyynk ",
 "  kdaknnnnnnnnk  ",
 "   kkkkaaaaaak   ",
 "   kroooooooyk   ",
 "   kdrroorrrkk   ",
 "  kackttcycakak  ",
 "  kydkcccycakyk  ",
 "   kkkdaaaadkk   ",
 "     kkkkkkk     "
];
const tintas={k:"#091029",n:"#141634",a:"#17557d",d:"#233566",c:"#17bbc3",t:"#64f5e2",w:"#f1fff6",y:"#ffdf78",o:"#ff9e39",r:"#e14c45"};
function pintarHeroe(ahora) {
  const t=ahora/1000;
  const f=Math.min(1,Math.max(0,(ahora-jugador.paso)/PASO_MS));
  const x=13+26*(jugador.desdeX+(jugador.x-jugador.desdeX)*f);
  const y=101+22*(jugador.desdeY+(jugador.y-jugador.desdeY)*f);
  const caidaF=caida===null?0:Math.max(0,(ahora-caida)/680);
  if(caidaF>=1)return;
  if(caida===null) {r(x-10,y-2,21,4,"#0b0d345c");r(x-7,y-3,15,6,"#10133066");}
  const salto=f<1?round(sin(f*PI)*4):round(sin(t*3)*.6);
  g.save();g.translate(round(x),round(y+caidaF*caidaF*79));g.scale(jugador.cara,1);
  g.globalAlpha=1-caidaF;
  for(let i=0;i<10;i++){
    const v=-9-salto+sin(i*.55+t*7)*1.6;
    r(-5-i,v,2,4,"#581d42");r(-5-i,v,2,2,i%4?"#ff6a38":"#ffaf45");
  }
  for(let i of [-1,1]){
    const a=i*(3+round(sin(f*PI)*2));
    r(a-2,-4-salto,5,5,"#0b132e");r(a-1,-3-salto,3,2,"#556397");
  }
  heroe.forEach((fila,j)=>[...fila].forEach((c,i)=>{
    if(c!==" ")r(i-8,j-21-salto,1,1,tintas[c]);
  }));
  g.restore();
}
function dibujar(ahora) {
  const t=ahora/1000;
  g.drawImage(fondo,0,0);
  for(let k=0;k<9;k++)if(sin(t*2+k*7)>.58)destello(24+k*43,8+(k*17)%36,1,"#b4ebff");
  for(let i=0;i<42;i++){
    const y=240-(t*(4+i%9)+i*47)%120;
    r(137+(i*29)%115+sin(i+t)*6,y,1,1,i%2?"#a48aff":"#4da2cf");
  }
  for(let x of [39,351])antorcha(x,72,t);
  portal(t,fase==="ganaste");
  puente(ahora);
  if(pocion==="suelo"){
    const y=108+round(sin(t*3)*2);
    r(83,122,17,3,"#33235088");
    luz(91,y,27,"#a96affee");luz(91,y,15,"#fbbcffae");
    if(botella.naturalWidth)g.drawImage(botella,78,y-15,26,30);
    destello(77,y+sin(t*4)*6,2,"#ffdcff");destello(103,y-7,1,"#ffdcff");
    for(let i=0;i<4;i++)r(86+i,y-24+i,10-2*i,1,"#fff2ff");
  }
  pintarHeroe(ahora);
  if(victoria!==null){
    for(let i=0;i<48;i++){
      const a=i*6.27/48+t*.3,dist=((ahora-victoria)/19+i*23)%58;
      r(351+cos(a)*dist,123+sin(a)*dist,2,2,i%2?"#fffac3":"#ff9e54");
    }
  }
}
