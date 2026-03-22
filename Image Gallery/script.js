// -------------------- VARIABLES --------------------
let allImages = document.querySelectorAll(".gallery img"); // ellaa images
let visibleImages = [...allImages]; // initial visible images = all
let previewBox = document.getElementById("previewBox");
let previewImg = document.getElementById("previewImg");
let currentIndex = 0;

// -------------------- FILTER FUNCTION --------------------
function filterImages(category){


visibleImages = []; // reset visible images list

    allImages.forEach(function(img){
        if(category === "all"){
            img.style.display = "block";
            visibleImages.push(img);
        }
        else if(img.classList.contains(category)){
            img.style.display = "block";
            visibleImages.push(img);
        }
        else{
            img.style.display = "none";
        }
    });
    
    // update image click events for filtered images
    updateImageClick();
}

// -------------------- IMAGE CLICK → OPEN PREVIEW --------------------
function updateImageClick(){
    visibleImages.forEach(function(img,index){
        img.onclick = function(){
            previewBox.style.display = "flex";
            previewImg.src = img.src;
            currentIndex = index; // index in visibleImages
        }
    });
}



// -------------------- INITIAL SETUP --------------------
