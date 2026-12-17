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


        // Create temporary manager pool

        let remaining =
        managers.map(
            manager => ({
                ...manager
            })
        );



        let eliminationOrder = [];



        while(remaining.length > 0){


            const totalWeight =

            remaining.reduce(
                (total,manager)=>
                total + manager.weight,
                0
            );



            let random =

            Math.random()
            *
            totalWeight;



            let selectedManager;



            for(
                const manager of remaining
            ){


                random -= manager.weight;



                if(random <= 0){

                    selectedManager =
                    manager;

                    break;

                }


            }



            eliminationOrder.push(
                selectedManager
            );



            remaining =

            remaining.filter(
                manager =>
                manager.name !==
                selectedManager.name
            );


        }



        // Last eliminated manager
        // gets first pick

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
