import { imagesInfo } from "./imagesInfo.js";

const mainElement = document.createElement("main");
document.body.appendChild(mainElement);

const imageCarousel = document.createElement("div");

const prevBtn = document.createElement("button");
prevBtn.textContent = "Previous";

const nextBtn = document.createElement("button");
nextBtn.textContent = "Next";

const carouselImgFrame = document.createElement("div");
imageCarousel.append(prevBtn, carouselImgFrame, nextBtn);

mainElement.appendChild(imageCarousel);

const carouselImg = document.createElement("img");
carouselImg.src = imagesInfo[0].src;
carouselImg.alt = imagesInfo[0].alt;
carouselImg.style.width = "600px";
carouselImg.style.height = "400px";

carouselImgFrame.appendChild(carouselImg);

prevBtn.addEventListener("click", function (e) {
  let index = imagesInfo.findIndex(image => image.alt === carouselImg.alt);
  let newIndex = index <= 0 ? imagesInfo.length - 1 : index - 1;
  carouselImg.src = imagesInfo[newIndex].src;
  carouselImg.alt = imagesInfo[newIndex].alt;
  carouselImgBtns.forEach((btn, index) => {
    btn.style.background = index === newIndex ? "black" : "white";
  });
});

nextBtn.addEventListener("click", function () {
  let index = imagesInfo.findIndex((image) => image.alt === carouselImg.alt);
  let newIndex = index >= imagesInfo.length - 1 ? 0 : index + 1;
  carouselImg.src = imagesInfo[newIndex].src;
  carouselImg.alt = imagesInfo[newIndex].alt;
  carouselImgBtns.forEach((btn, index) => {
    btn.style.background = index === newIndex ? "black" : "white";
  });
});

const carouselImgBtnsContainer = document.createElement("div");
carouselImgFrame.append(carouselImgBtnsContainer);

imagesInfo.map((image, index) => {
  let btn = document.createElement("button");
  btn.classList.add("carousel-image-button");
  btn.style.background = carouselImg.alt === image.alt ? "black" : "white";
  btn.style.width = "20px";
  btn.style.height = "20px";
  btn.style.borderRadius = "100%";
  btn.style.borderColor = "black";
  btn.addEventListener("click", function () {
    carouselImg.src = image.src;
    carouselImg.alt = image.alt;
  });
  carouselImgBtnsContainer.appendChild(btn);
});

let carouselImgBtns = document.querySelectorAll(".carousel-image-button");
carouselImgBtns.forEach(btn => {
  btn.addEventListener("click", function (e) {
    carouselImgBtns.forEach((btn) => (btn.style.background = "white"));
    e.target.style.background = "black";
  });
});
