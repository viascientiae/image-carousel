import { imagesInfo } from "./imagesInfo.js";

const mainElement = document.createElement("main");
document.body.appendChild(mainElement);

const imageCarousel = document.createElement("div");

const prevBtn = document.createElement("button");
prevBtn.textContent = "Previous";
const nextBtn = document.createElement("button");
nextBtn.textContent = "Next";
const imageFrame = document.createElement("div");

imageCarousel.append(prevBtn, imageFrame, nextBtn);

mainElement.appendChild(imageCarousel);

const img = document.createElement("img");

window.addEventListener("load", function() {
  img.src = imagesInfo[0].src;
  img.alt = imagesInfo[0].alt;
  imageFrame.appendChild(img);
})

prevBtn.addEventListener("click", function() {
  let index = imagesInfo.findIndex(image => image["alt"] === img.alt);
  let newIndex = (index <= 0) ? (imagesInfo.length - 1) : (index - 1);
  img.src = imagesInfo[newIndex].src;
  img.alt = imagesInfo[newIndex].alt;
})


nextBtn.addEventListener("click", function() {
  let index = imagesInfo.findIndex(image => image["alt"] === img.alt);
  let newIndex = (index >= imagesInfo.length - 1) ? (0) : (index + 1);
  img.src = imagesInfo[newIndex].src;
  img.alt = imagesInfo[newIndex].alt;
})