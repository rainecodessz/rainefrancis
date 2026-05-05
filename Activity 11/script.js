function runFor() {
    const num = parseInt(document.getElementById('forNum').value);
    const text = document.getElementById('forText').value;
    const display = document.getElementById('forDisplay');
    display.innerHTML = "";

    for (let i = 1; i <= num; i++) {
        display.innerHTML += i + ". " + text + "<br>";
    }
}

function runWhile() {
    const num = parseInt(document.getElementById('whileNum').value);
    const text = document.getElementById('whileText').value;
    const display = document.getElementById('whileDisplay');
    display.innerHTML = "";

    let i = 1;
    while (i <= num) {
        display.innerHTML += i + ". " + text + "<br>";
        i++;
    }
}

function runDoWhile() {
    const num = parseInt(document.getElementById('doNum').value);
    const text = document.getElementById('doText').value;
    const display = document.getElementById('doDisplay');
    display.innerHTML = "";

    let i = 1;
    if (num > 0) {
        do {
            display.innerHTML += i + ". " + text + "<br>";
            i++;
        } while (i <= num);
    }
}

function clearBox(type) {
    document.getElementById(type + 'Num').value = "";
    document.getElementById(type + 'Text').value = "";
    document.getElementById(type + 'Display').innerHTML = "";
}