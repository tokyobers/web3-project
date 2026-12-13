const firstslider = async () => {
  try {
    let res = await fetch("./db.json");
    let db = await res.json();
    let data = db.firstslider;
    let slide = data.map((item) => {
      return `
    <div class="swiper-slide sections-slider">

      <img src="${item.img}" alt="${item.alt}">

      <div class="main-informations1 ${item.mainClass}">

        <div class="top-info1 ${item.topClass}">

          <div class="movieLOGO ${item.logoClass}">
            <img src="${item.logo}" alt="">
          </div>

          <div class="middle-info1">

            ${
              item.ekhtesasi
                ? `
                  <div class="filimo-ekhtesasi">
                    <img src="./Assets/Svg/Home/لوگو اختصاصی فیلیمو.svg" alt="">
                    <span>اختصاصی</span>
                  </div>
                `
                : ""
            }

            ${
              item.schedule
                ? `
                  <div class="play-time ${item.scheduleClass}">
                    <img src="./Assets/Svg/Home/calendersvg.svg" alt="">
                    <span>${item.schedule}</span>
                  </div>
                `
                : ""
            }

          </div>
        </div>

        <div class="bottom-info1">
          <div>
            <a href="#">
              <img src="${item.buttonIcon}" alt="">
              <div>${item.buttonText}</div>
            </a>
          </div>

          <p>${item.description}</p>
        </div>

      </div>
    </div>
    `;
    });
    document
      .querySelector(".swiper-wrapper")
      .insertAdjacentHTML("beforeend", slide.join(""));
    var swiper = new Swiper(".firstSliders", {
      slidesPerView: 1,
      spaceBetween: 0,
      loop: true,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
    });
  } catch (error) {
    console.log(error.message);
  }
};

export default firstslider;
