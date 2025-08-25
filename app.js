
let left = document.querySelector('.left')
let right = document.querySelector('.right')
let images = document.querySelectorAll('.photo')
let nol = 0
let nol1 = 0
let kinomenu = document.querySelector('.kinoul')
let kino = document.querySelector('.btn')
let yil = document.querySelector('.yil')
let janr = document.querySelector('.janr')
let div = document.querySelectorAll('.bir')
let carouselW = document.querySelector('.nav2')

kino.addEventListener('click', () => {
    kinomenu.classList.toggle('n')

})

janr.addEventListener('click', () => {
    kinomenu.classList.toggle('n')

})
yil.addEventListener('click', () => {
    kinomenu.classList.toggle('n')

})

// carusel 5 soniyada 
setInterval(() => {
    nol++
    images.forEach(function (photo) {
        if (nol > images.length - 1) {
            nol = 0;
        }
        photo.style.transform = `translateX(-${nol * 1190}px)`;
    });
}, 5000);
// carusel 5 soniyada 

// carusel click
right.addEventListener("click", function () {
    nol++;

    images.forEach(function (photo) {
        if (nol > images.length - 1) {
            nol = 0;
        }
        photo.style.transform = `translateX(-${nol * 1190}px)`;
    });
});



left.addEventListener("click", function () {
nol--;

    images.forEach(function (photo) {
        if (nol < 0) {
            nol = images.length - 1;
        }
        photo.style.transform = `translateX(-${nol * 1190}px)`;
    });
});
// carusel click


// 2 carusel mouse
let active;

carouselW.addEventListener("mousedown", function () {
    nol1++;
    active = "ishla";
});

carouselW.addEventListener("mouseup", function () {
    active = null;
});

carouselW.addEventListener("mousemove", function (e) {
    if (nol1 > images.length - 1) {
        nol1 = 0;
    }
    div.forEach(function (aa) {
        if (active == "ishla") {
            aa.style.transform = `translateX(-${nol1 * 500}px)`;
        }
    });
});

let nol3 = 0
let photoweb = document.querySelectorAll('.photoweb')
let right2 = document.querySelector('.right2')
let left2 = document.querySelector('.left2')

right2.addEventListener("click", function () {
    nol3++;

    photoweb.forEach(function (photowe) {
        if (nol3 > images.length - 1) {
            nol3 = 0;
        }
        photowe.style.transform = `translateX(-${nol3 * 210}px)`;
    });
});

left2.addEventListener("click", function () {
    nol3--;

    photoweb.forEach(function (photowe) {
        if (nol3 > images.length - 1) {
            nol3 = 0;
        }
        photowe.style.transform = `translateX(-${nol3 * 210}px)`;
    });
});
let nol4 = 0
let photoweb1 = document.querySelectorAll('.photoweb1')
let right3 = document.querySelector('.right3')
let left3 = document.querySelector('.left3')



right3.addEventListener("click", function () {
    nol4++;

    photoweb1.forEach(function (photowe1) {
        if (nol4 > images.length - 1) {
            nol4 = 0;
        }
        photowe1.style.transform = `translateX(-${nol4 * 210}px)`;
    });
});

left3.addEventListener("click", function () {
    nol4--;

    photoweb1.forEach(function (photowe1) {
        photowe1.style.transform = `translateX(-${nol4 * 210}px)`;
    });
});
let nol5 = 0
let photoweb4 = document.querySelectorAll('.photoweb4')
let right4 = document.querySelector('.right4')
let left4 = document.querySelector('.left4')


right4.addEventListener("click", function () {
    nol5++;

    photoweb4.forEach(function (photowe4) {
        if (nol5 > images.length - 1) {
            nol5 = 0;
        }
        photowe4.style.transform = `translateX(-${nol5 * 210}px)`;
    });
});

left4.addEventListener("click", function () {
    nol5--;

    photoweb4.forEach(function (photowe4) {
        photowe4.style.transform = `translateX(-${nol5 * 210}px)`;
    });
});


let mphoto = document.querySelectorAll('.mphoto')
let left7 = document.querySelector('.left7')
let right7 = document.querySelector('.right7')
let nol7 = 0
right7.addEventListener("click", function () {
    nol7++;

    mphoto.forEach(function (photowe7) {
        if (nol7 > mphoto.length - 1) {
            nol7 = 0;
        }
        photowe7.style.transform = `translateX(-${nol7 * 429}px)`;
    });
});

left7.addEventListener("click", function () {
    nol7--;

    mphoto.forEach(function (photowe7) {
        if (nol7 > mphoto.length - 1) {
            nol7 = 0;
        }
        photowe7.style.transform = `translateX(-${nol7 * 429}px)`;
    });
});