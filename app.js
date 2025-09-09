
let wrapper = document.getElementById("container")
let text = document.querySelector(".displaytext")
let decrement = document.getElementById("decrement")
let reset = document.getElementById("reset")
let increment = document.getElementById("increment")
counter = 0;
// decrement.addEventListener(`click`, () =>{
//     counter--;
//     text.innerHTML = counter;

// })
// reset.addEventListener(`click`, ()=>{
//     counter= 0;
//     text.innerHTML =counter;
// })
// increment.addEventListener(`click`,()=>{
//     counter++;
//     text.innerHTML =counter;
// })
function decreaseCount(){
    counter--;
    text.innerHTML = counter;
}decrement.addEventListener(`click`, decreaseCount)
function resetCount(){
    counter = 0;
    text.innerHTML=counter
}reset.addEventListener(`click`, resetCount)
function increaseCount(){
    counter++;
    text.innerHTML = counter;
}increment.addEventListener(`click`, increaseCount)

