const backToTop = document.querySelector(".back-to-top");
      const videos = document.querySelectorAll("video");

      window.addEventListener("scroll", () => {
        backToTop.classList.toggle("is-visible", window.scrollY > 500);
      });

      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      videos.forEach((video) => {
        video.addEventListener("play", () => {
          videos.forEach((otherVideo) => {
            if (otherVideo !== video) {
              otherVideo.pause();
            }
          });
        });
      });
