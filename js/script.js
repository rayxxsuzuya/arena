const openMenu = document.querySelector('.main-global__right .panel__menu:not(.close)');
const openMenu2 = document.querySelector('.header .panel__menu:not(.close)');
const closeMenu = document.querySelector('.panel__menu.close');
const headerMobile = document.querySelector('.header-mobile');

if (openMenu) {
  openMenu.addEventListener('click', () => {
    headerMobile.classList.add('open');
  });
}

if (openMenu2) {
  openMenu2.addEventListener('click', () => {
    headerMobile.classList.add('open');
  });
}

if (closeMenu) {
  closeMenu.addEventListener('click', () => {
    headerMobile.classList.remove('open');
  });
}

const heroSlider = new Swiper('.hero__slider', {
  loop: true,
  slidesPerView: 1,

  pagination: {
    el: '.hero .swiper-pagination',
  },
});

const aboutSlider = new Swiper('.about__slider', {
  slidesPerView: 1,

  pagination: {
    el: '.about__gallery .swiper-pagination',
  },

  navigation: {
    nextEl: '.about__gallery .partners__button.next',
    prevEl: '.about__gallery .partners__button.prev',
  },
});

const partnersSlider = new Swiper('.partners__slider', {
  slidesPerView: 'auto',

  navigation: {
    nextEl: '.partners__button.next',
    prevEl: '.partners__button.prev',
  },
  breakpoints: {
    1: {
      slidesPerView: 2,
    },
    601: {
      slidesPerView: 'auto',
    },
  },
});

const video = document.querySelector('video.about__play');

if (video) {
  video.addEventListener('click', () => {
    if (!video.hasAttribute('controls')) {
      video.setAttribute('controls', '');
    }
  });
}

const upButton = document.querySelector('.up-button');

if (upButton) {
  upButton.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

var acc = document.getElementsByClassName("accordion");
for (let i = 0; i < acc.length; i++) {
    acc[i].addEventListener("click", function() {
        this.classList.toggle("active");
        var panel = this.nextElementSibling;
        if (panel.style.maxHeight) {
            panel.style.maxHeight = null;
        } else {
            panel.style.maxHeight = panel.scrollHeight + "px";
        }
    });
}

if (acc.length > 0) {
  acc[0].click();
}