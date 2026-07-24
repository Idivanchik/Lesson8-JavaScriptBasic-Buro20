let crosswalk = {
    modal: document.querySelector(".modal"),
    container: document.querySelector(".container"),
    form: document.querySelector(".modal__form"),
    whiteBlocks: document.querySelectorAll(".white-block"),
    traffic_light: document.querySelector(".traffic_light"),
    send_button: document.querySelector(".send_button"),
    cross: document.querySelector(".modal__header > img"),
    green: document.querySelector("#green"),
    road: document.querySelector(".road"),
    go_button: document.querySelector(".go_button"),

    changeTheLight(block) {
        block.classList.toggle("active");
        if (block.id == "red") {
            block.nextElementSibling.classList.toggle("active");
        } else {
            block.previousElementSibling.classList.toggle("active");
        }
    },

    activate() {
        this.container.classList.add("modal_active");
        this.modal.classList.add("modal_active");
        this.send_button.removeAttribute("disabled");
    },

    deactivate() {
        this.container.classList.remove("modal_active");
        this.modal.classList.remove("modal_active");
        this.send_button.setAttribute("disabled", "");
    },

    checkGreenLight() {
        let isGreenActive = this.green.classList.contains("active");
        if (isGreenActive) {
            this.activate();
        } else {
            let roadBlibking = setInterval(() => {this.road.classList.toggle("red")}, 300);
            setTimeout(() => {clearInterval(roadBlibking)}, 2000);
        }
    },

    submitDirection() {
        event.preventDefault();
        let formData = new FormData(this.form);
        let direction = formData.get("direction");
        if (direction == null) {
            confirm("Направление не выбрано.");
        } else {
            for (let whiteBlockIndex = 0; whiteBlockIndex < this.whiteBlocks.length; whiteBlockIndex++) {
                let img = document.createElement("img");
                img.src = "arrow.svg";
                img.style.height = "50px";
                img.style.display = "flex";
                img.style.margin = "0 auto";
                if (direction == 1) {
                    img.style.transform = "rotate(180deg)";
                }
                this.whiteBlocks[whiteBlockIndex].innerHTML = "";
                this.whiteBlocks[whiteBlockIndex].append(img);
            }
            this.deactivate();
        }
    },

    main() {
        this.traffic_light.addEventListener("click", (event) => {this.changeTheLight(event.target)});
        this.cross.addEventListener("click", () => {this.deactivate()});
        this.container.addEventListener("click", (click) => {if (!this.modal.contains(click.target)) {this.deactivate()}});
        this.go_button.addEventListener("click", () => {this.checkGreenLight()});
        this.send_button.addEventListener("click", () => {this.submitDirection()});
    }
}

crosswalk.main();