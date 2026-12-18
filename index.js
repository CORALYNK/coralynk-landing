const flashLightContainers = document.querySelectorAll(".flash-light-container");

flashLightContainers.forEach((container) => {

    const flashLight = container.querySelector(".flash-light-mask");

    container.addEventListener("mousemove", (event) => {
    
        const rect = container.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        console.log(flashLight);

        flashLight.style.setProperty("--x", `${x}px`);
        flashLight.style.setProperty("--y", `${y}px`);

    });
});
