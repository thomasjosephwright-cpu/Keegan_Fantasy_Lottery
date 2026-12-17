// ======================================
// MACHINE ANALYSIS SIMULATOR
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



    const firstPickResults = {};



    managers.forEach(
    manager => {

        firstPickResults[
            manager.name
        ] = 0;

    });



    for(
        let i = 0;
        i < simulationCount;
        i++
    ){


        let pool = [];



        managers.forEach(
        manager => {


            for(
                let j = 0;
                j < manager.weight;
                j++
            ){

                pool.push(manager);

            }


        });



        let eliminationOrder = [];



        while(pool.length){


            const index =

            Math.floor(
                Math.random()
                *
                pool.length
            );


            eliminationOrder.push(
                pool[index]
            );


            pool.splice(
                index,
                1
            );


        }



        const firstPick =

        eliminationOrder[
            eliminationOrder.length - 1
        ];



        firstPickResults[
            firstPick.name
        ]++;


    }



    displaySimulationResults(
        firstPickResults,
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


    const container =
    document.getElementById(
        "simulationResults"
    );


    let html = "";



    Object.keys(results)

    .sort(
        (a,b)=>
        results[b]-results[a]
    )

    .forEach(
    (name,index)=>{


        const manager =
        managers.find(
            m =>
            m.name === name
        );


        const percentage =

        (
            results[name]
            /
            simulationCount
            *
            100
        ).toFixed(1);



        html +=

        `
        <div class="simulation-result">


        <strong
        style="
        color:${manager.color};
        text-shadow:
        0 0 10px ${manager.color};
        "
        >

        ${getMedal(index+1)}
        ${index > 2 ? index+1 + "." : ""}
        ${name}

        </strong>


        <br>

        ${results[name]}
        first picks
        (${percentage}%)


        </div>

        `;


    });



    container.innerHTML =
    html;


}
