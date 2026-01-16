let selectedCard = null;

const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  card.addEventListener("click", function (e) {
    if (e.target.classList.contains("btn-buy")) {
      return;
    }

    if (selectedCard && selectedCard !== this) {
      selectedCard.classList.remove("selected");
    }

    this.classList.toggle("selected");

    if (this.classList.contains("selected")) {
      selectedCard = this;
    } else {
      selectedCard = null;
    }
  });
});

const buyButtons = document.querySelectorAll(".btn-buy");
const notification = document.getElementById("notification");

buyButtons.forEach((button) => {
  button.addEventListener("click", function (e) {
    e.stopPropagation();

    notification.textContent = "Pembayaran Berhasil";
    notification.classList.add("show");

    setTimeout(() => {
      notification.classList.remove("show");
    }, 3000);
  });
});
