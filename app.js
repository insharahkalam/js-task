const user_inp = +prompt('Enter your lucky number: ')

const numGenerate = Math.ceil(Math.random()*6)
console.log(numGenerate);

const dice = document.getElementById('dice')


if(user_inp==numGenerate){
    // console.log('win');
if(numGenerate ==1){
    dice.src = "https://media.tenor.com/Ztf9S9zp3rYAAAAj/you-did-it-you-did-it-congratulations.gif"
setInterval(()=>{
    dice.src = "./img/one.png"
},1500)
}
if(numGenerate ==2){
    dice.src = "https://media.tenor.com/Ztf9S9zp3rYAAAAj/you-did-it-you-did-it-congratulations.gif"
setInterval(()=>{
dice.src = "./img/two.png"
},1500)
}
if(numGenerate ==3){
    dice.src = "https://media.tenor.com/Ztf9S9zp3rYAAAAj/you-did-it-you-did-it-congratulations.gif"
setInterval(()=>{
dice.src = "./img/three.png"
},1500)
}
if(numGenerate ==4){
    dice.src = "https://media.tenor.com/Ztf9S9zp3rYAAAAj/you-did-it-you-did-it-congratulations.gif"
setInterval(()=>{
dice.src = "./img/four.png"
},1500)
}
if(numGenerate ==5){
    dice.src = "https://media.tenor.com/Ztf9S9zp3rYAAAAj/you-did-it-you-did-it-congratulations.gif"
setInterval(()=>{
dice.src = "./img/five.png"
},1500)
}
if(numGenerate ==6){
    dice.src = "https://media.tenor.com/Ztf9S9zp3rYAAAAj/you-did-it-you-did-it-congratulations.gif"
setInterval(()=>{
dice.src = "./img/six.png"
},1500)
}

}else{
    // console.log('lose');
      dice.src = "./img/ooops.png"
setInterval(()=>{
  
    dice.src="./img/try again.png"
      },1500)
}

