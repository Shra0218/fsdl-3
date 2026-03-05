// Change heading text using DOM
document.getElementById("title").innerHTML = "Student Registration Portal";

// Change CSS property using DOM
document.getElementById("title").style.color = "blue";

// Image change function
function changeImage(){
document.getElementById("myImage").src="https://via.placeholder.com/150/ff0000";
}

// Validation
document.getElementById("submitBtn").onclick=function(){

let username=document.getElementById("username").value.trim();
let email=document.getElementById("email").value.trim();
let phone=document.getElementById("phone").value.trim();
let password=document.getElementById("password").value;
let confirmPassword=document.getElementById("confirmPassword").value;

let valid=true;

// Regex
let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,3}$/;
let phoneRegex=/^[0-9]{10}$/;
let passRegex=/^(?=.*[A-Z])(?=.*[0-9])(?=.*[&$#@]).{7,}$/;


// Username validation
if(username===""){
document.getElementById("userError").innerHTML="Username cannot be empty";
valid=false;
}else{
document.getElementById("userError").innerHTML="";
}

// Email validation
if(!emailRegex.test(email)){
document.getElementById("emailError").innerHTML="Invalid email format";
valid=false;
}else{
document.getElementById("emailError").innerHTML="Valid email";
document.getElementById("emailError").style.color="green";
}

// Phone validation
if(!phoneRegex.test(phone)){
document.getElementById("phoneError").innerHTML="Phone must be 10 digits";
valid=false;
}else{
document.getElementById("phoneError").innerHTML="";
}

// Password validation
if(!passRegex.test(password)){
document.getElementById("passError").innerHTML="Password must contain 1 capital, 1 digit, 1 special(&,$,#,@)";
valid=false;
}
else if(password!==confirmPassword){
document.getElementById("passError").innerHTML="Passwords do not match";
valid=false;
}
else{
document.getElementById("passError").innerHTML="";
}

// If valid
if(valid){

document.getElementById("result").innerHTML="Registration Successful!";

// Add a new text node
let newNode=document.createTextNode(" Welcome Student!");
document.getElementById("result").appendChild(newNode);

}

}


// jQuery operations

$(document).ready(function(){

// Change button text
$("#submitBtn").text("Register Now");

// Set background image
$("body").css("background-image","url('https://www.transparenttextures.com/patterns/cubes.png')");

// Add attribute
$("#username").attr("placeholder","Enter your username");

// Access form data
$("#submitBtn").click(function(){
let name=$("#username").val();
console.log("Username:",name);
});

});