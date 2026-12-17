// ======================================
// LOTTERY SIMULATOR
// ======================================


const simulateButton =
document.getElementById(
    "simulateButton"
);



if(simulateButton){


simulateButton.addEventListener(
    "click",
    runSimulation
);


}



// ======================================
// RUN SIMULATION
// ======================================


function runSimulation(){


    const simulationCount =

    Number(
        document.getElementById(
            "simulationCount"
        ).value
    );


    const results = {};


    managers.forEach(manager=>{

        results[manager.name] = 0;

    });



    for(
        let i = 0;
        i < simulationCount;
        i++
    ){


        let pool = [];


        // Build weighted ball pool

        managers.forEach(manager=>{


            for(
                let j = 0;
                j < manager.weight;
                j++
            ){

                pool.push(manager);

            }


        });



        let eliminationOrder = [];



        while(pool.length > 0){


            const index =

            Math.floor(
                Math.random()
                *
                pool.length
            );


            const selected =
            pool[index];


            eliminationOrder.push(
                selected
            );


            pool.splice(
                index,
                1
            );


        }



// The last eliminated player
// receives first draft pick

const winner =
eliminationOrder[
    eliminationOrder.length - 1
];


results[winner.name]++;



    displaySimulationResults(
        results,
        simulationCount
    );


}




// ======================================
// DISPLAY RESULTS
// ======================================


function displaySimulationResults(
    results,
    simulationCount
){


    const output =
    document.getElementById(
        "simulationResults"
    );


    let html = "";


Object.keys(results)

.sort(
    (a,b)=>
    results[b]-results[a]
)

.forEach(name=>{


    const wins =
    results[name];


    const percentage =
    (
        wins /
        simulationCount *
        100
    ).toFixed(1);



    html +=

    `
    <p>
    ${name}:
    ${wins}
    times
    (${percentage}%)
    </p>
    `;


});


    output.innerHTML = html;


}
