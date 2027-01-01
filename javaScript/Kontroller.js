// Hämtar referenser till formuläret och feedback. Formfeedback används för att visa meddelandet till användaren.
const form = document.querySelector("#contact");
const formFeedback = document.querySelector("[data-js-target='form-feedback']");

form.addEventListener("focusout", (event) => {
  const field = event.target;

  // Kontrollerar om fältet du "fokuserade ur" är tomt
  if (field.value.trim() === "") {
    formFeedback.textContent =
      "Vänligen fyll i alla fält innan du skickar ditt meddelande.";
    return;
  }

  // Kontrollerar om fältet är giltigt vid epostfältet.
  if (!field.checkValidity()) {
    formFeedback.textContent = "Vänligen fyll i en giltig e-post.";
    return;
  }
  // Om fältet är korrekt, dvs inte tomt och är giltigt, tar vi bort felmeddelanden.
  formFeedback.textContent = "";
});
