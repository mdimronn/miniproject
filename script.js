let status = document.getElementById("status");
let btn = document.getElementById("btn");
let body = document.body;
let audio = document.getElementById("audio");

btn.onclick = function () {

    if (status.innerText === "Suara OFF 🔇") {
        status.innerText = "Suara ON 🔊";
        btn.innerText = "Matikan Suara";

        body.classList.add("on");
        body.classList.remove("off");

        audio.play();

    } else {
        status.innerText = "Suara OFF 🔇";
        btn.innerText = "Nyalakan Suara";

        body.classList.add("off");
        body.classList.remove("on");

        audio.pause();
        audio.currentTime = 0;
    }

}