document.addEventListener("click", function (e) {
  const button = e.target.closest(".ask-btn");

  if (!button) return;

  e.preventDefault();

  const card = button.closest(".product-card");

  if (!card) return;

  const product = {
    name: card.querySelector("h3")?.textContent.trim() || "",
    price: card.querySelector(".price")?.textContent.trim() || "",
    image: new URL(
      card.querySelector(".product-image img").getAttribute("src"),
      window.location.href,
    ).href,
    category: card.querySelector(".product-category")?.textContent.trim() || "",
  };

  sessionStorage.setItem("zadOrderProduct", JSON.stringify(product));

  window.location.href = "../checkout.html";
});
