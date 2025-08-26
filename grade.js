function getGrade (score) {
    if(score >= 90 && score <= 100){
        return 'A'
    }
    else if(score >= 80 && score <= 89){
        return 'B'
    }
     else if(score >= 70 && score <= 79){
        return 'C'
    }
     else if(score >= 60 && score <= 69){
        return 'D'
    }
     else if(score >= 50 && score <= 59){
        return 'E'
    }
    else if(score >= 0 && score <= 49){
        return 'F'
    }
    else{
        return "Invalid score!";
    }
}

console.log("Score: 97 → Grade:", getGrade(97));
console.log("Score: 84 → Grade:", getGrade(84));
console.log("Score: 79 → Grade:", getGrade(79));
console.log("Score: 62 → Grade:", getGrade(62));
console.log("Score: 55 → Grade:", getGrade(55));
console.log("Score: 37 → Grade:", getGrade(37));
console.log("Score: 120 → Grade:", getGrade(120));