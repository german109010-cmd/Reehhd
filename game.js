import BootScene from './scenes/BootScene.js'
import MenuScene from './scenes/MenuScene.js'
import GameScene from './scenes/GameScene.js'
import GameOverScene from './scenes/GameOverScene.js'

new Phaser.Game({
 type:Phaser.AUTO,
 parent:'game',
 width:390,
 height:844,
 physics:{default:'arcade',arcade:{gravity:{y:2000}}},
 scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},
 scene:[BootScene,MenuScene,GameScene,GameOverScene]
})