export default class BootScene extends Phaser.Scene{
constructor(){super('Boot')}
preload(){
 this.load.image('player','assets/sprites/player.png')
 this.load.image('fragment','assets/sprites/fragment.png')
}
create(){this.scene.start('Menu')}
}