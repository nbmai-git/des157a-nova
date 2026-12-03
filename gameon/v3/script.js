(function(){
    'use strict';
    console.log('reading JS');

    const startGame = document.querySelector('#startgame');
    const gameControl = document.querySelector('#gamecontrol');
    const game = document.querySelector('#game');
    const score = document.querySelector('#score');
    const actionArea = document.querySelector('#actions');

    //added sprites
    const player1 = document.querySelector('.character1');
    const player2 = document.querySelector('.character2');

    const gameData = { //all dice roll options, all have custom visuals
	dice: ['1.GIF', '2.GIF', '3.GIF', 
		   '4.GIF', '5.GIF', '6.GIF'],
	players: ['Player One', 'Player Two'],
	score: [0, 0],
	roll1: 0,
	roll2: 0,
	rollSum: 0,
	index: 0, //starts at player 1 on default, 0
	gameEnd: 29
};


   const p1score = document.querySelector('.health1');
   const p2score = document.querySelector('.health2');

    let health1 = 30 - parseInt(gameData.score[1]);
    let health2 = 30 - parseInt(gameData.score[0]);

      
function setUpTurn() {
    p1score.innerHTML = `Player One: ${health1}`;
    p2score.innerHTML = `Player Two: ${health2}`;

    game.innerHTML = `<p id ="playerturn">${gameData.players[gameData.index]}'s turn</p>`;
    actionArea.innerHTML = '<button id = "roll"></p>';
    document.querySelector('#roll').addEventListener('click', function (){
        throwDice();
    });
};

startGame.addEventListener('click', function() {
    gameData.indec = Math.round(Math.random());
    console.log(gameData.index);

    gameControl.innerHTML = '<h2></>';
    gameControl.innerHTML += '<button id = "quit">Quit</>';

    document.querySelector('#quit').addEventListener('click', function () {
        location.reload();     
    });

setUpTurn();

});


function throwDice() {
    actionArea.innerHTML = '';
    gameData.roll1 = Math.floor(Math.random()*6)+1;
    gameData.roll2 = Math.floor(Math.random()*6)+1;
    game.innerHTML = `<p id = "playerturn">${gameData.players[gameData.index]}'s turn</p>`;
    game.innerHTML += `<img id = "die" src = "images/${gameData.dice[gameData.roll1-1]}"> <img id = "die" src = "images/${gameData.dice[gameData.roll2-1]}">`;
    gameData.rollSum = gameData.roll1 + gameData.roll2

    if (gameData.rollSum === 2) {
            game.innerHTML += '<p>Oh snap! Snake eyes!</p>';
            gameData.index ? (gameData.index = 0) : (gameData.index = 1);
            setTimeout(setUpTurn, 1000);
    }
    else if (gameData.roll1 === 1 || gameData.roll2 === 1)  {
        //rememeber this, changes turn; below is if player is 0/1, change
            gameData.index ? (gameData.index = 0) : (gameData.index = 1);
            game.innerHTML += `<p>Sorry, one of your rolls was a one, switching to ${gameData.players[gameData.index]}</p>`;
            setTimeout(setUpTurn, 1000);
    }
    else {
            console.log('neither die was a 1, game continues')
            gameData.score[gameData.index] = gameData.score[gameData.index] + gameData.rollSum;
            actionArea.innerHTML = '<button id = "rollagain"></button><button id = "pass"></button>'; 
            showCurrentScore();
            document.querySelector('#rollagain').addEventListener('click', function() {
            throwDice();
    });

        document.querySelector('#pass').addEventListener('click', function() {
        gameData.index ? (gameData.index = 0) : (gameData.index = 1);
        setUpTurn();
    })
     checkWinningCondition();
} 
}//end of throw dice



//add if statements for different score counts in here i.e sprite changes
function checkWinningCondition() {
    //experiment here
      if(gameData.score[gameData.index] >= 3) { 
            console.log(`${gameData.players[gameData.index]} attacked!`);
            //document.querySelector('#character1').classList.add('injured');
            player1.classList.add('injured');
      }
 
      //health numbe

    //keep below
    if(gameData.score[gameData.index] > gameData.gameEnd) {
        score.innerHTML = `<h2>${gameData.players[gameData.index]} wins with ${gameData.score[gameData.index]} points!`;

        actionArea.innerHTML = '';
        game.innerHTML = '<div id="restart"></div>';
        //document.querySelector('#quit').innerHTML = 'New Game?';
    } else {
        showCurrentScore();
    }
}

function showCurrentScore() {
      score.innerHTML = `<p>The score is currently <strong>${gameData.players[0]}: ${gameData.score[0]}</strong> and <strong> ${gameData.players[1]}: ${gameData.score[1]}</strong></p>`;
}

})();