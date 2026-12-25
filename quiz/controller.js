
const TEXT_SPEED = 40
const SKIP_KEY = "x"

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

export class QuizControl {
    constructor(header, questionDiv, answersDiv, nextqButton, responseP) {
        this.header = header;
        this.questionDiv = questionDiv;
        this.answersDiv = answersDiv;
        this.nextqButton = nextqButton;
        this.responseP = responseP;
        this.score = 0;
        this.questions = 0;
        this.scorecat = []
    }

    async sleep(time) {
        return new Promise(resolve => setTimeout(resolve, time))
    }

    async title(text, speed = TEXT_SPEED) {
        this.header.style.opacity = 0;
        await this.sleep(300);
        this.header.innerHTML = "";
        this.header.style.opacity = 1;
        await this.sleep(300);

        let skip = false;
        const onKeyDown = (e) => {
            if (e.key.toLowerCase() === SKIP_KEY && !e.repeat) {
                skip = true;
            }
        }
        document.addEventListener("keydown", onKeyDown);

        for (let c of text) {
            if (!skip)
                await this.sleep(speed);
            this.header.innerHTML += c;
        }

        document.removeEventListener("keydown", onKeyDown);
    }

    async question(text, element = "p", speed = TEXT_SPEED) {
        const textElement = document.createElement(element);
        this.questionDiv.appendChild(textElement);

        let skip = false;
        const onKeyDown = (e) => {
            if (e.key.toLowerCase() === SKIP_KEY && !e.repeat) {
                skip = true;
            }
        }
        document.addEventListener("keydown", onKeyDown);

        let bold = false;
        for (let c of text) {
            if (c === "*") {
                bold = !bold;
                continue;
            }
            if (!skip)
                await this.sleep(speed);

            textElement.innerHTML += bold ? `<b>${c}</b>` : c;
        }

        document.removeEventListener("keydown", onKeyDown);
    }

    async image(path, pause = 4000) {
        const img = document.createElement("img");
        img.className = "media";
        img.src = path;
        img.addEventListener("click", () => {
            window.open(path);
        })
        this.questionDiv.appendChild(img);
        await this.sleep(40);
        img.style.opacity = 1;
        if (pause > 0) {
            img.style.width = 'min(95%, 1000px)';
            
            let onKeyDown;
            const zPressed = new Promise(resolve => {
                onKeyDown = (e) => {
                    if (e.key.toLowerCase() === SKIP_KEY && !e.repeat) resolve();
                }
                document.addEventListener("keydown", onKeyDown);
            })
            await Promise.race([this.sleep(pause), zPressed]);
            document.removeEventListener("keydown", onKeyDown);

            img.style.width = 'min(95%, 500px)';
        }
    }

    async dualimage(path1, path2, pause = 4000) {
        const cont = document.createElement("div");
        cont.className = "dualbox";

        const img1 = document.createElement("img");
        img1.src = path1;
        img1.addEventListener("click", () => {
            window.open(path1);
        })
        const img2 = document.createElement("img");
        img2.src = path2;
        img2.addEventListener("click", () => {
            window.open(path2);
        })

        cont.appendChild(img1);
        cont.appendChild(img2);
        this.questionDiv.appendChild(cont);

        await this.sleep(40);
        img1.style.opacity = 1;
        img2.style.opacity = 1;
        if (pause > 0) {
            let onKeyDown;
            const zPressed = new Promise(resolve => {
                onKeyDown = (e) => {
                    if (e.key.toLowerCase() === SKIP_KEY && !e.repeat) resolve();
                }
                document.addEventListener("keydown", onKeyDown);
            })
            await Promise.race([this.sleep(pause), zPressed]);
            document.removeEventListener("keydown", onKeyDown);
        }
    }


    async video(path, pause = 4000) {
        const video = document.createElement("video");
        video.innerHTML = `
        <source src="${path}" type="video/mp4">
        `
        video.controls = true;
        video.autoplay = true;
        video.muted = true;
        video.className = "media"
        this.questionDiv.appendChild(video);
        await this.sleep(40);
        video.style.opacity = 1;
        if (pause > 0) {
            video.style.width = 'min(95%, 1000px)';
            
            let onKeyDown;
            const zPressed = new Promise(resolve => {
                onKeyDown = (e) => {
                    if (e.key.toLowerCase() === SKIP_KEY && !e.repeat) resolve();
                }
                document.addEventListener("keydown", onKeyDown);
            })
            await Promise.race([this.sleep(pause), zPressed]);
            document.removeEventListener("keydown", onKeyDown);

            video.style.width = 'min(95%, 500px)';
        }
    }

    async respond(text, speed = TEXT_SPEED) {
        let skip = false;
        const onKeyDown = (e) => {
            if (e.key.toLowerCase() === SKIP_KEY && !e.repeat) {
                skip = true;
            }
        }
        document.addEventListener("keydown", onKeyDown);

        this.responseP.innerHTML = "";
        for (let c of text) {
            if (!skip)
                await this.sleep(speed);
            this.responseP.innerHTML += c;
        }
        document.removeEventListener("keydown", onKeyDown);
    }
    
    async answers(choices, speed = 1000) {
        if (this.questions % 4 === 0) {
            this.scorecat.push(0);
        }
        this.questions++;
        const children = this.answersDiv.children;
        const ans = choices[0];
        shuffle(choices);
        let correct = null;

        let skip = false;
        const onKeyDown = (e) => {
            if (e.key.toLowerCase() === SKIP_KEY && !e.repeat) {
                skip = true;
            }
        }
        document.addEventListener("keydown", onKeyDown);


        for (let i = 0; i < choices.length; i++) {
            if (!skip)
                await this.sleep(speed);
            children[i].innerHTML = choices[i];
            children[i].style.opacity = 1;
            if (choices[i] == ans) {
                correct = children[i];
            }
        }

        if (!skip)
            await this.sleep(speed);
        for (let i = 0; i < choices.length; i++) {
            children[i].disabled = false;
        }

        const pressed = await Promise.race([...children].map(button => 
            new Promise(resolve => {
                button.addEventListener("click", () => resolve(button), { once: true });
            })));
        pressed.style.borderColor = 'var(--blue)';
        pressed.style.transform = "scale(1.01, 1.01)";
        for (let i = 0; i < choices.length; i++) {
            if (children[i] !== pressed)
                children[i].disabled = true;
        }

        if (!skip)
            await this.sleep(Math.random() * 2000 + 700);

        correct.style.borderColor = 'var(--green)';

        if (pressed.innerHTML === correct.innerHTML) {
            this.score++;
            this.scorecat[this.scorecat.length -1]++;
        }

        document.removeEventListener("keydown", onKeyDown);
    }

    async clearQuestion() {
        this.questionDiv.innerHTML = "";
    }

    async clearAnswers() {
        for (const ans of this.answersDiv.children) {
            ans.style.opacity = 0;
            ans.style.borderColor = 'transparent';
            ans.style.transform = "";
            ans.disabled = true;
        }
    }

    async clearAll() {
        this.questionDiv.style.opacity = 0;
        this.answersDiv.style.opacity = 0;
        this.responseP.style.opacity = 0;
        await this.sleep(300);
        await this.clearQuestion()
        await this.clearAnswers()
        this.responseP.innerHTML = "";
        this.nextqButton.disabled = true;
        await this.sleep(450);

        this.questionDiv.style.opacity = 1;
        this.answersDiv.style.opacity = 1;
        this.responseP.style.opacity = 1;
        await this.sleep(300);
    }

    async waitNext() {
        this.nextqButton.disabled = false;

        await new Promise(resolve => {
            this.nextqButton.addEventListener("click", resolve, { once: true });
        });
        this.nextqButton.disabled = true;
    }

    async gen_results(categories, bjwin) {
        let inner_ls = "";

        for (let i = 0; i<this.scorecat.length; i++) {
            inner_ls += `
            <li>
                <div class="row">
                    <span>${categories[i]}</span>
                    <span class="rate">${this.scorecat[i]}/4</span>
                </div>
            </li>
            `;
        }

        this.questionDiv.innerHTML += `
        <div class="paper">
            <h2>Failed's Ricing Quiz</h2>
            <ul>
                ${inner_ls}
                <li>
                    <div class="row">
                        <span>???</span>
                        <span class="rate">${(bjwin > 0 ? '+' : '') + bjwin.toString()}</span>
                    </div>
                </li>
            </ul>

            <div class="row">
                <span>Final score:</span>
                <span class="rate">${this.score}/${this.questions}</span>
            </div>

            <div>
                <span class="grade">${Math.round(this.score*100/this.questions)}%</span>
            </div>
        </div>
        `;

        const paper = document.getElementsByClassName("paper")[0];
        const grade = document.getElementsByClassName("grade")[0];
        grade.style.opacity = 0;
        paper.style.opacity = 0;
        await this.sleep(500);
        paper.style.opacity = 1;
        paper.style.transform = "scale(1, 1)";
        await this.sleep(2000);
        paper.style.transform = "scale(0.9, 0.9)";
        await this.sleep(100);
        grade.style.opacity = 1;
        paper.style.transform = "scale(1, 1)";
    }
}

