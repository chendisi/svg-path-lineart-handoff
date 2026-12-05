const fs=require('node:fs');
const render=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('\n');
const fmt=n=>Math.round(n*100)/100;
const P=(d,w=1.45,fill='none')=>'<path d="'+d+'" stroke-width="'+w+'" fill="'+fill+'"/>';
const R=(x,y,w,h,s=1.4,fill='white')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" stroke-width="'+s+'" fill="'+fill+'"/>';
const C=(x,y,r,s=1.3,fill='white')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke-width="'+s+'" fill="'+fill+'"/>';
const line=(x,y,a,b,w=1)=>P('M'+fmt(x)+' '+fmt(y)+' L'+fmt(a)+' '+fmt(b),w);
const G=(id,name,art)=>'<g id="'+id+'" data-name="'+name+'">\n'+art+'\n</g>';
const T=(x,y,art)=>'<g transform="translate('+x+' '+y+')">'+art+'</g>';
const sym=art=>art+'<g transform="translate(1120 0) scale(-1 1)">'+art+'</g>';

function ridgeEnd(){
 return P('M0 13 Q-5 8 -7 -3 Q-14 -5 -14 -17 L-8 -13 L-7 -22 L-2 -18 L2 -23 L3 -12 Q12 -8 12 -1 Q7 1 3 0 Q3 8 8 13 Z',1.3,'white')+
 P('M-7 -3 Q-2 -1 3 0 M-5 5 Q0 6 4 5',.85);
}
function roof(upper){
 const y=upper?253:421, rise=upper?40:31, half=upper?415:462;
 const l=560-half,r=560+half, peak=upper?87:398, ridge=upper?256:202;
 const e=(offset=0)=>'M'+l+' '+(y-rise+offset)+' C'+(l+90)+' '+(y+offset-4)+' '+(560-220)+' '+(y+offset)+' 560 '+(y+offset)+' S'+(r-90)+' '+(y+offset-4)+' '+r+' '+(y-rise+offset);
 const field='M'+l+' '+(y-rise)+' C'+(l+30)+' '+(y-rise+13)+' '+(l+41)+' '+(y-rise+15)+' '+(l+57)+' '+(y-rise+13)+
 ' Q'+(ridge-25)+' '+(peak+63)+' '+ridge+' '+peak+' H'+(1120-ridge)+' Q'+(1145-ridge)+' '+(peak+63)+' '+(r-57)+' '+(y-rise+13)+
 ' C'+(r-41)+' '+(y-rise+15)+' '+(r-30)+' '+(y-rise+13)+' '+r+' '+(y-rise)+
 ' C'+(r-90)+' '+(y-4)+' 780 '+y+' 560 '+y+' S'+(l+90)+' '+(y-4)+' '+l+' '+(y-rise)+' Z';
 const lip=e()+' L'+r+' '+(y-rise+11)+' C'+(r-90)+' '+(y+7)+' 780 '+(y+11)+' 560 '+(y+11)+' S'+(l+90)+' '+(y+7)+' '+l+' '+(y-rise+11)+' Z';
 const ribs=render(upper?43:46,i=>{
  const count=upper?43:46,u=2*i/(count-1)-1,x=560+u*(half-10), end=y-rise*Math.pow(Math.abs(u),3.8)+4;
  const start=560+u*(upper?298:384);
  return P('M'+fmt(start)+' '+(peak-4)+' Q'+fmt(start+(x-start)*.38)+' '+fmt(peak+(end-peak)*.58)+' '+fmt(x)+' '+fmt(end),.81);
 });
 const diagonal=sym(P('M'+ridge+' '+(peak+2)+' Q'+(ridge-18)+' '+(peak+74)+' '+(l+49)+' '+(y-rise+14)+' M'+(ridge+8)+' '+(peak+8)+' Q'+(ridge-9)+' '+(peak+77)+' '+(l+59)+' '+(y-rise+15),1.05));
 const brackets=render(upper?15:13,i=>{
 const n=upper?15:13, u=2*i/(n-1)-1, yy=y+22-rise*.53*Math.pow(Math.abs(u),3), x=560+u*(half-62);
 return T(fmt(x),fmt(yy),P('M-15 0 H15 V5 H11 L8 11 H5 V15 H-5 V11 H-8 L-11 5 H-15 Z M-11 5 H11 M-6 11 H6',.92,'white'));
 });
 const fascia=P(e(10)+' L'+r+' '+(y-rise+16)+' Q'+(r-49)+' '+(y+18)+' '+(r-45)+' '+(y+38)+' H'+(l+45)+' Q'+(l+49)+' '+(y+18)+' '+l+' '+(y-rise+16)+' Z',1.45,'white');
 return fascia+brackets+P(field,1.9,'white')+'<clipPath id="'+(upper?'upper':'lower')+'-tiles"><path d="'+field+'"/></clipPath><g clip-path="url(#'+(upper?'upper':'lower')+'-tiles)">'+ribs+'</g>'+(upper?diagonal:'')+
  P(lip,1.7,'white')+P(e(5),.95)+
  (upper? R(ridge-3,77,1126-2*ridge,13,1.4)+P('M'+(ridge+3)+' 83 H'+(1117-ridge),.9)+sym(T(ridge,75,ridgeEnd())):
  sym(T(l+2,y-rise+1,P('M-1 0 Q-5 -5 0 -12 Q4 -5 6 -3',1.15))))+
  sym(T(l+11,y-rise+1,P('M0 0 Q14 9 32 6',.83)));
}
function grill(x,y,w,h,columns){
 return R(x,y,w,h,1.28)+R(x+4,y+4,w-8,h-8,.9,'none')+
 render(columns,i=>{const a=x+7+i*(w-14)/columns,b=(w-14)/columns;return R(a,y+7,b-3,h-14,.82,'none')+
 render(3,j=>P('M'+fmt(a+3)+' '+(y+13+j*11)+' h'+fmt(b-9)+' v4 h-'+fmt(b-9),.72));});
}
function ring(x,y){
const d='M'+x+' '+(y-43)+' A43 43 0 1 1 '+(x-.01)+' '+(y-43)+' Z';
return C(x,y,53,1.8)+C(x,y,46,1.15)+C(x,y,43,1,'none')+
 '<clipPath id="circle-'+x+'"><path d="'+d+'"/></clipPath><g clip-path="url(#circle-'+x+')">'+
 render(7,i=>line(x-36+i*12,y-46,x-36+i*12,y+46,.92)+line(x-46,y-36+i*12,x+46,y-36+i*12,.92))+
 render(16,i=>{const a=(i%4)*18+x-36,b=Math.floor(i/4)*18+y-36;return P('M'+a+' '+b+' h7 v7 h7',.7);})+'</g>';
}
function post(x){
 return P('M'+(x-10)+' 525 H'+(x+10)+' L'+(x+14)+' 718 Q'+x+' 724 '+(x-14)+' 718 Z',1.65,'white')+
 P('M'+(x-12)+' 713 Q'+x+' 717 '+(x+12)+' 713 M'+(x-15)+' 719 H'+(x+15)+' L'+(x+18)+' 727 H'+(x-18)+' Z',1.1,'white')+
 R(x-15,520,30,9,1.3)+R(x-20,513,40,7,1.1);
}
function beam(){
 return R(197,459,726,59,1.6)+P('M197 470 H923 M197 509 H923',1.03)+
 render(4,i=>{let x=[207,357,628,778][i];return T(x,477,P('M0 8 L8 0 H126 L134 8 L126 23 H8 Z M10 12 Q22 4 34 12 T58 12 T82 12 T106 12 T124 12',.94));});
}
function arch(){
 return P('M481 731 V623 A79 79 0 0 1 639 623 V731 Z',2,'white')+
 P('M492 730 V623 A68 68 0 0 1 628 623 V730 M501 730 V623 A59 59 0 0 1 619 623 V730',1.3)+
 render(9,i=>{const a=Math.PI*i/8;return line(560+79*Math.cos(a),623-79*Math.sin(a),560+68*Math.cos(a),623-68*Math.sin(a),.85);})+
 P('M503 729 V628 A57 57 0 0 1 617 628 V729 M505 721 H615',.9);
}
function stoneLion(x){
 return T(x,740,
 P('M-41 46 V31 H41 V46 Z M-36 31 V2 H36 V31 Z M-42 2 L-37 -5 H37 L42 2 Z',1.4,'white')+
 P('M-31 7 H31 V26 H-31 Z M-26 12 H26 V21 H-26 Z',.87)+
 P('M-28 -5 Q-33 -14 -28 -23 Q-26 -44 -12 -53 L9 -54 Q25 -50 29 -35 Q31 -23 26 -17 L30 -10 Q32 -5 25 -5 Z',1.4,'white')+
 P('M-19 -45 Q-16 -33 -13 -24 L-16 -11 Q-22 -10 -22 -6 M12 -46 Q10 -33 15 -25 L14 -11 Q20 -10 20 -6 M-9 -38 Q0 -32 9 -38 M-15 -22 Q-4 -16 13 -23 M-19 -12 H-13 M15 -12 H20',1)+
 P('M-21 -54 Q-27 -64 -19 -69 Q-19 -77 -10 -75 Q-5 -80 2 -77 Q11 -80 15 -74 Q25 -74 24 -66 Q28 -59 21 -53 Q18 -43 10 -45 H-10 Q-18 -44 -21 -54 Z',1.36,'white')+
 P('M-16 -65 q5 -5 10 0 M6 -65 q5 -5 10 0 M-5 -62 Q0 -66 5 -62 L6 -57 Q0 -53 -6 -57 Z M-12 -54 Q0 -57 12 -54 M-7 -50 H7 M-14 -72 q3 -4 6 0 M-3 -73 q3 -4 6 0 M8 -72 q3 -4 6 0 M-20 -66 q3 5 1 10 M20 -66 q-3 5 -1 10',.9)+
 C(-10,-63,1.35,.8)+C(10,-63,1.35,.8));
}
const signBig=R(459,477,202,49,1.65)+R(464,482,192,39,1.05,'none')+
 '<g fill="#111" stroke="none" text-anchor="middle" font-size="30" font-family="KaiTi, SimSun, serif"><text x="502" y="512">宮</text><text x="560" y="512">后</text><text x="618" y="512">天</text></g>';
const signSmall=R(542,274,36,57,1.25)+R(546,278,28,49,.9,'none')+
 '<text x="560" y="291" fill="#111" stroke="none" text-anchor="middle" font-family="KaiTi, SimSun, serif" font-size="13">天<tspan x="560" dy="15">后</tspan><tspan x="560" dy="15">宮</tspan></text>';
const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="833" viewBox="0 0 1120 833">'+
 '<title>青岛太平路天后宫戏楼｜临街正立面线稿</title><desc>青岛市市南区太平路19号，临街门楼一面。依据太平路现状实拍及空间演变研究所收录的历史照片绘制，构件与纹样作概括处理。</desc>'+
 '<rect id="paper" width="1120" height="833" fill="white"/><g fill="none" stroke="#111" stroke-linecap="round" stroke-linejoin="round">'+
 G('base','基座与台阶',P('M207 725 H913 V742 H207 Z M203 742 H917 V751 H203 Z M196 751 H924 V760 H196 Z M187 760 H933 V770 H187 Z',1.65,'white')+
  P('M456 742 H664 M449 751 H671 M442 760 H678',1.04))+
 G('street-wall','临街石墙、圆窗和拱门',R(221,507,678,220,1.9)+P('M221 699 H899 M221 705 H899',1.03)+
  sym(P('M222 590 H347 M222 625 H337 M222 662 H344 M243 710 V725 M320 710 V725 M401 710 V725',.77))+arch()+ring(338,623)+ring(782,623))+
 G('second-floor','二层面阔三间及格窗',R(213,270,694,146,1.76)+R(218,306,684,26,1.18)+
  grill(234,337,166,57,3)+grill(423,337,274,57,6)+grill(720,337,166,57,3)+
  R(405,330,11,68,1.15)+R(704,330,11,68,1.15)+P('M221 401 H899 M230 409 H890',1.02))+
 G('top-roof','上檐歇山顶、正脊和瓦垄',roof(true))+
 G('upper-plaque','二层竖匾',signSmall)+
 G('portico','檐柱及额枋',beam()+[227,428,692,893].map(post).join('\n'))+
 G('lower-roof','下层檐口和斗拱',roof(false))+
 G('main-plaque','正门横匾',signBig)+
 G('lions','门前石狮',stoneLion(312)+stoneLion(808))+
 '</g></svg>';
const name='outputs/青岛太平路天后宫戏楼_黑白线稿';
fs.mkdirSync('outputs',{recursive:true});
fs.writeFileSync(name+'.svg',svg,'utf8');
console.log(name+'.svg');


