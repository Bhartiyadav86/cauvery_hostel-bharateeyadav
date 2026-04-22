let answer;

// CAPTCHA generate
function generateCaptcha(){
    let a = Math.floor(Math.random()*10)+1;
    let b = Math.floor(Math.random()*10)+1;
    answer = a * b;
    document.getElementById("captchaQ").innerText = a + " × " + b + " = ?";
}

// LOGIN
function login(){
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    let cap = document.getElementById("captchaInput").value;

    if(cap != answer){
        alert("Wrong CAPTCHA");
        generateCaptcha();
        return;
    }

    if(user === "admin" && pass === "1234"){
        alert("Login Successful");
    }else{
        alert("Invalid Credentials");
    }
}

// LEAVE
function submitLeave(){
    alert("Leave Submitted Successfully!");
}

// run captcha
generateCaptcha();