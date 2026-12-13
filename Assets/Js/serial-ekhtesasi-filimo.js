const ekhtesasiFilimo = async () => {
  try {
    let res = await fetch("./db.json");
    let db = await res.json();
    let data = db["ekhtesasi-filimo"];
    let list = data.map((item) => {
      return `

<div class="swiper-slide">
          <a href="#" class="posters">
            <div>

              <span class="photo-poster">
                <img src="${item.img}" alt="">
              </span>

              ${
                item.online
                  ? `
                    <div class="topside-ekhtesasi-filimo">
                      <div class="onlineEkran">
                        <div><span>اکران آنلاین</span></div>
                      </div>
                    </div>
                  `
                  : ""
              }

${
  item.gosh || item.select
    ? `
      <div class="topside-ekhtesasi-filimo">
        <div>
          ${
            item.gosh
              ? `
                <div class="gooshSvg">
                  <img src="${item.goshImg}" alt="">
                </div>
              `
              : ""
          }

          ${
            item.select
              ? `
                <div class="selectSvg">
                  <img src="${item.selectImg}" alt="">
                </div>
              `
              : ""
          }
        </div>
      </div>
    `
    : ""
}
              <div class="titleOfMovies">
                ${
                  item.ekhtesasi
                    ? `
                      <div class="filimo-logo">
                        <img src="${item.logolink}" alt="">
                        <span>اختصاصی</span>
                      </div>
                    `
                    : ""
                }
              </div>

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

                    <p class="thumbplay_name">${item.name}</p>

                    <p class="thumbplay_description">
                      ${item.description}
                    </p>

                  </div>
                </div>
              </div>

            </div>
          </a>
        </div>
      `;
    });
    document
      .querySelector(".s-filimoSwiper .swiper-wrapper")
      .insertAdjacentHTML("beforeend", list.join(""));
    var swiper = new Swiper(".s-filimoSwiper", {
      slidesPerView: "auto",
      spaceBetween: 25,
      freeMode: true,
      scrollbar: {
        el: ".swiper-scrollbar",
        hide: true,
      },
    });
  } catch (error) {
    console.log(error.message);
  }
};

export default ekhtesasiFilimo;
