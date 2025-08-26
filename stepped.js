const price = 4000;
if(price >= 5000){
    const discount = price * 10 / 100;
    const payPrice = price - discount;
    console.log(payPrice);
}
else if(price > 2500){
    const discount = price * 5 /100;
    const payPrice = price - discount;
    console.log(payPrice)
}
else{
    console.log(price)
}