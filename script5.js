document.addEventListener("DOMContentLoaded", () => {
  // ======= BALLOONS (wish.html) =======
  const container = document.querySelector('.balloons');
  if (container) {
    for (let i = 0; i < 20; i++) {
      const balloon = document.createElement('div');
      balloon.style.left = Math.random() * 100 + '%';
      balloon.style.animationDuration = 5 + Math.random() * 5 + 's';
      balloon.style.background = `hsl(${Math.random() * 360}, 80%, 70%)`;
      container.appendChild(balloon);
    }
  }

  // ======= MUSIC (wish.html) =======
  const song = document.getElementById("bdaySong");
  if (song) {
    document.body.addEventListener("click", () => {
      song.play();
    }, { once: true });
  }

  window.addEventListener("load", function() {
    const audio = document.getElementById("birthdaySong");
    audio.play();
});


  // ======= NEXT BUTTON TO PHOTOS PAGE (wish.html) =======
  const nextBtn = document.getElementById("nextBtn");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      window.location.href = "photos.html";
    });
  }

  // ======= PHOTO GALLERY SLIDESHOW (photos.html) =======
  const images = document.querySelectorAll('.gallery img');
  if (images.length > 0) {
    let current = 0;

    const showImage = (index) => {
      images.forEach((img, i) => {
        img.classList.toggle('active', i === index);
      });
    };

    document.getElementById('nextBtn')?.addEventListener('click', () => {
      current = (current + 1) % images.length;
      showImage(current);
    });

    document.getElementById('prevBtn')?.addEventListener('click', () => {
      current = (current - 1 + images.length) % images.length;
      showImage(current);
    });

    setInterval(() => {
      current = (current + 1) % images.length;
      showImage(current);
    }, 3000);
  }
});
