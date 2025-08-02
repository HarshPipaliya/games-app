export const checkAccuracy = (userGrid: string[][], answerGrid: string[][]) => {
    let correct = 0, total = 0;
    for (let i = 0; i < userGrid.length; i++) {
        for (let j = 0; j < userGrid[i].length; j++) {
            if (answerGrid[i][j] !== null) {
                total++;
                if (userGrid[i][j]?.toUpperCase() === answerGrid[i][j].toUpperCase()) correct++;
            }
        }
    }
    return Math.round((correct / total) * 100);
};