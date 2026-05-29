const canvas=document.getElementById("game");
const ctx=canvas.getContext("2d");

const ground=420;
let worldX=0;
let percent=0;

const player={x:180,y:ground-40,w:40,h:40,vy:0,rot:0,onGround:true};

const level=[];
for(let i=0;i<80;i++){
  if(i%7===0) level.push({type:"spike",x:600+i*120});
  if(i%11===0) level.push({type:"block",x:800+i*120,y:330,w:80,h:20});
}

function jump(){
  if(player.onGround){
    player.vy=-14;
    player.onGround=false;
  }
}

addEventListener("keydown",e=>{if(e.code==="Space")jump();});
addEventListener("mousedown",jump);

function spikeCollision(s){
  const px=player.x, py=player.y;
  return px+player.w>s.x-worldX &&
         px<s.x-worldX+40 &&
         py+player.h>ground-40;
}

function reset(){
  worldX=0;
  player.y=ground-40;
  player.vy=0;
}

function update(){
  worldX+=4;
  percent=Math.min(100,Math.floor(worldX/100));

  player.vy+=0.8;
  player.y+=player.vy;

  if(!player.onGround) player.rot+=0.12;

  if(player.y>=ground-player.h){
    player.y=ground-player.h;
    player.vy=0;
    player.onGround=true;
  }

  for(const o of level){
    if(o.type==="spike" && spikeCollision(o)){
      reset();
    }
  }
}

function drawSpike(x){
  ctx.beginPath();
  ctx.moveTo(x,ground);
  ctx.lineTo(x+20,ground-40);
  ctx.lineTo(x+40,ground);
  ctx.fill();
}

function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  ctx.fillStyle="#00ff66";
  ctx.fillRect(0,ground,canvas.width,canvas.height-ground);

  ctx.fillStyle="#ff3366";
  for(const o of level){
    const sx=o.x-worldX;
    if(o.type==="spike") drawSpike(sx);
    if(o.type==="block") ctx.fillRect(sx,o.y,o.w,o.h);
  }

  ctx.save();
  ctx.translate(player.x+20,player.y+20);
  ctx.rotate(player.rot);
  ctx.fillStyle="#00c8ff";
  ctx.fillRect(-20,-20,40,40);
  ctx.restore();

  ctx.fillStyle="white";
  ctx.font="20px Arial";
  ctx.fillText(percent+"%",20,30);
}

function loop(){
  update();
  draw();
  requestAnimationFrame(loop);
}
loop();