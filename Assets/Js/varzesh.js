const Varzesh = async () => {
  try {
    let res = await fetch("./db.json");
    let db = await res.json();
    let data = db.varzesh;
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
                <div class="bottomboxinfo">
                  <div>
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
      .querySelector(".varzesh .swiper-wrapper")
      .insertAdjacentHTML("beforeend", hot.join(""));

    var swiper = new Swiper(".varzesh", {
      slidesPerView: "auto",
      spaceBetween: 15,
      freeMode: true,
      scrollbar: {
        el: ".varzesh .swiper-scrollbar",
        hide: true,
      },
    });
  } catch (error) {
    console.log(error.message);
  }
};

export default Varzesh;
