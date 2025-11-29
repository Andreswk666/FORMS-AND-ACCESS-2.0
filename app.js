//Usuario y contraseña válidos

//LOGIN

const usuarioValido = "Andres";
const passwordValido = "1234";
let intentos = 3;

document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault();
    console.log("Se envió el formulario de LOGIN");

    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;
    let msg = document.getElementById("loginMsg");

    if(intentos > 0){

        if(user===usuarioValido && pass===passwordValido){
            msg.textContent="Bienvenido al sistema";
            msg.style.color="green";
        }else{
            intentos--;

            msg.textContent=`Usuario y/o contraseña incorrectos. Intentos 
            restantes: ${intentos}`;
            msg.style.color="red";
        }

        if(intentos===0){
            msg.textContent="Usuario bloqueado por intentos fallidos";
            msg.style.color="darkred";

        }
    }
});

//REGISTER
document.getElementById("registerForm").addEventListener("submit", function(e){
    e.preventDefault();
    console.log("Se envió el formulario REGISTER");

    let nombre = document.getElementById("regName").value; 
    let correo = document.getElementById("regEmail").value;     
    let msg = document.getElementById("regMsg"); 

    msg.textContent = `Usuario ${nombre} registrado con éxito.`; 
    msg.style.color = "green"; 
});


//CONTACTENOS
document.getElementById("contactForm"),addEventListener("submit", function(e){
    e.preventDefault();
    console.log("Se envió el formulario CONTACT");
    

    let nombre = document.getElementById("conName").value; 
    let correo = document.getElementById("conEmail").value; 
    let mensaje = document.getElementById("conMsg").value; 
    let msg = document.getElementById("contactMsg"); 

    msg.textContent = `Gracias ${nombre}, tu mensaje ha sido enviado.`; 
    msg.style.color = "blue"; 
});