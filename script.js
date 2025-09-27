const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.querySelector('.navbar');
const sections = document.querySelectorAll('.section');

// Toggle menu on mobile
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Smooth scroll highlight and navbar animation
window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - sectionHeight / 3) {
            current = section.getAttribute('id');
        }

        // Section fade-in animation
        if (scrollY + window.innerHeight >= sectionTop + 100) {
            section.classList.add('show');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });

    // Navbar shadow
    if (scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});


// Hero Slider


const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");

// klik hero section untuk zoom
document.querySelector(".hero").onclick = function() {
  modal.style.display = "block";
}

document.getElementsByClassName("close")[0].onclick = function() {
  modal.style.display = "none";
}

window.onclick = function(event) {
  if(event.target == modal){
    modal.style.display = "none";
  }
}








 const galeri = document.getElementById("galleryScrollX");
    let drag = false;
    let startX;
    let scrollPos;

    galeri.addEventListener("mousedown", (e) => {
      drag = true;
      startX = e.pageX - galeri.offsetLeft;
      scrollPos = galeri.scrollLeft;
    });

    galeri.addEventListener("mouseleave", () => {
      drag = false;
    });

    galeri.addEventListener("mouseup", () => {
      drag = false;
    });

    galeri.addEventListener("mousemove", (e) => {
      if (!drag) return;
      e.preventDefault();
      const x = e.pageX - galeri.offsetLeft; // variabel x
      const geser = (x - startX) * 2;
      galeri.scrollLeft = scrollPos - geser;
    });



 // unik: westFooterForm handling + year + back-to-top
  (function(){
    const form = document.getElementById('westFooterForm');
    const email = document.getElementById('westFooterEmail');
    const yearEl = document.getElementById('westYear');
    const back = document.getElementById('westBackTop');

    // set tahun otomatis
    yearEl.textContent = new Date().getFullYear();

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      // sederhana: hanya notifikasi visual (ganti dengan AJAX bila perlu)
      if (!email.value) {
        alert('Masukkan email dulu ya.');
        return;
      }
      alert('Terima kasih! Email ' + email.value + ' sudah dicatat.');
      email.value = '';
    });

    // back-to-top
    back.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // show/hide back-to-top saat scroll (optional)
    const toggleBack = () => {
      if (window.scrollY > 300) back.style.opacity = '1';
      else back.style.opacity = '0.0';
    };
    back.style.opacity = '0.0';
    window.addEventListener('scroll', toggleBack);
  })();