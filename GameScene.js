export default class GameScene extends Phaser.Scene{
constructor(){super('Game');this.lanes=[120,195,270];this.currentLane=1}
create(){
 this.score=0;this.speed=300
 this.player=this.physics.add.sprite(this.lanes[this.currentLane],650,'player').setCollideWorldBounds(true)
 this.fragments=this.physics.add.group()
 this.time.addEvent({delay:1000,loop:true,callback:()=>this.spawn()})
 this.physics.add.overlap(this.player,this.fragments,(p,f)=>{f.destroy();this.score+=10})
 this.initSwipe()
 this.scoreText=this.add.text(20,20,'0',{fontSize:'22px',color:'#fff'})
}
spawn(){
 const lane=Phaser.Math.Between(0,2)
 const f=this.fragments.create(this.lanes[lane],-50,'fragment')
 f.setVelocityY(this.speed)
}
initSwipe(){
 let sx,sy
 this.input.on('pointerdown',p=>{sx=p.x;sy=p.y})
 this.input.on('pointerup',p=>{
  const dx=p.x-sx,dy=p.y-sy
  if(Math.abs(dx)>Math.abs(dy)){
   if(dx>50&&this.currentLane<2)this.move(1)
   if(dx<-50&&this.currentLane>0)this.move(-1)
  }else if(dy<-50&&this.player.body.onFloor()){
   this.player.setVelocityY(-900)
  }
 })
}
move(d){this.currentLane+=d;this.player.x=this.lanes[this.currentLane]}
update(){this.scoreText.setText(this.score)}
}