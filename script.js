const form = document.querySelector(".booking-form");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = form.querySelector("button");
  const originalText = button.textContent;
  const date = form.elements["booking-date"].value;
  const arrivalTime = form.elements["arrival-time"].value;
  const arrivalLabel = date && arrivalTime ? ` ${date} ${arrivalTime}` : "";

  button.textContent = "预约已提交" + arrivalLabel;
  button.disabled = true;

  window.setTimeout(() => {
    button.textContent = originalText;
    button.disabled = false;
    form.reset();
  }, 1800);
});
