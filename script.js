const hemoglobinButtons = document.querySelectorAll(".hemoglobin-types button");

for (let i = 0; i < hemoglobinButtons.length; i++) {
    hemoglobinButtons[i].onclick = function ()  {
        const selectedType = hemoglobinButtons[i].textContent;
console.log(selectedType);
    }

}