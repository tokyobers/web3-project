const firstsliderDesktop = async () => {
  try {
    let res = await fetch("./db.json");
    let db = await res.json();
    let data = db.firstsliderDesktop;

    let slide = data.map((item) => {
      return `
    <div class="swiper-slide sections-slider">

      <img src="${item.img1}" alt="${item.alt1}">

      <div class="main-informations1 ${item.mainClass1}">

        <div class="top-info1 ${item.topClass1}">

          <div class="movieLOGO ${item.logoClass1}">
            <img src="${item.logo1}" alt="">
          </div>

          <div class="middle-info1">

            ${
              item.ekhtesasi1
                ? `
                  <div class="filimo-ekhtesasi">
                    <img src="./Assets/Svg/Home/لوگو اختصاصی فیلیمو.svg" alt="">
                    <span>اختصاصی</span>
                  </div>
                `
                : ""
            }

            ${
              item.schedule1
                ? `
                  <div class="play-time ${item.scheduleClass1}">
                    <img src="./Assets/Svg/Home/calendersvg.svg" alt="">
                    <span>${item.schedule1}</span>
                  </div>
                `
                : ""
            }

          </div>
        </div>

        <div class="bottom-info1">
          <div>
            <a href="#">
              <img src="${item.buttonIcon1}" alt="">
              <div>${item.buttonText1}</div>
            </a>
          </div>

          <p>${item.description1}</p>
        </div>

      </div>
    </div>
    `;
    });

    document
      .querySelector(".firstSliders-desktop .swiper-wrapper")
      .insertAdjacentHTML("beforeend", slide.join(""));

    var swiper = new Swiper(".firstSliders-desktop", {
      slidesPerView: 1,
      spaceBetween: 0,
      loop: true,
      pagination: {
        el: ".firstSliders-desktop .swiper-pagination",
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

export default firstsliderDesktop;
