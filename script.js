function selectPlan(plan) {
  const cards = document.querySelectorAll(".card");
  const radios = document.querySelectorAll("input[type=radio]");

  cards.forEach((card, index) => {
    card.classList.remove("active");
    radios[index].checked = false;
  });

  cards[plan - 1].classList.add("active");
  radios[plan - 1].checked = true;
}
