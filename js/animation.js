// ======================================
// LOTTERY MACHINE ANIMATION
// ======================================


let animationRunning = false;

let selectedBall = null;

let machineBallsVisible = true;

function startMachineAnimation(){


    animationRunning = true;


    animateMachine();


}




function stopMachineAnimation(){


    animationRunning = false;


}

// ======================================
// MACHINE SPEED CONTROL
// ======================================


function slowMachine(){


    lotteryBalls.forEach(ball=>{


        ball.vx *= 0.4;

        ball.vy *= 0.4;


    });


}



function resetMachineSpeed(){


    lotteryBalls.forEach(ball=>{


        if(
            ball.vx !== 0
        ){

            ball.vx *= 2.5;

        }


        if(
            ball.vy !== 0
        ){

            ball.vy *= 2.5;

        }


    });


}

// ======================================
// SELECT BALL ANIMATION
// ======================================


async function animateSelectedBall(ball){


    selectedBall = ball;


    ball.selected = true;


    // Stop movement

    ball.vx = 0;
    ball.vy = 0;



    const startX = ball.x;
    const startY = ball.y;


    const targetX = 325;
    const targetY = 150;


    const steps = 60;


    for(
        let i = 1;
        i <= steps;
        i++
    ){

        ball.x =
        startX +
        (
            (targetX - startX)
            *
            i / steps
        );


        ball.y =
        startY +
        (
            (targetY - startY)
            *
            i / steps
        );


        renderMachineBalls();


        await delay(50);


    }


    await delay(2000);


}

// ======================================
// MACHINE BALL VISIBILITY
// ======================================

function hideMachineBalls(){

    machineBallsVisible = false;

}



function showMachineBalls(){

    machineBallsVisible = true;

}

// ======================================
// ANIMATE MACHINE
// ======================================


function animateMachine(){


    if(!animationRunning){

        return;

    }



const machine =
document.getElementById(
    "machineBalls"
);


const width =
machine.clientWidth;


const height =
machine.clientHeight;


const radius = 15;



lotteryBalls.forEach(ball=>{


    if(ball.selected){

        return;

    }



lotteryBalls.forEach(ball=>{


    if(ball.selected){

        return;

    }

     // Move ball

    ball.x += ball.vx;

    ball.y += ball.vy;



        // Bounce off sides

        if(
            ball.x < radius ||
            ball.x > width - radius
        ){

            ball.vx *= -1;

        }



        // Bounce off top and bottom

        if(
            ball.y < radius ||
            ball.y > height - radius
        ){

            ball.vy *= -1;

        }



        // Keep ball inside machine

        ball.x = Math.max(
            radius,
            Math.min(
                width - radius,
                ball.x
            )
        );


        ball.y = Math.max(
            radius,
            Math.min(
                height - radius,
                ball.y
            )
        );


    });



    renderMachineBalls();



    requestAnimationFrame(
        animateMachine
    );


}




// ======================================
// DRAW BALLS ON SCREEN
// ======================================


function renderMachineBalls(){


    const container =
    document.getElementById(
        "machineBalls"
    );



    if(!container){

        return;

    }

if(!machineBallsVisible){

    container.innerHTML = "";

    return;

}

    container.innerHTML = "";



    lotteryBalls.forEach(ball=>{


        const element =
        document.createElement(
            "div"
        );



        element.className =
"lottery-ball";


if(ball.selected){

    element.classList.add(
        "selected-ball"
    );

}



        element.style.background =
        ball.color;



        element.style.left =
        ball.x + "px";



        element.style.top =
        ball.y + "px";



        container.appendChild(
            element
        );


    });


}
