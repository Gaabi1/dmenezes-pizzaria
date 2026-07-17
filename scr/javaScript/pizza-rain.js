const pizzaContainer = document.querySelector("#pizza-rain");

const pizzaImage = "scr/image/fatia.png";

function createPizzaSlice() {

    const pizza = document.createElement("img");

    pizza.src = pizzaImage;
    pizza.classList.add("pizza-piece");

    pizzaContainer.appendChild(pizza);

    gsap.set(pizza, {
        x: Math.random() * window.innerWidth,
        y: -100,
        rotationX: Math.random() * 360,
        rotationY: Math.random() * 360,
        rotationZ: Math.random() * 360,
        scale: Math.random() * 0.5 + 0.7
    });


    gsap.to(pizza, {

        y: window.innerHeight + 150,

        rotationX: "+=" + Math.random() * 720,
        rotationY: "+=" + Math.random() * 720,
        rotationZ: "+=" + Math.random() * 720,

        x: "+=" + (Math.random() * 200 - 100),

        duration: Math.random() * 5 + 5,

        ease: "none",

        onComplete(){
            pizza.remove();
        }

    });

}


setInterval(createPizzaSlice, 400);