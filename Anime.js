

let menuBtn = document.querySelector('#menu-bar');
let CloseBtn = document.querySelector('#close-btn');
let SlideBar = document.querySelector('.slide-bar');
let NavBar = document.querySelector('.slide-bar .navbar');

menuBtn.onclick = () => {
    SlideBar.classList.add('active');
}

CloseBtn.onclick = () => {
    SlideBar.classList.remove('active');
}

window.onclick = (e) => {
    if(!NavBar.contains(e.target) && e.target !== menuBtn){
        SlideBar.classList.remove('active');
    }
}
