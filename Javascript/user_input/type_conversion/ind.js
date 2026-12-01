//using html input-box

let nam;
let ps;
document.getElementById("submit").onclick = function(){
nam=document.getElementById("name1").value;
ps=document.getElementById("pass").value;
document.getElementById("heading").textContent=`Welcome ${nam}`
console.log(nam);
console.log(ps);
}
