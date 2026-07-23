
const cards=document.querySelectorAll('.card');

let classes=["pos1","pos2","center","pos4","pos5"];

function rotate(){
classes.unshift(classes.pop());
cards.forEach((card,i)=>{
card.className='card '+classes[i];
});
}

setInterval(rotate,3000);
