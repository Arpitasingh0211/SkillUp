// let button = document.querySelector(".button");
// let nameInput = document.querySelector(".name");
// let email = document.querySelector(".email");
// let password = document.querySelector(".password");

// let flag = 0;
// button.addEventListener("click",function(){
//     if(flag == 0){
//         button.innerHTML = "Submited";
//         button.style.backgroundColor = "green";
//         button.style.color = "white";
//         flag = 1;
//         alert("Your form has been submited");

//     }
//     else{
//         button.innerHTML = "Submit your form";
//         button.style.backgroundColor = "transparent";
//         button.style.color = "black";
//         flag = 0;
//     }

// })


const container = document.querySelector('.container');
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');

registerBtn.addEventListener('click', () => {
    container.classList.add('active');
});

loginBtn.addEventListener('click', () => {
    container.classList.remove('active');
});

