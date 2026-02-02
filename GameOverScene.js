import {calculateVaultRewards} from '../web3/rewards.js'
export default class GameOverScene extends Phaser.Scene{
constructor(){super('GameOver')}
init(d){this.score=d.score}
create(){
 const v=calculateVaultRewards(this.score)
 this.add.text(195,320,'GAME OVER',{fontSize:'32px'}).setOrigin(0.5)
 this.add.text(195,380,'Score: '+this.score,{fontSize:'20px'}).setOrigin(0.5)
 this.add.text(195,420,'VAULT: '+v,{fontSize:'20px'}).setOrigin(0.5)
 this.input.once('pointerdown',()=>this.scene.start('Menu'))
}}