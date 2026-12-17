const btn = document.querySelector("#btn");
btn.addEventListener("click",()=>{
    document.body.classList.toggle("dark");
    localStorage.setItem("theme",document.body.classList.contains("dark")? "dark" :"light");
    syncThemeButton();
   
})

function syncThemeButton(){
    const checkDark=document.body.classList.contains("dark");
     if(checkDark){
        btn.textContent="☀️";
        btn.setAttribute("aria-label","Switch to light mode");
    }
    else{
        btn.textContent="🌙";
        btn.setAttribute("aria-label","Switch to dark mode");
    }
   
}
const savedTheme = localStorage.getItem("theme");
if(savedTheme === "dark"){
    document.body.classList.add("dark");
}
syncThemeButton();


const form= document.querySelector("#contact-form");

const Name=document.querySelector("#name");
const email=document.querySelector("#email");
const message=document.querySelector("#message");

const nameError=document.querySelector("#name-error");
const emailError=document.querySelector("#email-error");
const messageError=document.querySelector("#message-error");
const formStatus=document.querySelector("#form-status");
const submitBtn = form.querySelector('button[type="submit"]');

form.addEventListener("submit",async (e)=>{
    e.preventDefault();
    const nameValue = Name.value.trim();
    const emailValue=email.value.trim();
    const messageValue=message.value.trim();

    nameError.textContent ="";
    emailError.textContent="";
    messageError.textContent="";
    formStatus.textContent="";
    Name.removeAttribute("aria-invalid");
    email.removeAttribute("aria-invalid");
    message.removeAttribute("aria-invalid");

    let isValid=true;
    let firstInvalid=null;

    if(nameValue===""|| nameValue.length<2){
        nameError.textContent="Name should be atleast of two letters";
        Name.setAttribute("aria-invalid","true");
        isValid=false;
        firstInvalid ??=Name;
    }else{
        Name.removeAttribute("aria-invalid");

    }
    const emailPattern= /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if(emailValue==="" ||!emailPattern.test(emailValue) ){
        emailError.textContent="Enter a valid email address."
        email.setAttribute("aria-invalid","true");
        isValid=false;
        firstInvalid ??=email;
    }else{
        email.removeAttribute("aria-invalid");
    }

    if(messageValue===""||messageValue.length<10){
        messageError.textContent="message should be atleast 10 characters";
        message.setAttribute("aria-invalid","true");
        isValid=false;
        firstInvalid ??=message;
    }else{
        message.removeAttribute("aria-invalid");
    }
    
    if(!isValid){
        firstInvalid.focus();
        return;
    }

    const formData= {
        name:nameValue,
        email:emailValue,
        message:messageValue,
    };
    submitBtn.disabled=true;
    submitBtn.textContent="Sending..."
    try{
        formStatus.textContent ="Sending...";
        const response= await fetch("https://portfolio-smwh.onrender.com/contact",{
            method:"POST",
            headers:{
                "Content-type":"application/json"
            },
            body:JSON.stringify(formData),
        });
        const result= await response.json();
        if(!response.ok){
            formStatus.textContent=result.error||"Something is wrong";
            return;
        }
  
        formStatus.textContent="Message sent successfully";
        form.reset();
    }catch(error){
        console.error("Contact submit error:", error);
        formStatus.textContent="Server can not be connected , retry"
    }
    finally{
        submitBtn.disabled=false;
        submitBtn.textContent="Send message";
    }


})

Name.addEventListener("input",()=>{
    nameError.textContent = "";
    Name.removeAttribute("aria-invalid");
});

email.addEventListener("input",()=>{
    emailError.textContent="";
    email.removeAttribute("aria-invalid");
});

message.addEventListener("input" ,()=>{
    messageError.textContent = "";
    message.removeAttribute("aria-invalid");
})