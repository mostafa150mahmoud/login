var inputEmail = document.getElementById("userEmail");
var inputPass = document.getElementById("userPass");
var logintBtn = document.getElementById("logintBtn");
var signBtn = document.getElementById("sumBTN");
var users = JSON.parse(localStorage.getItem("users")) || [];
logintBtn.addEventListener("click", function(){
email = inputEmail.value.trim();
pass = inputPass.value.trim();
if(email =="" || pass == ""){
alert("Please write your email and password")
return;}
var found = false;
for( var i = 0; i < users.length; i++){
    if( users[i].email == email && users[i].pass == pass){
found =true;
localStorage.setItem("currentUser" , JSON.stringify(users[i]))
window.location.href = "home.html";
    }}})
    signBtn.addEventListener("click", function(){
        window.location.href = "sign.html";
    })
function valiadForm(element){
    var regex = {
         userEmail : /^\S+@\S+\.\S+$/,
         userPass : /^.{8,}$/,};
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





