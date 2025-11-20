var fullimgbox=document.getElementById("fullimgbox");
var fullImg=document.getElementById("fullImg");

function openFullImg(pic){
    fullimgbox.style.display="flex"
    fullImg.src=pic;
}

function closeFullImg(){
    fullimgbox.style.display="none";
}


const searchBar = document.getElementById("sbar");
const images = document.querySelectorAll(".th img"); 

function searchImages() {
    const query = searchBar.value.toLowerCase();

    images.forEach(img => {
        const id = img.id.toLowerCase();    
        const src = img.src.toLowerCase();   
        const alt = (img.alt || "").toLowerCase(); 

        const match = id.includes(query) || src.includes(query) || alt.includes(query);

        img.parentElement.style.display = match ? "" : "none"; 
    });
}

searchBar.addEventListener("input", searchImages);


{
const categoryLinks = document.querySelectorAll('.rightnag a');
const galleryImages = document.querySelectorAll('.th img');



categoryLinks.forEach(link => {
    link.addEventListener("click", (event) => {
        event.preventDefault(); 

        const category = link.dataset.cat;

        galleryImages.forEach(img => {
            const imgCat = img.id.replace(/[0-9]/g, "");

            if (imgCat === category) {
                img.parentElement.style.display = ""; 
            } else {
                img.parentElement.style.display = "none";
            }
        });
    });
});
}

