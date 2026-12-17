// ======================================
// APPLICATION START
// ======================================


document.addEventListener(
"DOMContentLoaded",
()=>{


initialiseLottery();

updateDashboard();

renderManagerEditor();

setLotteryState(
    "idle"
);



document
.getElementById(
    "saveManagers"
)
.addEventListener(
"click",
()=>{


    saveManagerSettings();


});



document
.getElementById(
    "addManager"
)
.addEventListener(
"click",
()=>{


    addManager();


});



document
.getElementById(
    "startButton"
)
.addEventListener(
"click",
()=>{


    startLottery();


});


});




// ======================================
// REMOVE MANAGER BUTTONS
// ======================================


document
.addEventListener(
"click",
event=>{


    if(
        event.target.classList
        .contains(
            "remove-manager"
        )
    ){

        removeManager(
            event.target.dataset.id
        );

    }


});
