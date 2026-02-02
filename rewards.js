export function calculateVaultRewards(score){
 let base=1000
 let vault=(score/base)*1.1
 return Math.floor(vault*100)/100
}