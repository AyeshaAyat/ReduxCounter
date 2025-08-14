//Counter using Vanila Js START-------------

let count = document.getElementById("count");
let increment = document.getElementById("increment");
let decrement = document.getElementById("decrement");
//Increment Function--------
let number = 0;
increment.addEventListener("click", () => {
  count.innerHTML = number++;
});
//Decrement Function-------

decrement.addEventListener("click", () => {
  count.innerHTML = number--;
});

//Counter using Vanila Js END-------------
