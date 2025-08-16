const container = document.querySelector("#container");

const button = document.querySelector("button");

let userValue = 0;

button.addEventListener('click', () => {
    container.textContent = "";
    userValue = prompt("Enter the number of squares you want number should be less than 100");
    const squareSize = 500 / userValue;
    if (userValue <= 100) {
        for (let i = 1; i <= userValue * userValue; i++) {
            const div = document.createElement("div");
            // div.textContent = i;
            div.style.width = `${squareSize}px`;
            div.style.height = `${squareSize}px`;
            div.classList.add("beforeHover");
            container.appendChild(div);
            // console.log(div);
            div.addEventListener('mouseover', () => {
                div.classList.add("hovered");
            })
        }
    } else {
        alert("The number exceeds 100");
    }
})




