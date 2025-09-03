import { imagesInfo } from "./imagesInfo.js";

const mainElement = document.createElement("main");
document.body.appendChild(mainElement);

const h1 = document.createElement("h1");
h1.textContent = "Image Carousel";
mainElement.appendChild(h1);

const imageCarousel = document.createElement("div");

const prevBtn = document.createElement("button");
prevBtn.classList.add("carousel-navigation-button");
prevBtn.textContent = "<";

const nextBtn = document.createElement("button");
nextBtn.classList.add("carousel-navigation-button");
nextBtn.textContent = ">";

const carouselImgFrame = document.createElement("div");
imageCarousel.append(prevBtn, carouselImgFrame, nextBtn);

mainElement.appendChild(imageCarousel);
const carouselImg = document.createElement("img");
carouselImg.src = imagesInfo[0].src;
carouselImg.alt = imagesInfo[0].alt;

carouselImgFrame.appendChild(carouselImg);

const carouselImgCredits = document.createElement("div");
carouselImgCredits.innerHTML = `<p>Image credits: <a id="image-credits" href="${imagesInfo[0].hyperlink}">${imagesInfo[0].credits}</a></p>`;
carouselImgFrame.append(carouselImgCredits);

prevBtn.addEventListener("click", function (e) {
  let index = imagesInfo.findIndex((image) => image.alt === carouselImg.alt);
  let newIndex = index <= 0 ? imagesInfo.length - 1 : index - 1;
  carouselImg.src = imagesInfo[newIndex].src;
  carouselImg.alt = imagesInfo[newIndex].alt;
  const imageCredits = document.getElementById("image-credits");
  imageCredits.href = imagesInfo[newIndex].hyperlink;
  imageCredits.textContent = imagesInfo[newIndex].credits;
  carouselImgBtns.forEach((btn, index) => {
    btn.style.background = index === newIndex ? "black" : "white";
  });
});

nextBtn.addEventListener("click", function () {
  let index = imagesInfo.findIndex((image) => image.alt === carouselImg.alt);
  let newIndex = index >= imagesInfo.length - 1 ? 0 : index + 1;
  carouselImg.src = imagesInfo[newIndex].src;
  carouselImg.alt = imagesInfo[newIndex].alt;
  const imageCredits = document.getElementById("image-credits");
  imageCredits.href = imagesInfo[newIndex].hyperlink;
  imageCredits.textContent = imagesInfo[newIndex].credits;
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
    const imageCredits = document.getElementById("image-credits");
    imageCredits.href = image.hyperlink;
    imageCredits.textContent = image.credits;
  });
  carouselImgBtnsContainer.appendChild(btn);
});

let carouselImgBtns = document.querySelectorAll(".carousel-image-button");
carouselImgBtns.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    carouselImgBtns.forEach((btn) => (btn.style.background = "white"));
    e.target.style.background = "black";
  });
});

setInterval(function () {
  let index = imagesInfo.findIndex((image) => image.alt === carouselImg.alt);
  let newIndex = index >= imagesInfo.length - 1 ? 0 : index + 1;
  carouselImg.src = imagesInfo[newIndex].src;
  carouselImg.alt = imagesInfo[newIndex].alt;
  const imageCredits = document.getElementById("image-credits");
  imageCredits.href = imagesInfo[newIndex].hyperlink;
  imageCredits.textContent = imagesInfo[newIndex].credits;
  carouselImgBtns.forEach((btn, index) => {
    btn.style.background = index === newIndex ? "black" : "white";
  });
}, 5000);

mainElement.style.display = "flex";
mainElement.style.flexDirection = "column";
mainElement.style.alignItems = "space-around";

h1.style.textAlign = "center";
h1.style.marginTop = "0";
h1.style.marginBottom = "20px";

imageCarousel.style.margin = "10px auto";
imageCarousel.style.display = "flex";
imageCarousel.style.flexDirection = "row";
imageCarousel.style.alignItems = "center";
imageCarousel.style.justifyContent = "center";

carouselImgFrame.style.display = "flex";
carouselImgFrame.style.flexDirection = "column";
carouselImgFrame.style.alignItems = "center";
carouselImgFrame.style.justifyContent = "center";
carouselImgFrame.style.width = "600px";

carouselImg.style.height = "400px";

const carouselNavBtn = document.querySelectorAll(".carousel-navigation-button");
carouselNavBtn.forEach((btn) => {
  btn.style.width = "50px";
  btn.style.height = "50px";
  btn.style.borderRadius = "100%";
  btn.style.border = "none";
  btn.style.fontSize = "32px";
  btn.style.margin = "-60px";
  btn.style.zIndex = "1";
  btn.style.opacity = "0.75";
});
