const container = document.querySelector("#container");

const button = document.querySelector("button");

let userValue = 0;

let hoverCount = 1;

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
                const RR = Math.floor(Math.random() * 100);
                const BB = Math.floor(Math.random() * 100);
                const GG = Math.floor(Math.random() * 100);
                div.style.backgroundColor = `#${RR}${BB}${GG}`;
                // div.classList.add("hovered");

                //for iteration making opacity increase by 10%
                if(hoverCount <= 10){
                    let opacityCounter = 1 / hoverCount;
                    // console.log(opacityCounter);
                    div.style.opacity = `${opacityCounter}`;
                }else{
                    div.style.opacity = 0.1;
                }
                hoverCount++;
            });
        }
    } else {
        alert("The number exceeds 100");
    }
})




