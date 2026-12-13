const redblackTurkish = async () => {
  try {
    let res = await fetch("./db.json");
    let db = await res.json();
    let data = db.redblackTurkish;
    let redblack = data.map((item) => {
      return `
                    <div class="swiper-slide">
              <a href="#" class="posters">
                <div>
                  <span class="photo-poster"
                    ><img src="${item.img}" alt="${item.alt}"
                  /></span>
                </div>
              </a>
            </div>

        `;
    });
    document
      .querySelector(".redblackTurkish .swiper-wrapper")
      .insertAdjacentHTML("beforeend", redblack.join(""));
    var swiper = new Swiper(".redblackTurkish", {
      slidesPerView: "auto",
      spaceBetween: 15,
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
export default redblackTurkish;
