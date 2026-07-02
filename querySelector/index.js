// We can much more easily target pseudo elements like :checked
const submitBtn = document.getElementById("submit-btn");
const radioDiv = document.getElementsByClassName("radio");

document.addEventListener("click", function (e) {
  // for(let div of radioDiv){
  //     div.style.color = "red"
  // }
  //   document.getElementById(e.target.parentElement.id).style.backgroundColor =
  //     "pink";
  // console.log(e.target.parentElement);
  e.target.parentElement.style.backgroundColor = "red";
});
