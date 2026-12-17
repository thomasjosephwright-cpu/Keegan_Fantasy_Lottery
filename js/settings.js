// ======================================
// LOTTERY SETTINGS
// ======================================


// Managers participating in the lottery
//
// balls = number of elimination balls
//
// More balls = greater chance of early elimination
//
// Change these values to adjust odds


// ======================================
// MANAGER DATA
// ======================================


let managers = [

    {
        id: generateId(),
        name:"Charlie",
        weight:12,
        color:"#ef4444",
        colorName:"Red",
        draftIndex:0
    },

    {
        id: generateId(),
        name:"Tyrone",
        weight:8,
        color:"#3b82f6",
        colorName:"Blue",
        draftIndex:1
    },

    {
        id: generateId(),
        name:"Thomas",
        weight:6,
        color:"#22c55e",
        colorName:"Green",
        draftIndex:2
    },

    {
        id: generateId(),
        name:"Kyle",
        weight:4,
        color:"#f59e0b",
        colorName:"Orange",
        draftIndex:3
    },

    {
        id: generateId(),
        name:"Alex",
        weight:2,
        color:"#a855f7",
        colorName:"Purple",
        draftIndex:4
    },

    {
        id: generateId(),
        name:"Shane",
        weight:1,
        color:"#ec4899",
        colorName:"Pink",
        draftIndex:5
    }

];


// ======================================
// ID GENERATOR
// ======================================


function generateId(){

    return (
        "manager_" +
        Date.now() +
        "_" +
        Math.floor(
            Math.random()*1000
        )
    );

}


// ======================================
// LOTTERY CONFIGURATION
// ======================================


const lotterySettings = {


    title:
    "Keegan Fantasy Draft Lottery",


    animationSpeed:
    1500,


    simulationRuns:
    10000


};
