"use strict";
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
function place(s,x=0,y=0,r=0,k=1){return '<g transform="translate('+x+' '+y+') rotate('+r+') scale('+k+')">'+s+'</g>'}
function paint(d,f="none",s="#703215",w=2){return '<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>'}
function dot(x,y,r,f){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>'}
const leaf=paint("M-9 24L-14 7Q-33-8-19-14Q-23-26-10-23Q3-37 10-22Q29-20 21-7Q31 4 15 10L6 24Z","#9bbb36","#475717")+paint("M-5 25L-10 1-15-12-5-5-1-18 3-6 15-13 7 1 5 25Z","#fff7b7","#e3d28b");
const shrimp=paint("M-11 13Q-33-3-16-19Q1-33 19-15T10 18L3 28-1 18-10 19-4 11Q12 7 9-4Q1-14-4 0Z","#ff8c58")+paint("M-14-13L-5-6M1-21L1-12M14-14L10-9M19-1L15 0M15 10L11 8","none","#fff0c6",5);
const dumpling=paint("M-29 8Q-26-12-15-13Q-7-21-2-15Q3-22 11-16Q24-15 29 8Q13 23-14 18Z","#ffe599")+paint("M-24 6Q-3-17 24 6M-17-11l4 8M-7-15l1 9M6-16l-1 10M17-12l-5 10","none","#c3883f");
const fungus=paint("M-5 18Q-29 1-16-6Q-19-25-1-15Q10-29 16-8Q29 8 4 13Z","#4f3025","#301c16")+paint("M1 12Q4 0-7-3Q1 0 10-8","none","#9c6a49",4);
const noodles=repeat(10,i=>paint("M"+(-21+i*4)+" -24q-7 6 2 23t0 26","none",i%2?"#e3a450":"#ffe5a5",4))+paint("M-21-5l44-1v11l-42 2Z","#8fbd53");
const lotus=dot(0,0,25,"#a96334")+dot(0,0,23,"#ffd698")+dot(0,0,4,"#aa6234")+repeat(7,i=>place('<ellipse cy="-14" rx="4.4" ry="6.5" fill="#a86438"/>',0,0,360*i/7));
const egg=paint("M-16 7C-16-22 11-32 16 1Q19 22 0 23Q-15 23-16 7Z","#fff9dd","#ab7232")+paint("M-12 9Q-4 27 12 10","none","#eec576",4);
const meat=paint("M-33 8Q-27-15 1-14L30-14Q35-5 21 9L-26 14Z","#e8594b")+paint("M-26 4Q-8-6 10-5L28-9M-14 8L1 1 21-2","none","#ffa99b",4)+paint("M-28 10L20 6","none","#ffe6c9",5);
const green=paint("M-6 9Q-30-14-15-25Q8-36 10-13Q12 2 5 11Z","#428633","#2f501d")+paint("M-2-14L8 8Q20 30 0 30Q-10 30-5 11Z","#cce26b","#3d621d");
const corn=paint("M-30-13Q-15-30 26-19Q39-2 26 21L-19 23Q-31 19-30-13Z","#e3961b")+repeat(5,i=>repeat(4,j=>'<rect x="'+(-24+10*i)+'" y="'+(-19+9*j)+'" width="9" height="9" rx="3" fill="#ffda48" stroke="#d88720"/>'))+dot(26,0,19,"#f4b52d")+dot(26,0,13,"#ffec9c")+dot(26,0,7,"#de9634");
const tofu=paint("M-21-11L4-23 22-10V11L-1 22-21 9Z","#ffe7a1")+paint("M-1 1L22-10V11L-1 22Z","#efae58")+paint("M-21-11L-1 1V22","none","#b98030")+dot(-3,-12,2,"#fffcef")+dot(11,-10,1.5,"#fffcef");
const enoki=repeat(10,i=>place(paint("M0 23L0-17","none","#bf8e44",6)+paint("M0 23L0-17","none","#fff5c7",3)+dot(0,-20-i%3*5,6,"#a75d24")+dot(0,-20-i%3*5,4.4,"#fff7d9"),i*3-12,0,-25+i*5));
const menu=[
  ["白菜","3枚",45,repeat(3,i=>place(leaf,i*15-15,2,i*30-30,.9))],
  ["えび","2尾",32,place(shrimp,-13,-1,-40)+place(shrimp,17,2,29)],
  ["水餃子","2個",54,place(dumpling,-10,-10,-9)+place(dumpling,11,10,6)],
  ["きくらげ","4枚",18,repeat(4,i=>place(fungus,(i%2)*28-14,Math.floor(i/2)*17-9,i*67,.9))],
  ["太春雨","1束",75,place(noodles,0,0,59,1.15)],
  ["れんこん","2枚",28,place(lotus,-13,-4,-25)+place(lotus,12,4,10)],
  ["うずら卵","3個",30,place(egg,-16,-8,30)+place(egg,15,-5,-20)+place(egg,0,9,18)],
  ["牛バラ","2枚",58,place(meat,-6,-10,-12)+place(meat,6,11,-4)],
  ["チンゲン菜","1株",50,place(green,-14,3,-45)+place(green,12,-1,18)+place(green,-3,4,-18)],
  ["コーン","1切れ",43,place(corn,-6,-1,-19)],
  ["豆腐","2個",62,place(tofu,-11,-8,-6)+place(tofu,14,6,8)],
  ["えのき","1束",35,place(enoki,0,3,54,1.15)]
];
