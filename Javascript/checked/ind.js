const cb=document.getElementById("cb");
const gpay=document.getElementById("gpay");
const card=document.getElementById("card");
const cash=document.getElementById("cash");
const mySubmit=document.getElementById("mySubmit");
const sub=document.getElementById("sub");
const pay=document.getElementById("pay");

mySubmit.onclick =function(){
    if(cb.checked){
        sub.textContent=`Subscribed`;
    }
    else{
        sub.textContent=`Not Subscribed`;
    }

    if(gpay.checked){
    pay.textContent=`Payed by G-Pay`;
}
else if(card.checked){
   pay.textContent=`payed by card`;
}
else if(cash.checked){
    pay.textContent=`payed by cash`;
}
else {
    pay.textContent = "Please select a payment method";
  }
}


