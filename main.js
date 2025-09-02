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
