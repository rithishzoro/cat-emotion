const continueBtn = document.getElementById("continue-btn");
const termBtn = document.getElementById("accept-terms");
const mailBtn = document.getElementById("mail-list");

continueBtn.addEventListener("click", function () {
  if (termBtn.checked && mailBtn.checked) {
    console.log("both are accepted");
  } else if (termBtn.checked) {
    console.log("term only");
  } else if (mailBtn.checked) {
    console.log("mail only");
  } else {
    console.log("both not added");
  }
});
