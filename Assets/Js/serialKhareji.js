const serialKhareji = async () => {
  try {
    let res = await fetch("./db.json");
    let db = await res.json();
    let data = db.serialKhareji;
    let hot = data.map((item) => {
      return `
        <div class="swiper-slide">
          <a href="#">
            <div class="relativePosition ${item.blur ? "bluritem" : ""}">

              <div class="hotmoviesimg ${item.blur ? "blur1" : ""}">
                <img src="${item.img}" alt="${item.name}" />
              </div>

              ${
                item.blur
                  ? `
                    <div class="hotmoviesimg blur2">
                      <img src="${item.img}" alt="" />
                    </div>

                    <div class="hotmoviesimg mainNotblur">
                      <img src="${item.img}" alt="${item.name}" />
                    </div>
                  `
                  : ""
              }

              <div class="hideinfo">
                <div class="bottomboxinfo ${item.infoClass || ""}">
                  <div>
                    ${
                      item.likes || item.imdb
                        ? `
                          <div class="imdbmovie">
                            ${
                              item.likes
                                ? `
                                  <div class="likesMovies">
                                    <img src="${item.likesImg}" alt="">
                                    <span>${item.likes}</span>
                                  </div>
                                `
                                : ""
                            }

                            ${
                              item.imdb
                                ? `
                                  <div class="imdbBox">
                                    <img src="${item.imdbImg}" alt="">
                                    <span>${item.imdb}</span>
                                  </div>
                                `
                                : ""
                            }
                          </div>
                        `
                        : ""
                    }

                    <p class="thumbplay_name">${item.title}</p>
                    <p class="thumbplay_description">${item.description}</p>
                  </div>
                </div>
              </div>

            </div>

            <div class="titlehotmovies">
              <span>${item.name}</span>
            </div>
          </a>
        </div>
      `;
    });

    document
      .querySelector(".serialKhareji .swiper-wrapper")
      .insertAdjacentHTML("beforeend", hot.join(""));

    var swiper = new Swiper(".serialKhareji", {
      slidesPerView: "auto",
      spaceBetween: 15,
      freeMode: true,
      scrollbar: {
        el: ".serialKhareji .swiper-scrollbar",
        hide: true,
      },
    });
  } catch (error) {
    console.log(error.message);
  }
};

export default serialKhareji;
