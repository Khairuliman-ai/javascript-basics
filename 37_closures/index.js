// closure = A fucntion defined inside of another function,
//           the inner function has access to the variables
//           and scope of the outher function.
//           Allow for private variables and state maintanance
//           Used frequently in JS frameworks: React, Vue, Angular

function createGame(){

let score = 0;

function increasePoints(points){
    score += points;
    console.log(`+${points} pts`);
}

function decreasePoints(points){
    score -= points;
    console.log(`+${points} pts`);
}

function getPoints(){
    return score;
}

return {increasePoints, decreasePoints, getPoints};

}

const game = createGame();

game.increasePoints(5);
game.decreasePoints(2);
console.log(game.getPoints());
