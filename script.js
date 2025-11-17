let input = document.querySelector("input");
let spn = document.querySelector("span");

input.addEventListener("input", function (inp) {
  let str = inp.target.value;
  let val = 20 - str.length;
  //   console.log(val);
  spn.textContent = val;
  if (val < 0) {
    spn.style.color = "red";
  } else {
    spn.style.color = "white";
  }
});
