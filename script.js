// Exemplo: efeito de hover no botão "Inscrever-se"
document.addEventListener("DOMContentLoaded", () => {
  const headerImg = document.querySelector(".channel-header img");

  headerImg.addEventListener("mouseover", () => {
    headerImg.style.opacity = "0.95";
  });

  headerImg.addEventListener("mouseout", () => {
    headerImg.style.opacity = "1";
  });
});
// Interação básica: alert no botão inscrever-se
document.addEventListener("DOMContentLoaded", () => {
  const subscribeBtn = document.querySelector(".subscribe");

  subscribeBtn.addEventListener("click", () => {
    alert("Você se inscreveu no canal!");
  });
});
