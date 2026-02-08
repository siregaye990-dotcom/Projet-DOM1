// Sélection du total
const totalPrice = document.querySelector(".total");

// Fonction pour recalculer le prix total
function updateTotal() {
  let total = 0;

  document.querySelectorAll(".card").forEach(card => {
    const priceText = card.querySelector(".unit-price").textContent;
    const price = parseInt(priceText.replace("$", ""));
    const quantity = parseInt(card.querySelector(".quantity").textContent);

    total += price * quantity;
  });

  totalPrice.textContent = total + " $";
}

// Gestion des actions pour chaque produit
document.querySelectorAll(".card").forEach(card => {
  const plusBtn = card.querySelector(".fa-plus-circle");
  const minusBtn = card.querySelector(".fa-minus-circle");
  const deleteBtn = card.querySelector(".fa-trash-alt");
  const likeBtn = card.querySelector(".fa-heart");
  const quantitySpan = card.querySelector(".quantity");

  // Bouton +
  plusBtn.addEventListener("click", () => {
    quantitySpan.textContent = parseInt(quantitySpan.textContent) + 1;
    updateTotal();
  });

  // Bouton -
  minusBtn.addEventListener("click", () => {
    let quantity = parseInt(quantitySpan.textContent);
    if (quantity > 0) {
      quantitySpan.textContent = quantity - 1;
      updateTotal();
    }
  });

  // Supprimer un article
  deleteBtn.addEventListener("click", () => {
    card.parentElement.remove(); // supprime le card-body
    updateTotal();
  });

  // Like (cœur)
  likeBtn.addEventListener("click", () => {
    likeBtn.classList.toggle("liked");
  });
});
