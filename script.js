const emailForm = document.getElementById('emailForm');
const emailInput = document.getElementById('emailInput');
const maskedEmail = document.getElementById('maskedEmail');

function maskEmail(emailInput){
let length = emailInput.indexOf("@");
let sliced = emailInput.slice(1,(length -1))
let replaced  = sliced.replace(sliced,"*");
let repeated = replaced.repeat(sliced.length)
return (emailInput.replace(sliced , repeated));
}

emailForm.addEventListener('submit',(e)=>{
    e.preventDefault();
    const emailValue = emailInput.value;
    const maskedValue = maskEmail(emailValue);
    maskedEmail.textContent = `Masked Email: ${maskedValue}`;
})