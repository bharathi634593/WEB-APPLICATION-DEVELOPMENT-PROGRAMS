document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault();

    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();
    const msg = document.getElementById("message");

    const validUser = "bharathi";
    const validPass = "12345";

    if(user === validUser && pass === validPass){
        msg.textContent = "Login successful... Redirecting";
        msg.className = "msg success";

        setTimeout(()=>{
            window.location.href = "login success.html";
        },1000);
    }
    else{
        msg.textContent = "Invalid username or password";
        msg.className = "msg error";
    }
});
