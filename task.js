console.log("JavaScript Connected Successfully!");
const menuBar=document.querySelector(".menu-toggle");
const navBar=document.querySelector("#nav-bar");

const contactForm=document.querySelector(".contact-form form");
const formName=document.querySelector("#name");
const formEmail=document.querySelector("#email");

const nameError=document.querySelector("#name-error");
const emailError=document.querySelector("#email-error");
const formSuccess=document.querySelector("#form-success");

const namePattern=/^[A-Za-z ]{3,}$/;
const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/




menuBar.addEventListener("click", ()=>{

    const isMenuOpen= navBar.classList.toggle("show");
    menuBar.setAttribute("aria-expanded", isMenuOpen);
   
});

contactForm.addEventListener("submit" , (event) => {

    event.preventDefault();
    const nameValue = formName.value.trim();
    const isNameValid =namePattern.test(nameValue);

    if (nameValue==="") {
     nameError.textContent="Name is required!";
     nameError.style.color="red";
    }else if (!isNameValid) {
    nameError.textContent = "Please enter a valid name!";
     nameError.style.color="red";

    }else{
     nameError.textContent="Name is entered successfully!";
     nameError.style.color="green";

    }

    const emailValue = formEmail.value.trim();
    const isEmailValid=emailPattern.test(emailValue);


    if (emailValue==="") {
        emailError.textContent="Email is required!";
        emailError.style.color="red";

    }else if(!isEmailValid){
        emailError.textContent="Please enter a valid email!";
        emailError.style.color="red";

    }else{
        emailError.textContent="Email is entered successfully!"
        emailError.style.color="green";

    }

    if (isNameValid && isEmailValid) {

     nameError.textContent = "";
     emailError.textContent = "";

    formSuccess.textContent = "Your form has been submitted successfully!";
    formSuccess.style.color = "green";

    contactForm.reset();

   } else {

    formSuccess.textContent = "";

   }

});