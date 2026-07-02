import { catsData } from "./data.js";
const divTag = document.getElementById("emotion-radios");
const getImageBtn = document.getElementById("get-image-btn");
const gifsOnlyOption = document.getElementById("gifs-only-option");
const memeModalInner = document.getElementById("meme-modal-inner");
const memeModal = document.getElementById("meme-modal");
const memeModalCloseBtn = document.getElementById("meme-modal-close-btn");

memeModalCloseBtn.addEventListener("click", function () {
  memeModal.style.display = "none";
});
//
divTag.addEventListener("change", function (e) {
  let radioDivs = document.getElementsByClassName("radio");
  for (let radio of radioDivs) {
    radio.classList.remove("highlight");
  }

  document.getElementById(e.target.id).parentElement.classList.add("highlight");
});

//
getImageBtn.addEventListener("click", renderCat);

//
function render(cats) {
  let emotions = getEmotionsArray(cats);
  let radioItems = "";
  for (let emotion of emotions) {
    radioItems += `<div class="radio">
  <label  for="${emotion}"  >
${emotion}
  </label>
  <input id="${emotion}" value=${emotion}  type="radio" name="emotions"/>
  </div>`;
  }
  divTag.innerHTML += radioItems;
}

//
function getEmotionsArray(cats) {
  const getEmotionsArray = [];

  for (let cat of cats) {
    for (let emotion of cat.emotionTags) {
      // if (getEmotionsArray.includes(emotion)) {
      //   console.log(emotion);
      // } else {
      //   getEmotionsArray.push(emotion);
      // }

      if (!getEmotionsArray.includes(emotion)) {
        getEmotionsArray.push(emotion);
      }
    }
  }

  console.log(getEmotionsArray);

  return getEmotionsArray;
}
//
function getMatchingCatsArray() {
  if (document.querySelector(`input[type="radio"]:checked`)) {
    const selectedEmotion = document.querySelector(
      `input[type="radio"]:checked`,
    ).value;
    console.log(selectedEmotion);

    const isGif = gifsOnlyOption.checked;
    console.log(isGif);

    const matchingCatsArray = catsData.filter(function (cat) {
      if (isGif) {
        return cat.emotionTags.includes(selectedEmotion) && cat.isGif === true;
      } else {
        return cat.emotionTags.includes(selectedEmotion);
      }
    });
    console.log(matchingCatsArray);
    return matchingCatsArray;
  }
}
//
function getSingleCatObject() {
  if (document.querySelector(`input[type="radio"]:checked`)) {
    const catsArray = getMatchingCatsArray();
    if (catsArray.length === 1) {
      return catsArray[0];
    } else {
      const randomNumber = Math.floor(Math.random() * catsArray.length);

      return catsArray[randomNumber];
    }
  }
}
//
function renderCat() {
  if (document.querySelector(`input[type="radio"]:checked`)) {
    const catObject = getSingleCatObject();
    console.log(`./images/${catObject.image}`);
    console.log(catObject);

    memeModalInner.innerHTML = `<img class="cat-img" src="./images/${catObject.image}" alt="${catObject.alt}"/>`;
    memeModal.style.display = "flex";
  }
}
//
render(catsData);
// const a = 1;
// const b = 2;
// function sum(hey, hi, jj, ff, oj) {
//   const sumVal = hey + hi + jj + ff + oj;
//   return sumVal;
// }

// let get = sum(12, b, 1, 232, "as");
// console.log(get);

// let arr = ["hey","hi","rithy"]

// function getarr(hey){
// for( let name of hey){
//   console.log(name)
// }
// }
// getarr(arr)
// const randomNum = Math.floor(Math.random() * 4) + 1;
// console.log(randomNum);
