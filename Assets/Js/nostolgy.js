const Nostolgy = async () => {
  try {
    let res = await fetch("./db.json");
    let db = await res.json();
    let data = db.nostolgy;
    let hot = data.map((item) => {
      return `
        <div class="swiper-slide">
          <a href="#">
            <div class="relativePosition">

              <div class="hotmoviesimg">
                <img src="${item.img}" alt="${item.name}" />
              </div>

              <div class="hideinfo">
                <div class="bottomboxinfo">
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

                    <p class="thumbplay_name">
                      ${item.title || item.name}
                    </p>

                    <p class="thumbplay_description">
                      ${item.description || ""}
                    </p>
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
      .querySelector(".nostolgy .swiper-wrapper")
      .insertAdjacentHTML("beforeend", hot.join(""));

    var swiper = new Swiper(".nostolgy", {
      slidesPerView: "auto",
      spaceBetween: 15,
      freeMode: true,
      scrollbar: {
        el: ".nostolgy .swiper-scrollbar",
        hide: true,
      },
    });
  } catch (error) {
    console.log(error.message);
  }
};

export default Nostolgy;
