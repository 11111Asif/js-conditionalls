const age = 62;
const price = 800;
const isStudent = false;
if(age <= 10){
    console.log('you can ticket for free')
}
else if(isStudent){
    const discount = price * 50 /100;
    const payPrice = price - discount;
    console.log(payPrice)
}
else if(age >= 60){
    const discount = price * 15 /100;
    const payPrice = price - discount;
    console.log(payPrice)
}
else{
    console.log(price)
}