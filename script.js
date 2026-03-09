// simple sticky header

window.addEventListener("scroll", function(){

let navbar = document.getElementById("navbar")

if(window.scrollY > 150){

navbar.classList.add("sticky")

}else{

navbar.classList.remove("sticky")

}

})


// basic carousel scrolling

let track = document.querySelector(".carousel-track")
let nextBtn = document.querySelector(".next")
let prevBtn = document.querySelector(".prev")

let scrollAmount = 0

nextBtn.addEventListener("click", function(){

scrollAmount += 220

track.scrollTo({
left: scrollAmount,
behavior: "smooth"
})

})


prevBtn.addEventListener("click", function(){

scrollAmount -= 220

track.scrollTo({
left: scrollAmount,
behavior: "smooth"
})

})