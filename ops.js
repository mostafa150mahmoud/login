var InputName = document.getElementById("UserName");
var InputEmail = document.getElementById("UserEmail");
var InputPass = document.getElementById("UserPass");
var SiginBtn = document.getElementById("SiginBtn");
var SumBTN = document.getElementById("SumBTN");
var users = JSON.parse(localStorage.getItem("users")) || [];
SiginBtn.addEventListener("click", function(){
Name = InputName.value.trim();
email = InputEmail.value.trim();
pass = InputPass.value.trim();
if(Name =="" || email =="" || pass == ""){
alert("Please write your name and email and password")
return;}
var newUser = {name : Name, email: email, pass : pass};
var exists = users.some(u=>u.email === email);
if(exists){
    alert("Email already exist!");
    return;
}
users.push(newUser);
localStorage.setItem("users" , JSON.stringify(users));
window.location.href = "home.html";
    })

function valiadForm(element){
    var regex = {
         UserName : /^[a-z]/,
         UserEmail : /^\S+@\S+\.\S+$/,
         UserPass : /^.{8,}$/,};
if(regex[element.id].test(element.value.trim())){
    element.classList.add("is-valid");
    element.classList.remove("is-invalid")
    element.nextElementSibling.classList.add("d-none")
}
else{
     element.classList.remove("is-valid");
    element.classList.add("is-invalid")
    element.nextElementSibling.classList.remove("d-none")   
}}
console.log(document.getElementById("SiginBtn"))