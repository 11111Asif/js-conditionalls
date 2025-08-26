const age = 52;
const price = 500;
if(age <= 12){
    console.log('you can eat for free')
}
else if(age >= 60){
    const discount = price * 50 /100;
    const payPrice = price - discount;
    console.log(payPrice)
}
else if(age >= 50){
    const discount = price * 25 /100;
    const payPrice = price - discount;
    console.log(payPrice)
}
else{
    console.log(price)
}