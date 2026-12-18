function getComputerChocie(){
    let randomValue = Math.random();
    if (randomValue % 3 === 0){
        return "rock";
    } else if (randomValue % 3 === 1){
        return "paper";
    } else {
        return "scissors";
    }
}

console.log(getComputerChocie());