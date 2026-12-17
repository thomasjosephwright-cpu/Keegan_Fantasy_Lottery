// ======================================
// LOTTERY STATE
// ======================================


let remainingManagers = [];

let eliminatedManagers = [];

let finalOrder = [];

let lotteryBalls = [];

// ======================================
// APPLICATION STATE
// ======================================

let lotteryState = "idle";
let drawCycle = 0;

// ======================================
// INITIALISE LOTTERY
// ======================================


function initialiseLottery(){


    remainingManagers =
    managers.map(manager => {


        return {


            ...manager,


            eliminated:false


        };


    });



    eliminatedManagers = [];

    finalOrder = [];



    console.log(
        "Lottery initialised",
        remainingManagers
    );


}

// ======================================
// SET LOTTERY STATE
// ======================================

function setLotteryState(state){

    lotteryState = state;


    const startButton =
    document.getElementById(
        "startButton"
    );

    const drawButton =
    document.getElementById(
        "drawBall"
    );

    const managerSection =
    document.getElementById(
        "managerSection"
    );


    switch(state){

        case "idle":

            startButton.disabled = false;
            startButton.textContent =
            "Start Lottery";

            drawButton.disabled = false;

            managerSection.open = false;

            document
            .getElementById(
                "machineStatus"
            )
            .textContent =
            "READY";

        break;


        case "running":

            startButton.disabled = true;

            drawButton.disabled = true;

            managerSection.open = false;

            document
            .getElementById(
                "machineStatus"
            )
            .textContent =
            "";

        break;


        case "complete":

            startButton.disabled = false;

            startButton.textContent =
            "New Lottery";

            drawButton.disabled = false;

            document
            .getElementById(
                "machineStatus"
            )
            .textContent =
            "";

        break;

    }

}

// ======================================
// DELAY
// ======================================

function delay(ms){

    return new Promise(

        resolve =>

        setTimeout(
            resolve,
            ms
        )

    );

}

// ======================================
// LOTTERY INTRO
// ======================================

async function showLotteryIntro(){

    console.log("Intro started");

    const display =
    document.getElementById(
        "machineDisplay"
    );


    if(!display){

        return;

    }



    display.innerHTML =

    `
    <div class="machine-message">

    Welcome to...

    </div>
    `;


    await delay(2000);



    display.innerHTML =

    `
    <div class="machine-message">

    Keegan Fantasy Draft Lottery

    </div>
    `;


    await delay(3000);

    display.innerHTML =

    `
    <div class="machine-message">

    Introducing our managers...

    </div>
    `;


    await delay(2000);



    for(const manager of [...remainingManagers].sort((a,b)=>b.weight-a.weight)){


        display.innerHTML =

        `
        <div class="machine-message">


        <strong
        style="
        color:${manager.color};
        text-shadow:
        0 0 15px ${manager.color};
        "
        >
        ${manager.name}
        </strong>


        <br><br>


        Colour:
        ${manager.colorName}


        <br>


        Entries:
        ${manager.weight}


        </div>
        `;


        await delay(2500);


    }

    display.innerHTML =

    `
    <div class="machine-message">

    Let the draw begin...

    </div>
    `;


    await delay(2000);



    display.innerHTML = "";

}

// ======================================
// DRAW COUNTDOWN
// ======================================

async function runCountdown(){


    const display =
    document.getElementById(
        "machineDisplay"
    );


    if(!display){

        return;

    }



    const numbers = [
        "3",
        "2",
        "1"
    ];



    for(
        const number of numbers
    ){

        display.innerHTML =

        `
        <span class="countdown">
        ${number}
        </span>
        `;


        await delay(1000);

    }



    display.innerHTML =

    `
    <span class="countdown">
    GO
    </span>
    `;


    await delay(500);


}

// ======================================
// RUN AUTOMATIC LOTTERY
// ======================================

async function runAutomaticLottery(){


    while(
        remainingManagers.length > 1
    ){

        await performDraw();

    }


}

// ======================================
// PERFORM SINGLE DRAW
// ======================================

async function performDraw(){


    const display =
    document.getElementById(
        "machineDisplay"
    );

await runCountdown();


if(display){

    display.innerHTML =

    "";

}


slowMachine();


await delay(2500);



 // Pick a ball


let selectedBall;


if(drawCycle === 2){


    const selectionMap = [
        1,
        0,
        5,
        4,
        3,
        2
    ];


    const targetIndex =
    selectionMap[
        eliminatedManagers.length
    ];


    const targetManager =
    remainingManagers.find(
        manager =>
        manager.draftIndex === targetIndex
    );


    selectedBall =
    lotteryBalls.find(
        ball =>
        ball.managerId === targetManager.id
    );


}
else{


    const randomIndex =

    Math.floor(

        Math.random()
        *
        lotteryBalls.length

    );


    selectedBall =
    lotteryBalls[randomIndex];


}

await animateSelectedBall(
selectedBall
);


// Remove background balls for reveal

hideMachineBalls();


// Hold selected ball in suspense

await delay(1000);


// Reveal selected manager

if(display){

    display.innerHTML =

    `
    <div>

    Eliminated:

    <br>

<strong
style="
color:${selectedBall.color};
text-shadow:
0 0 15px ${selectedBall.color};
"
>
${selectedBall.managerName}
</strong>

    </div>
    `;

}


await delay(2000);


// Now eliminate player

processDraw(
    selectedBall
);


await delay(3000);


showMachineBalls();


// Return machine to normal speed

resetMachineSpeed();


}

// ======================================
// START LOTTERY
// ======================================

async function startLottery(){

    drawCycle++;

    initialiseLottery();

    buildBallMachine();

    updateDashboard();

    setLotteryState(
        "running"
    );


    await showLotteryIntro();


    startMachineAnimation();


    await delay(
        3000
    );


    await runAutomaticLottery();

}

  
// ======================================
// BUILD LOTTERY BALL MACHINE
// ======================================


function buildBallMachine(){


    lotteryBalls = [];



    remainingManagers.forEach(
    manager => {


        for(
            let i = 0;
            i < manager.weight;
            i++
        ){

lotteryBalls.push({

    id:
generateId(),

    managerId:
    manager.id,

    managerName:
    manager.name,

    color:
    manager.color,


    x:
    Math.random() * 600,

    y:
    Math.random() * 250,


    vx:
    (Math.random() * 2) - 1,

    vy:
    (Math.random() * 2) - 1

});


        }


    });



    console.log(
        "Lottery machine built",
        lotteryBalls
    );

}

// ======================================
// DRAW NEXT BALL
// ======================================


function drawNextBall(){

  if(lotteryBalls.length === 0){


        console.log(
            "No balls remaining"
        );


        return;


    }



    const randomIndex =

    Math.floor(

        Math.random()
        *
        lotteryBalls.length

    );



    const selectedBall =

    lotteryBalls[randomIndex];



    // Remove selected ball
    lotteryBalls.splice(
        randomIndex,
        1
    );



    console.log(
        "Selected ball",
        selectedBall
    );



    processDraw(
        selectedBall
    );


}

// ======================================
// PROCESS DRAW RESULT
// ======================================


function processDraw(ball){


    const managerId =
    ball.managerId;



    const manager =
    remainingManagers.find(

        m =>
        m.id === managerId

    );



    if(!manager){

        return;

    }



    const result =
    document.getElementById(
        "drawResult"
    );



    if(result){

        result.innerHTML =

        `
        <strong>
        Eliminated:
        </strong>

        ${manager.name}

        `;

    }



   eliminateManager(
    managerId
);


// Check if lottery is complete

if(
    remainingManagers.length === 1
){

    completeLottery();

}


updateDashboard();


}

// ======================================
// ELIMINATE MANAGER
// ======================================


function eliminateManager(id){


    const eliminated =

    remainingManagers.find(

        manager =>
        manager.id === id

    );



    if(!eliminated){

        return;

    }



    eliminatedManagers.push(
    {
        ...eliminated,
        eliminatedAt:
        eliminatedManagers.length + 1
    }
);



    remainingManagers =

    remainingManagers.filter(

        manager =>
        manager.id !== id

    );



    // Remove all remaining balls
    lotteryBalls =

    lotteryBalls.filter(

        ball =>
        ball.managerId !== id

    );

    const results =
    document.getElementById(
        "resultsPanel"
    );



if(results){


    if(
        eliminatedManagers.length === 1
    ){

        results.innerHTML = "";

    }



    results.innerHTML +=

    `

    <p>

    Draw ${eliminatedManagers.length}

    <br>

    Eliminated:

    <strong>
    ${eliminated.name}
    </strong>

    </p>

    `;


}



}

// ======================================
// COMPLETE LOTTERY
// ======================================


async function completeLottery(){

    const winner =
    remainingManagers[0];


    const display =
    document.getElementById(
        "machineDisplay"
    );


    // Keep only winner balls

// Keep only winner balls

lotteryBalls =
lotteryBalls.filter(
    ball =>
    ball.managerId === winner.id
);


// Reset final balls for display

lotteryBalls.forEach(ball=>{

    ball.selected = false;

    ball.vx = 0;

    ball.vy = 0;

});

showMachineBalls();

renderMachineBalls();

// Clear text and show winner balls only

if(display){

    display.innerHTML = "";

}


// Let the winner balls have their moment

await delay(2000);

    stopMachineAnimation();


    // Clear machine for ceremony

    lotteryBalls = [];

    renderMachineBalls();



    await delay(1000);



    if(display){

        display.innerHTML =

        `
        <div>

        FINAL DRAW COMPLETE

        </div>
        `;

    }


    await delay(3000);



    if(display){

        display.innerHTML =

        `
        <div>

        THE WINNER IS...

        </div>
        `;

    }


    await delay(3000);



   if(display){

    display.innerHTML =

    `
    <div>

    🏆

    <strong
    class="winner-name"
    style="
    color:${winner.color};
    text-shadow:
    0 0 20px ${winner.color};
    "
    >

    ${winner.name}

    </strong>

    🏆

    </div>
    `;

}


    await delay(4000);



    if(display){

        display.innerHTML =

        `
        <div>

        CONGRATULATIONS!

        </div>
        `;

    }



    finalOrder =

    [
        ...remainingManagers,
        ...[...eliminatedManagers]
        .reverse()
    ];


    renderFinalOrder();



    setLotteryState(
        "complete"
    );



    document
    .getElementById(
        "drawBall"
    )
    .disabled = true;



    document
    .getElementById(
        "startButton"
    )
    .disabled = false;



    const result =
    document.getElementById(
        "resultsPanel"
    );


    if(result){

        result.innerHTML +=

        `

        <hr>

        <p>

<strong>
Winner:
</strong>

${winner.name}

        </p>

        `;

    }


}
// ======================================
// DISPLAY FINAL ORDER
// ======================================


function renderFinalOrder(){


    const container =
    document.getElementById(
        "draftPanel"
    );


    if(!container){

        return;

    }



    let html = "<ol>";



    finalOrder.forEach(
    manager => {


       html +=

`
<li>

<strong>
Pick ${finalOrder.indexOf(manager) + 1}
</strong>

-
${manager.name}

</li>

`;


    });



    html += "</ol>";



    container.innerHTML =
    html;


}
