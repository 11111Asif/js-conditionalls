let weight = 68;
let height = 1.70;

let bmi = weight / (height * height)

if(bmi < 18.5){
    console.log('Underweight')
}
else if(bmi <= 24.9){
    console.log('you are normal')
}
else if(bmi <= 29.9){
    console.log('you are overweight')
}
else{
    console.log('you are obese.')
}