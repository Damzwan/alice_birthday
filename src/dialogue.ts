export class DialogueSystem {
    private container: HTMLDivElement;
    private img: HTMLImageElement;
    private textBox: HTMLDivElement;
    private typingTimeout: any;

    constructor() {
        // Create container
        this.container = document.createElement("div");
        this.container.style.position = "absolute";
        this.container.style.bottom = "60px";
        this.container.style.left = "50%";
        this.container.style.transform = "translateX(-50%)";
        this.container.style.display = "flex";
        this.container.style.alignItems = "center";
        this.container.style.padding = "30px";
        this.container.style.background = "rgba(0, 0, 0, 0.75)";
        this.container.style.border = "3px solid white";
        this.container.style.borderRadius = "24px";
        this.container.style.minWidth = "600px";
        this.container.style.maxWidth = "85%";
        this.container.style.color = "white";
        this.container.style.fontFamily = "Arial, sans-serif";
        this.container.style.fontSize = "26px";
        this.container.style.lineHeight = "1.6";
        this.container.style.zIndex = "9999";
        this.container.style.display = "none"; // hidden initially
        this.container.style.boxShadow = "0 0 25px rgba(255,255,255,0.3)";

        // Narrator image
        this.img = document.createElement("img");
        this.img.style.width = "150px";
        this.img.style.height = "150px";
        this.img.style.borderRadius = "20px"; // rounded but still square-ish
        this.img.style.marginRight = "24px";
        this.img.style.objectFit = "cover";
        this.container.appendChild(this.img);

        // Text box
        this.textBox = document.createElement("div");
        this.container.appendChild(this.textBox);

        // Add to DOM
        document.body.appendChild(this.container);
    }

    async show(
        imagePath: string,
        text: string,
        speed: number = 35,
        timeout: number = 2000
    ): Promise<void> {
        if (this.typingTimeout) clearTimeout(this.typingTimeout);

        this.img.src = imagePath;
        this.textBox.innerHTML = "";
        this.container.style.display = "flex";

        let i = 0;

        return new Promise((resolve) => {
            const typeChar = () => {
                if (i < text.length) {
                    this.textBox.innerHTML += text[i];
                    i++;
                    this.typingTimeout = setTimeout(typeChar, speed);
                } else {
                    setTimeout(() => {
                        this.hide();
                        resolve();
                    }, timeout);
                }
            };
            typeChar();
        });
    }

    hide() {
        this.container.style.display = "none";
    }
}
