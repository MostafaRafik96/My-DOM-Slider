let lightCOntainer = document.querySelector(".light-container");
let imgList = document.querySelectorAll(".item img");
let closeBtn = document.getElementById("close");
let currentSrc;
let box = document.getElementById("box");
let nextBtn = document.getElementById("next");
let prevBtn = document.getElementById("prev");
let index;

for (let i = 0; i < imgList.length; i++) {
  imgList[i].addEventListener("click", function (e) {
    lightCOntainer.classList.remove("d-none");
    currentSrc = e.target.getAttribute("src");
    index = i;
    //console.log(i);
    box.style.backgroundImage = `url(../${currentSrc})`;
  });
}

closeBtn.addEventListener("click", function () {
  closeSlider();
});

nextBtn.addEventListener("click", function () {
  slider(1)
});

prevBtn.addEventListener("click", function () {
 slider(-1)
});

document.addEventListener("keydown",function(e){
 
    if(!lightCOntainer.classList.contains("d-none")){
   // console.log(e)
if(e.key==="ArrowRight")
{
    slider(1)
}
else if(e.key==="ArrowLeft")
{
    slider(-1)
}
else if(e.key==="Escape"){
    closeSlider()
}
    }
})


document.addEventListener("click",function(e){
    console.log(e.target)
    if(e.target === lightCOntainer){
        closeSlider()
    }
})








function closeSlider() {
  lightCOntainer.classList.add("d-none");
}


function slider(step){
index+=step
  if (index < 0) {
    index = imgList.length - 1;
  }
  else   if (index === imgList.length) {
    index = 0;
  }
  let nowSrc = imgList[index].getAttribute("src");
 // console.log(nowSrc);

  box.style.backgroundImage = `url(/${nowSrc})`;
}

