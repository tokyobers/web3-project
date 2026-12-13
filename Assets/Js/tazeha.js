const tazeha = async () => {
  try {
    let res = await fetch("./db.json");
    let db = await res.json();
    let data = db.tazeHa;
    let tazehaMovie = data.map((item) => {
      return `
        <div class="swiper-slide">
          <a href="#">
            <div class="relativePosition ${item.blur ? "bluritem" : ""}">

              ${
                item.blur
                  ? `
                    <div class="tazehaimg blur1">
                      <img src="${item.img}" alt="${item.name}" />
                    </div>

                    <div class="tazehaimg blur2">
                      <img src="${item.img}" alt="${item.name}" />
                    </div>

                    <div class="tazehaimg mainNotblur">
                      <img src="${item.img}" alt="${item.name}" />
                    </div>
                  `
                  : `
                    <div class="tazehaimg">
                      <img src="${item.img}" alt="${item.name}" />
                    </div>
                  `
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

                    <p class="thumbplay_description">
                      ${item.description}
                    </p>
                  </div>
                </div>
              </div>

            </div>

            <div class="titletazeha">
              <span>${item.name}</span>
            </div>
          </a>
        </div>
      `;
    });

    document
      .querySelector(".TazeHa-movie .swiper-wrapper")
      .insertAdjacentHTML("beforeend", tazehaMovie.join(""));

    var swiper = new Swiper(".TazeHa-movie", {
      slidesPerView: "auto",
      spaceBetween: 15,
      freeMode: true,
      scrollbar: {
        el: ".TazeHa-movie .swiper-scrollbar",
        hide: true,
      },
    });
  } catch (error) {
    console.log(error.message);
  }
};

export default tazeha;
