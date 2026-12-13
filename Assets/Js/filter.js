document.addEventListener("DOMContentLoaded", () => {
  let mainButton = document.querySelector(".accordion-btn-main");
  let filterBody = document.getElementById("accBody");

  if (mainButton && filterBody) {
    mainButton.classList.add("closed");

    mainButton.addEventListener("click", () => {
      filterBody.classList.toggle("active");
      mainButton.classList.toggle("closed");
    });
  }

  let overlay = document.getElementById("bottomSheetOverlay");
  let filterButtons = document.querySelectorAll(".accordion-header");
  let closeButtons = document.querySelectorAll(".close-sheet-btn");
  let sheets = document.querySelectorAll(".bottom-sheet");

  function closeSheets() {
    sheets.forEach((sheet) => {
      sheet.classList.remove("active");
    });

    if (overlay) {
      overlay.classList.remove("active");
    }

    document.body.style.overflow = "";
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();

      let sheetId = button.getAttribute("data-sheet");
      let selectedSheet = document.getElementById(sheetId);

      if (selectedSheet) {
        sheets.forEach((sheet) => {
          sheet.classList.remove("active");
        });

        selectedSheet.classList.add("active");

        if (overlay) {
          overlay.classList.add("active");
        }

        document.body.style.overflow = "hidden";
      }
    });
  });

  closeButtons.forEach((button) => {
    button.addEventListener("click", closeSheets);
  });

  if (overlay) {
    overlay.addEventListener("click", closeSheets);
  }

  let dateButtons = document.querySelectorAll(".dropdown-title-btn-main");

  let shamsiDate = document.querySelector(".date.shamsi");
  let miladiDate = document.querySelector(".date.miladi");
  let minLabel = document.querySelector(".label-min");
  let maxLabel = document.querySelector(".label-max");

  if (dateButtons.length && shamsiDate && miladiDate && minLabel && maxLabel) {
    dateButtons.forEach((button, index) => {
      button.addEventListener("click", () => {
        dateButtons.forEach((item) => {
          item.classList.remove("active");
        });

        button.classList.add("active");

        let isShamsi = index === 0;

        shamsiDate.classList.toggle("active", isShamsi);
        miladiDate.classList.toggle("active", !isShamsi);

        minLabel.textContent = isShamsi ? 1292 : 1914;
        maxLabel.textContent = isShamsi ? 1405 : 2026;
      });
    });
  }
});
