const mainImage =
document.getElementById("mainImage");

const thumbnails =
document.querySelectorAll(".thumb");

const images = [

  "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200",

  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200",

  "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?q=80&w=1200",

  "https://images.unsplash.com/photo-1590650153855-d9e808231d41?q=80&w=1200",

  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200"

];

let currentIndex = 0;

/* THUMBNAIL CLICK */

thumbnails.forEach((thumb, index) => {

  thumb.addEventListener("click", () => {

    mainImage.src = thumb.src;

    currentIndex = index;

    removeActive();

    thumb.classList.add("active");

  });

});

/* REMOVE ACTIVE */

function removeActive() {

  thumbnails.forEach((thumb) => {

    thumb.classList.remove("active");

  });

}

/* NEXT BUTTON */

document.querySelector(".right-arrow")
.addEventListener("click", () => {

  currentIndex++;

  if (currentIndex >= images.length) {
    currentIndex = 0;
  }

  updateImage();

});

/* PREVIOUS BUTTON */

document.querySelector(".left-arrow")
.addEventListener("click", () => {

  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = images.length - 1;
  }

  updateImage();

});

/* UPDATE IMAGE */

function updateImage() {

  mainImage.src = images[currentIndex];

  removeActive();

  thumbnails[currentIndex]
  .classList.add("active");

}

/* FAQ */

const questions =
document.querySelectorAll(".question");

questions.forEach((question)=>{

    question.addEventListener("click",()=>{

        const answer =
        question.nextElementSibling;

        if(answer.style.display === "block"){
            answer.style.display = "none";
        }
        else{
            answer.style.display = "block";
        }

    });

});