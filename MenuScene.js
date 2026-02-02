export default class MenuScene extends Phaser.Scene{
constructor(){super('Menu')}
create(){
 this.add.text(195,300,'VAULT RUNNER',{fontSize:'32px',color:'#fff'}).setOrigin(0.5)
 const btn=this.add.text(195,420,'RUN',{fontSize:'26px',backgroundColor:'#6c7cff',padding:{x:40,y:20}})
 .setOrigin(0.5).setInteractive()
 btn.on('pointerdown',()=>this.scene.start('Game'))
}}