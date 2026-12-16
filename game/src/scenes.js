// Three hand-drawn scenes. draw(ctx, variant): variant 1 applies the differences.
export const SCENES=[
{name:"Scene 1 · Harbor Dawn",diffs:[[470,70,34],[120,300,30],[300,180,28],[200,350,30],[410,330,30],[80,120,26],[350,90,26]]},
{name:"Scene 2 · Market Noon",diffs:[[90,90,30],[250,140,28],[430,110,30],[160,320,30],[340,300,28],[480,340,30],[280,380,26],[60,230,26],[500,220,26]]},
{name:"Scene 3 · Garden Dusk",diffs:[[110,80,28],[300,70,30],[470,100,28],[180,200,28],[390,210,28],[90,330,30],[260,340,28],[450,350,30],[330,150,24],[150,140,24],[500,260,24]]}];
const C=(x,c)=>{x.fillStyle=c};
function circ(x,a,b,r,c){C(x,c);x.beginPath();x.arc(a,b,r,0,7);x.fill()}
function rect(x,a,b,w,h,c){C(x,c);x.fillRect(a,b,w,h)}
function tri(x,a,b,c,d,e,f,col){C(x,col);x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.lineTo(e,f);x.fill()}
export function drawScene(x,i,v){
 if(i===0){rect(x,0,0,560,260,"#ffd9a0");rect(x,0,260,560,160,"#2a9d8f");
  circ(x,470,70,34,v?"#ff8fa3":"#ffb703"); // sun colour
  for(let k=0;k<6;k++)circ(x,60+k*90,50+(k%2)*30,22,"#ffffffcc");
  tri(x,80,260,140,150,200,260,"#e63946");rect(x,135,150,8,110,"#6b4226");
  if(!v)rect(x,105,205,70,16,"#ffffff"); // sail stripe gone
  tri(x,300,270,350,180,400,270,v?"#4361ee":"#f4a261"); // sail colour
  rect(x,60,300,180,26,"#8d5524");circ(x,120,300,18,v?"#06d6a0":"#ef476f"); // buoy
  rect(x,180,330,40,50,"#264653");if(!v)circ(x,200,350,12,"#ffd166"); // lamp
  rect(x,390,300,60,70,"#f1fa8c");rect(x,405,320,30,30,v?"#9b5de5":"#00bbf9"); // window
  circ(x,80,120,14,v?"#222":"#fff");circ(x,350,90,12,v?"#e63946":"#222"); // birds
  for(let k=0;k<8;k++){x.strokeStyle="#ffffff88";x.beginPath();x.arc(40+k*70,300+(k%3)*35,22,0,3);x.stroke()}
 }
 if(i===1){rect(x,0,0,560,420,"#caf0f8");rect(x,0,330,560,90,"#e9c46a");
  circ(x,90,90,30,v?"#ffafcc":"#ffd60a");
  for(let k=0;k<5;k++){rect(x,40+k*105,150,90,180,k%2?"#f4a261":"#e76f51");tri(x,30+k*105,150,85+k*105,100,140+k*105,150,k%2?"#264653":"#9b2226")}
  circ(x,250,140,20,v?"#06d6a0":"#ef476f");circ(x,430,110,18,v?"#ffd166":"#4361ee");
  rect(x,130,290,60,60,"#8d5524");circ(x,160,320,20,v?"#f77f00":"#d62828"); // apples
  rect(x,310,270,60,60,"#606c38");if(!v)circ(x,340,300,18,"#fefae0"); // cheese
  circ(x,480,340,24,v?"#7209b7":"#06d6a0");circ(x,280,380,16,v?"#222":"#fff");
  rect(x,40,210,40,40,v?"#ffd166":"#00bbf9");circ(x,500,220,16,v?"#e63946":"#ffd166");
  for(let k=0;k<7;k++)circ(x,70+k*70,365,12,["#ef476f","#ffd166","#06d6a0"][k%3]);
 }
 if(i===2){rect(x,0,0,560,420,"#3a506b");rect(x,0,300,560,120,"#2d6a4f");
  circ(x,470,100,28,v?"#f1fa8c":"#e0e1dd");circ(x,110,80,16,v?"#ffd166":"#fff");
  circ(x,300,70,14,v?"#ff8fa3":"#fff");
  for(let k=0;k<9;k++)circ(x,40+k*60,40+(k%3)*25,3,"#fff");
  rect(x,150,180,260,140,"#bc6c25");tri(x,130,180,280,90,430,180,"#606c38");
  rect(x,255,240,50,80,"#283618");circ(x,390,210,20,v?"#ffd166":"#9b5de5");
  circ(x,180,200,18,v?"#00bbf9":"#ffd166");circ(x,330,150,12,v?"#e63946":"#fff");
  circ(x,150,140,12,v?"#06d6a0":"#ef476f");
  for(let k=0;k<10;k++){rect(x,35+k*55,350,6,35,"#40916c");circ(x,38+k*55,345,13,["#ef476f","#ffd166","#ff8fa3"][k%3])}
  circ(x,90,330,18,v?"#f77f00":"#ef476f");circ(x,260,340,16,v?"#fff":"#ffd166");
  circ(x,450,350,18,v?"#4361ee":"#ff8fa3");circ(x,500,260,14,v?"#ffd166":"#06d6a0");
  rect(x,60,250,26,60,"#6b4226");circ(x,73,235,34,"#40916c");
  rect(x,470,240,26,70,"#6b4226");circ(x,483,225,36,"#2d6a4f");
 }
}
