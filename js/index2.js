
var initial, step
var clock, myClock
var times


var modal = document.getElementById("myModal")
var modal1 = document.getElementById("myModal1")
var span = document.getElementsByClassName("close")[0]
var span1 = document.getElementsByClassName("close")[1]



span.onclick = function () {
    modal.style.display = "none";
    // start()
}
span1.onclick = function () {
    document.getElementById("myModal1").style.display = "none"
    // start()
}
window.onclick = function (event) {
    if (event.target == modal) {
        modal.style.display = "none";
        modal1.style.display = "none";
        document.getElementById("myModal1").style.display = "none"
    }
}

start()








function start() {

    clearInterval(clock)
    clock = setInterval(timerHandler, 1000)
    // initial = [5, 8, 3, 6, 4, 1, 7, 9, 2]
    // initial = [1, 2, 3, 9, 5, 6, 4, 7, 8]
    initial = []
    step = -1
    times = 0
    initialValue()
}

function timerHandler() {
    document.getElementById("timer").innerHTML = `${times} s`
    times++;
}

function initialValue() {
    initial = [8, 7, 6, 5, 4, 3, 2, 1, 9]
    // initial = [1, 2, 3, 4, 5, 6, 7, 8, 9]
    for (let i = 0; i < 20; i++) {
        let rand = parseInt(Math.floor(Math.random() * 4))
        let index = initial.findIndex(v => v === 9)
        let mod = index % 3
        switch (rand) {
            case 1: mSwape(index + 3, index, true); break;
            case 0: mSwape(index - 3, index, true); break;
            case 2:
                if (mod != 0) mSwape(index - 1, index, true);
                break;
            case 3:
                if (mod != 2) mSwape(index + 1, index, true);
                break;
            default: break;
        }
    }
    // let temp = [9, 1, 2, 3, 4, 5, 6, 7, 8]
    //     let i
    //     let k = 9;
    //     while (k > 0) {
    //         let rand = Math.floor(Math.random() * k)
    //         initial.push(temp[rand]);
    //         temp = temp.filter((value, index) => index != rand);
    //         k--;
    //     }
    display();
}
function check() {
    if (manhattan(initial) === 0) {
        clearInterval(myClock)
        let topTime = localStorage.getItem("times", step);
        if (!topTime || topTime < times) {
            localStorage.setItem("steps", step);
            localStorage.setItem("times", times);
        }
        modal1.style.display = "block";
    }
    // let flag = true;
    // for (let i = 0; i < 8; i++)
    //     if (initial[i] != i + 1) flag = false
    // if (flag) {
    // let topTime = localStorage.getItem("times", step);
    // if (!topTime || topTime < times) {
    //     localStorage.setItem("steps", step);
    //     localStorage.setItem("times", times);
    // }
    // modal1.style.display = "block";
    // }
}
function display() {
    document.getElementById("game").innerHTML = `
                <div class="d-flex">
                    <button class="btn mbtn" onClick="move(${0})" id=i${initial[0]} >${initial[0]}</button>
                    <button class="btn mbtn" onClick="move(${1})" id=i${initial[1]} >${initial[1]}</button>
                    <button class="btn mbtn" onClick="move(${2})" id=i${initial[2]} >${initial[2]}</button>
                </div>
                <div class="d-flex">
                    <button class="btn mbtn" onClick="move(${3})" id=i${initial[3]} >${initial[3]}</button>
                    <button class="btn mbtn" onClick="move(${4})" id=i${initial[4]} >${initial[4]}</button>
                    <button class="btn mbtn" onClick="move(${5})" id=i${initial[5]} >${initial[5]}</button>
                </div>
                <div class="d-flex">
                    <button class="btn mbtn" onClick="move(${6})" id=i${initial[6]} >${initial[6]}</button>
                    <button class="btn mbtn" onClick="move(${7})" id=i${initial[7]} >${initial[7]}</button>
                    <button class="btn mbtn" onClick="move(${8})" id=i${initial[8]} >${initial[8]}</button>
                </div>
    `
    step++
    if (step > 100) {
        modal.style.display = "block";
    }
    else document.getElementById("step").innerHTML = `${step} steps`
    check()
}

function mSwape(a, b, state = false) {
    // if(manhattan(initial)) return
    if (a >= 0 && a < 9) {
        let st = document.getElementById(`i${a}`);
        if (st) {
            st.style.animationName = "example";
            st.style.animationDuration = 0.4;
        }
        let temp = initial[a]
        initial[a] = initial[b]
        initial[b] = temp
        !state && display()
    }
}

function move(i) {
    let mod = i % 3
    switch (mod) {
        case 0:
            if (initial[i + 1] === 9) mSwape(i + 1, i)
            if (initial[i + 3] === 9) mSwape(i + 3, i)
            if (initial[i - 3] === 9) mSwape(i - 3, i)
            break;
        case 1:
            if (initial[i + 1] === 9) mSwape(i + 1, i)
            if (initial[i - 1] === 9) mSwape(i - 1, i)
            if (initial[i + 3] === 9) mSwape(i + 3, i)
            if (initial[i - 3] === 9) mSwape(i - 3, i)
            break;
        default:
            if (initial[i - 1] === 9) mSwape(i - 1, i)
            if (initial[i + 3] === 9) mSwape(i + 3, i)
            if (initial[i - 3] === 9) mSwape(i - 3, i)
            break;
    }
}

function action(event) {
    let index = initial.findIndex(v => v === 9)
    let mod = index % 3
    switch (event.key) {
        case "ArrowDown": mSwape(index + 3, index); break;
        case "ArrowUp": mSwape(index - 3, index); break;
        case "ArrowLeft":
            if (mod != 0) mSwape(index - 1, index);
            break;
        case "ArrowRight":
            if (mod != 2) mSwape(index + 1, index);
            break;
        default: break;
    }
}

function manhattan(init) {
    let mh = 0;
    for (let i = 0; i < 9; i++)
        mh += (Math.abs(i % 3 - (init[i] - 1) % 3) + Math.abs(parseInt((i) / 3) - parseInt((init[i] - 1) / 3)))
    return mh
}


function changeData(a, b, data) {
    let temp = data[a]
    data[a] = data[b]
    data[b] = temp
    return (data)
}

auto()

var list;

function auto() {
    list = new Map([
        ["123456798", "8"],
        ["123459786", "8"]
    ])

    let steps = [
        [1, 3],
        [0, 2, 4],
        [1, 5],
        [0, 4, 6],
        [1, 3, 5, 7],
        [2, 4, 8],
        [3, 7],
        [4, 6, 8],
        [5, 7]
    ]

    let i, data, load, tempData, tempLoad

    for (const x of list.entries()) {
        data = x[0], load = x[1]
        i = x[0].indexOf('9')
        steps[i].map(v => {
            if (v != load[load.length - 1]) {
                tempData = data.split(""), tempLoad = load
                tempLoad += i
                tempData = changeData(i, v, tempData.slice()).join("")
                if (!list.has(tempData)) list.set(tempData, tempLoad)
            }
        })
    }
    
}


function think() {
    console.log(initial, list.get(initial.join("")));

    let endList = list.get(initial.join(""))
    let in1 = endList.length;

    myClock = setInterval(auto, 500);

    function auto() {
        in1--;
        let i = initial.findIndex(v => v === 9)
        mSwape(i, parseInt(endList[in1]))
    }
}
