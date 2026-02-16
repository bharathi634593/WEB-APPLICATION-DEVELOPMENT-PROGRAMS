const form=document.getElementById('regForm');
const nameInput=document.getElementById('name');
const emailInput=document.getElementById('email');
const ageInput=document.getElementById('age');
const btn=document.getElementById('btn');

const nameMsg=document.getElementById('nameMsg');
const emailMsg=document.getElementById('emailMsg');
const ageMsg=document.getElementById('ageMsg');

function error(el,msg,box){box.textContent=msg;el.classList.add('shake');setTimeout(()=>el.classList.remove('shake'),300);return false}
function ok(box){box.textContent="";return true}

function validateName(){return nameInput.value.trim().length<3?error(nameInput,'Minimum 3 characters',nameMsg):ok(nameMsg)}
function validateEmail(){return /^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(emailInput.value)?ok(emailMsg):error(emailInput,'Invalid email format',emailMsg)}
function validateAge(){const a=parseInt(ageInput.value);return(!a||a<18||a>60)?error(ageInput,'Age 18 - 60 only',ageMsg):ok(ageMsg)}

nameInput.addEventListener('input',validateName);
emailInput.addEventListener('input',validateEmail);
ageInput.addEventListener('input',validateAge);

form.addEventListener('submit',e=>{
e.preventDefault();
if(validateName()&&validateEmail()&&validateAge()){
btn.classList.add('loading');
btn.textContent='Creating Account...';
setTimeout(()=>window.location.href='account_created.html',1200);
}
});
