document.addEventListener("DOMContentLoaded", () => {
  let slider = document.querySelector(".posterSlider");
  let cards = document.querySelectorAll(".posterSlider .card1");
  let balls = document.querySelectorAll(
    ".pagonation-posterslider .roundedBall",
  );

  function changeBall() {
    let index = 0;
    let minDistance = Infinity;

    cards.forEach((card, i) => {
      let distance = Math.abs(
        card.getBoundingClientRect().left +
          card.offsetWidth / 2 -
          (slider.getBoundingClientRect().left + slider.clientWidth / 2),
      );

      if (distance < minDistance) {
        minDistance = distance;
        index = i;
      }
    });

    balls.forEach((ball, i) => {
      ball.classList.toggle("active", i === index);
    });
  }

  slider.addEventListener("scroll", changeBall);

  changeBall();
});
