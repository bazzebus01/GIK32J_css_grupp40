
const action = {
    'submit-form' (button, event) {

        //vart man skriver ut meddelandet på sidan.
        const formContent = document.querySelector('[data-js-target="form-feedback"]');

        //kontrollerar om alla fält har något innehåll.
        for(const Id of button.dataset.requiredFields.split(',')) {
            const inputField = document.getElementById(Id.trim());
            if (inputField.value.trim() === '') {
                formContent.textContent = 'Vänligen fyll i alla fält innan du skickar ditt meddelande.';
                console.log("Ett eller flera fält saknar innehåll, meddelande skickas till sidan")
                event.preventDefault();
                return;
            }
            
            //använder HTML 5 validering för att kolla om innehållet är korrekt, exempelvis epost.
            if(!inputField.checkValidity()) {
                formContent.textContent = 'Vänligen fyll i en giltig epost-adress innan du skickar ditt meddelande.';
                console.log("Ett eller flera fält har felaktigt innehåll, meddelande skickas till sidan");
                event.preventDefault();
                return;
            }
        }


    }
}


document.addEventListener('click', (event) => {

    // Letar uppåt från det man klickade
    const button = event.target.closest('[data-js-action="submit-form"]');

    // inte knapp -> return
    if (!button) return;

    const submitForm = button.dataset.jsAction;

    // kör funktionen
    action[submitForm](button, event);


});