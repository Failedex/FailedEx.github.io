import { QuizControl } from "./controller.js";
import { BlackJack } from "../blackjack/blackjack.js";
import { addAchievement } from "../achievements/achievements.js";
import { tilemsg } from "../js/components.js";

async function main () {
    let header = document.getElementsByClassName("header")[0];
    let questionDiv = document.getElementsByClassName("question")[0];
    let blackjackDiv = document.getElementsByClassName("game")[0];
    let answerDiv = document.getElementsByClassName("answers")[0];
    let nextButton = document.getElementsByClassName("nextq")[0];
    let responseP = document.getElementsByClassName("response")[0];
    let q = new QuizControl(header, questionDiv, answerDiv, nextButton, responseP);

    await q.clearAll();
    await q.title("Failed's Ricing quiz");
    await q.question("There are 6 categories");
    await q.question("Every category has 4 questions");
    await q.question("Every question is multiple choice");
    await q.question("For the best experience, please view this on Desktop");
    // await q.sleep(500);
    await q.question("Press next when you are ready");
    await q.respond("Tip: You can press \"x\" to speed up dialog");
    await q.waitNext();

    await q.clearAll();
    await q.title("Category 1: Name the rice");
    await q.question("These are some of the most popular desktops in the community")
    await q.question("They have been stolen and reposted in the community many many times")
    await q.question("Can you recognise them?")
    await q.waitNext();

    await q.clearAll();
    await q.question("What's the name of this rice?");
    await q.video("./resources/rice1.mp4");
    await q.answers([
        "Caelestia",
        "Noctalia",
        "Exo",
        "Calla"
    ])
    await q.respond("As of 2026, Caelestia is the 2nd most upvoted post in r/unixporn");
    await q.waitNext();

    await q.clearAll();
    await q.question("What's the name of this rice?");
    await q.image("./resources/rice2.png");
    await q.answers([
        "illogical impulse",
        "Noctalia",
        "dots-hyprland",
        "Gnome"
    ])
    await q.waitNext();

    await q.clearAll();
    await q.question("What's the name of this rice?");
    await q.image("./resources/rice3.png");
    await q.answers([
        "chadwm",
        "dwm",
        "bedwm",
        "yadwm"
    ])
    await q.respond("Siduck created this rice in 2021!");
    await q.waitNext();

    await q.clearAll();
    await q.question("What's the name of this rice?");
    await q.image("./resources/rice4.webp");
    await q.answers([
        "DankMaterialShell",
        "Noctalia",
        "Exo",
        "Aura"
    ])
    await q.waitNext();


    await q.clearAll();
    await q.title("Category 2: WMs and Compositors");

    // await q.clearAll();
    await q.question("Omarchy is one my least favourite distributions.");
    await q.question("What compositor does it come with by default?");
    await q.answers([
        "Hyprland",
        "niri",
        "River",
        "MangoWM"
    ])
    await q.waitNext();

    await q.clearAll();
    await q.question("Which of these wms do not feature a titlebar?");
    await q.answers([
        "bspwm",
        "i3",
        "awesomewm",
        "openbox"
    ])
    await q.respond("While there are ways to \"add\" a titlebar, I wouldn't recommend it...");
    await q.waitNext();

    await q.clearAll();
    await q.question("One of these options are not like the others...");
    await q.sleep(500)
    await q.question("Which one of these options is *not* a wayland compositor?");
    await q.answers([
        "spectrwm",
        "somewm",
        "howl",
        "qtile"
    ])
    await q.respond("Interestingly, qtile can be run as a wayland compositor");
    await q.waitNext();

    await q.clearAll();
    await q.question("Which of these tiling window managers *do not* classify as a *dynamic tiler*");
    await q.answers([
        "ratpoison",
        "dwm",
        "xmonad",
        "wmii"
    ])
    await q.respond("By default, most dynamic tilers implement the master-slave layout");
    await q.sleep(2000);
    await q.respond("That's kinda irrelevant to the question...");
    await q.sleep(2000);
    await q.respond("Sorry, I just thought that was kinda interesting");
    await q.sleep(2000);
    await q.respond("You can move on now...");
    await q.waitNext();

    await q.clearAll();
    await q.title("Category 3: Name the ricer");
    await q.question("Easy part is over. This is where the quiz gets unreasonably difficult");
    await q.sleep(500);
    await q.question("For this category, I've collected some of my favourite rices");
    await q.sleep(500);
    await q.question("Can you identify *who* made it?");
    await q.waitNext();

    await q.clearAll();
    await q.question("Who made this rice?");
    await q.image("./resources/rice5.png");
    await q.answers([
        "Stella",
        "Ardox",
        "Beck",
        "Sewergweller (gw)"
    ])
    await q.respond("This rice (Calla) contended for rice of the month");
    await q.sleep(1500);
    await q.respond("THREE seperate times in the unixporn Discord");
    await q.sleep(1500);
    await q.respond("But never made it past mod vote");
    await q.waitNext();

    await q.clearAll();
    await q.question("Who posted this rice?");
    await q.image("./resources/rice6.jpg");
    await q.answers([
        "Beck",
        "Vivi (tsukki)",
        "Asanori",
        "Drainpixie"
    ])
    await q.respond("While Beck was the one who created this in AWM");
    await q.sleep(1500);
    await q.respond("All four of them contributed to the design of this rice");
    await q.waitNext();

    await q.clearAll();
    await q.question("Who made this rice?");
    await q.image("./resources/rice7.png");
    await q.answers([
        "Lauriset",
        "Sewergweller (gw)",
        "Elenapan",
        "Four"
    ])
    await q.respond("Lauriset rices are insane");
    await q.sleep(1500);
    await q.respond("Most of them weren't even made with a widget system");
    await q.sleep(1500);
    await q.respond("This one was made with openbox, polybar and conky");
    await q.waitNext();

    await q.clearAll();
    await q.question("Who made this rice?");
    await q.image("./resources/rice8.png");
    await q.answers([
        "Vivi (tsukki)",
        "Sammyette",
        "Saimoom",
        "Tokyob0t"
    ])
    await q.respond("One of my favourite rices of all time");
    await q.sleep(1500);
    await q.respond("This rice (Tsukiyomi) inspired many aspects of CarbonMonoxide");
    await q.waitNext();

    await q.clearAll();
    await q.title("Category 4: Design");
    await q.question("I want to make my design corner concentric");
    await q.image("./resources/coner.png");
    await q.question("What should the radius of the outer container be?");
    await q.answers([
        "15",
        "30",
        "10",
        "20"
    ])
    await q.respond("Always remember:");
    await q.sleep(1500);
    await q.respond("outer radius = inner radius + inner margin + outer padding");
    await q.waitNext();

    await q.clearAll();
    await q.question("What icon pack is this?");
    await q.image("./resources/icons.png");
    await q.answers([
        "Feather icons",
        "Font awesome",
        "Material Symbols",
        "Phosphor"
    ]);
    await q.waitNext();

    await q.clearAll();
    await q.question("Take a look around");
    await q.sleep(500);
    await q.question("What colourscheme is this website using?");
    await q.answers([
        "Oxocarbon",
        "Material dark",
        "Carbonfox",
        "Github dark"
    ]);
    await q.respond("The website was initially meant to resemble my desktop");
    await q.sleep(1500);
    await q.respond("and my desktop (CarbonMonoxide) uses oxocarbon");
    await q.waitNext();

    await q.clearAll();
    await q.question("Here are two desktops side by side");
    await q.dualimage("./resources/rp.png", "./resources/rp2.png");
    await q.question("Which one of these is using the rosepine colourscheme?");
    await q.answers([
        "Left",
        "Right",
        "Neither",
        "Both"
    ]);
    await q.respond("The key is to look at the green on the battery");
    await q.sleep(1500);
    await q.respond("Rosepine has no \"green\" green");
    await q.waitNext();

    await q.clearAll();
    await q.title("Category 5: Discord ROTM lore");
    await q.sleep(500);
    await q.question("At the end of every month in the Discord server of unixporn, the mods take the top 19 rice in #showcase posted within the last month and vote for their favourite post");
    await q.sleep(500);
    await q.question("The winning rice gets pinned and is deemed \"Rice of The Month\" (ROTM). It also becomes the server banner for a the next month");
    await q.sleep(500);
    await q.question("The winner gets the exclusive \"unixpornstar\" role for a few months");
    await q.waitNext();

    await q.clearAll();
    await q.sleep(500);
    await q.question("Failed is the first ever person to win ROTM twice");
    await q.sleep(500);
    await q.question("Who is the *second* ever person to win ROTM twice?");
    await q.answers([
        "Axenide",
        "Xander",
        "Tail-R",
        "Chocy"
    ]);
    await q.respond("This man made the Discord banner Spongebob themed for a whole month");
    await q.waitNext();

    await q.clearAll();
    await q.question("The first ever ROTM was posted by Eve on October 2024.");
    await q.sleep(500);
    await q.question("How many pinned posts in #showcase are posted in 2024?");
    await q.answers([
        "2",
        "3",
        "12",
        "4"
    ]);
    await q.respond("There were actually 3 ROTM in 2026");
    await q.sleep(1500);
    await q.respond("But if you look carefully, November 2026's ROTM is missing");
    await q.sleep(1500);
    await q.respond("Naina's rice is deleted for some reason...");
    await q.waitNext();

    await q.clearAll();
    await q.question("This is January 2025's ROTM");
    await q.video("../experiments/media/socalledniri.mp4")
    await q.question("What wm/compositor is it using?");
    await q.answers([
        "SwayFX",
        "niri",
        "Hyprland",
        "Paper"
    ]);
    await q.respond("SwayFX cannot do scroll-tiling");
    await q.sleep(1500);
    await q.respond("This was actually done with a whole lot of absurd IPC scripting");
    await q.waitNext();

    await q.clearAll();
    await q.question("In #showcase, Tail-R has the most number of posts at >100❤️ with *four* posts (as of 2026)");
    await q.sleep(500);
    await q.question("Who is has the *second* most number of posts at >100❤️?");
    await q.answers([
        "Xander",
        "Failed",
        "Minerva (wooosh)",
        "End-4"
    ]);
    await q.respond("Xander has two posts at >100❤️ as of 2026");
    await q.waitNext();

    await q.clearAll();
    await q.title("Category 6: Software")
    await q.question("What fetch is vixima using in this rice?");
    await q.image("./resources/rice9.png");
    await q.answers([
        "bunnyfetch",
        "pfetch",
        "bnuuy",
        "bfetch"
    ]);
    await q.waitNext();

    await q.clearAll();
    await q.question("What music client is namish (chadcat) using in this rice?");
    await q.image("./resources/rice10.jpg");
    await q.answers([
        "ncmpcpp",
        "cmus",
        "harmonoid",
        "mellowplayer"
    ]);
    await q.respond("Chadcat attached titlebars to a tui music player to add controls")
    await q.sleep(1500)
    await q.respond("This is actually a well known trick used by many AWM rices")
    await q.waitNext();

    await q.clearAll();
    await q.question("What is the first ever *window manager agnostic* widget system?");
    await q.answers([
        "Eww",
        "Ags",
        "Quickshell",
        "Wibox"
    ]);
    await q.respond("Speaking of Eww...")
    await q.waitNext();

    await q.clearAll();
    await q.question("I found this Eww code on my laptop");
    await q.image("./resources/eww.png");
    await q.question("What happens when I try to open window2?");
    await q.answers([
        "It successfully opens a window",
        "Stack overflow error",
        "Wrong type of expression error",
        "A window opens, but is empty and very small"
    ]);
    await q.respond("Yes recursion is indeed possible on Eww");
    await q.sleep(1500)
    await q.respond("However, there is no practical usage from this discovery");
    await q.waitNext();

    await q.clearAll();
    await q.title("Result");
    await q.sleep(1000)
    await q.question("Let's take a look at your score");
    await q.sleep(1000)
    await q.question(`${q.score}/${q.questions}`, "h1");
    await q.sleep(1000)
    const score = q.score*20/q.questions;
    if (score <= 0) {
        await q.question("Wow... This is the worst I've ever seen");
    } else if (score <= 5) {
        await q.question("I mean... could be better...");
    } else if (score <= 10) {
        await q.question("Not great not terrible...");
    } else if (score <= 15) {
        await q.question("Not bad... you know your stuff");
    } else {
        await q.question("Impressive... You know ball");
    }

    await q.sleep(1000)
    await q.question("But it's not over yet");
    await q.waitNext();

    await q.clearAll();
    await q.title("Blackjack");
    await q.sleep(1000)
    await q.question("Before the quiz ends, I'm offering you *one* round of Blackjack (no split)");
    await q.sleep(1000)
    if (score <= 0) {
        await q.question("I feel bad that you have no points at all...");
        await q.sleep(1000)
        await q.question("So if you *win*, I'll let you end the quiz with a perfect 100%");
        await q.sleep(1000)
        await q.question("But if you *lose* or *tie*... Well... you'll see...");
    } else {
        await q.question("You may bet any number of your points. If you win, you double the points you bet, else you lose those points");
        await q.sleep(1000)
        await q.question("If we tie, you get your points back");
    }
    await q.sleep(1000)
    await q.question("Would you like to partake?");
    await q.sleep(1000)

    answerDiv.lastElementChild.remove();
    answerDiv.lastElementChild.remove();

    const children = answerDiv.children;
    children[0].innerHTML = "Yes";
    children[0].style.opacity = 1;
    children[1].innerHTML = "No";
    children[1].style.opacity = 1;
    children[0].disabled = false;
    children[1].disabled = false;

    const pressed = await Promise.race([...children].map(button => 
        new Promise(resolve => {
            button.addEventListener("click", () => resolve(button), {once: true})
        })
    ));

    pressed.style.borderColor = 'var(--blue)';
    pressed.style.transform = "scale(1.01, 1.01)";
    for (let i = 0; i < 2; i++) {
        if (children[i] !== pressed)
            children[i].disabled = true;
    }

    await q.sleep(2000);

    await q.clearAll();

    const yes = pressed.innerHTML === 'Yes';
    let bjwin = 0;
    answerDiv.style.display = 'none';

    if (yes) {
        let betsize = 1;
        await q.title("");
        if (score > 0) {
            await q.question("How many points would you like to bet?");
            const betcont = document.createElement("div");
            betcont.className = "inputbetcont";
            const valp = document.createElement("p");
            valp.style.width = "1em";
            betcont.appendChild(valp);
            const scont = document.createElement("div");
            scont.className = "slidercontainer";
            betcont.appendChild(scont);
            const slider = document.createElement("input");
            slider.type = "range";
            slider.min = 1;
            slider.max = q.score;
            slider.value = 1;
            slider.className = "slider"
            scont.appendChild(slider);
            questionDiv.appendChild(betcont);
            await q.sleep(10);
            betcont.style.opacity = 1;

            valp.innerHTML = slider.value;
            slider.oninput = function() {
                valp.innerHTML = this.value;
            }
            await q.question("(Press next when you're ready)");
            await q.waitNext();
            betsize = slider.value;

            if (parseInt(betsize) === q.score) {
                if (addAchievement("letitride")) {
                    tilemsg("Achievement unlocked: Double or Nothing", "Let it riiiddeee");
                }
            }
        }

        questionDiv.style.display = 'none';
        blackjackDiv.style.display = 'flex';
        blackjackDiv.style.flexGrow = 1;
        blackjackDiv.style.transition = "500ms";
        blackjackDiv.style.opacity = 0;
        await q.sleep(10);
        blackjackDiv.style.opacity = 1;

        const win = await new Promise(resolve => {
            const dealBoard = document.getElementById("dealer");
            const playBoard = document.getElementById("player");
            const hit = document.getElementById("hit");
            const stand = document.getElementById("stand");
            const result = document.getElementById("result")

            if (!dealBoard || !playBoard || !hit || !stand || !result)
                return;

            result.innerText = "Good luck";

            const game = new BlackJack(hit, stand, dealBoard, playBoard);

            hit.onclick = () => {
                if (!game.hit()) {
                    result.innerText = "You Lost";
                    resolve("lost");
                    return;
                } 
                if (game.player.length === 5) {
                    result.innerText = "You win";
                    hit.disabled = true;
                    stand.disabled = true;
                    resolve("win");
                    return;
                }
            }

            stand.onclick = () => {
                const win = game.stand();
                if (win) {
                    result.innerText = "You win";
                    resolve("win");
                } else if (win === false) {
                    result.innerText = "You lost";
                    resolve("lost");
                } else {
                    result.innerText = "Tie"
                    resolve("tie");
                }
            };
        });

        if (win == "win") {
            if (score <= 0) {
                q.score = q.questions;
                bjwin = q.questions;
            } else {
                q.score += parseInt(betsize);
                bjwin = parseInt(betsize);
            }
        } else if (win == "lost") {
            if (score <= 0) {
                q.score = -4294967296;
                bjwin = -4294967296;
            } else {
                q.score -= parseInt(betsize);
                bjwin = -parseInt(betsize);
            }
        } else {
            if (score <= 0) {
                q.score = -4294967296;
                bjwin = -4294967296;
            }
        }

        await q.waitNext();
        blackjackDiv.style.opacity = 0;
        await q.sleep(1000);
        blackjackDiv.style.display = 'none';
        questionDiv.style.display = 'flex';
    }

    // q.score = 20;
    // q.questions = 24;
    // let bjwin = -4;
    // q.scorecat = [4, 4, 4, 4, 4, 0];
    // answerDiv.style.display = 'none';

    await q.clearAll();
    await q.title("Result")
    await q.sleep(1000)
    await q.gen_results([
        "Name the rice",
        "WMs and Compositors",
        "Name the ricer",
        "Design",
        "Discord ROTM lore",
        "Software"
    ], bjwin);

    nextButton.style.opacity = 0;

    if (q.score > q.questions) {
        if (addAchievement("crazygrade")) {
            tilemsg("Achievement unlocked: Overachiever", `${Math.round(this.score*100/this.questions)}???`);
        }
    }
    if (q.score == 0) {
        if (addAchievement("failed")) {
            tilemsg("Achievement unlocked: See me after class", "Insane fumble");
        }
    }
    if (q.score <= -1000) {
        if (addAchievement("debt")) {
            tilemsg("Achievement unlocked: Generational debt", "How do you even mess up this bad");
        }
    }
}

main();
