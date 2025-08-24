// Jquery initiallization
$(document).ready(function(){
    $('.tooltipped').tooltip();
  });

let intro = document.querySelector(".intro");
let logo = document.querySelector(".logo-header");
let logo_span = document.querySelectorAll(".logo");

const password_input = document.getElementById('password');
const toggle_icon = document.getElementById('toggle-password');


// splash page
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        logo_span.forEach((span, idx) => {
            setTimeout(() => {
                span.classList.add("active");
            }, (idx + 1) * 400 )
        });
        setTimeout(() => {
            logo_span.forEach((span, idx) => {
                setTimeout(() => {
                    span.classList.remove("active");
                    span.classList.add("fade");
                }, (idx + 1) * 400)
            })
        }, 1000);

        setTimeout(() => {
            intro.style.top = "100vh";
        }, 2300)

    })
})

// Password Visibility Toggle
toggle_icon.addEventListener('click', () => {
  if (password_input.type === 'password') {
    password_input.type = 'text';
    toggle_icon.textContent = 'visibility';
  } else {
    password_input.type = 'password';
    toggle_icon.textContent = 'visibility_off';
  }
});