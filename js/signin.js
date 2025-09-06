let email = document.getElementById("email");
let password = document.getElementById("password");
let loginBtn = document.querySelector("button");

let users = [];
if (JSON.parse(localStorage.getItem("users")) != null) {
  users = JSON.parse(localStorage.getItem("users"));
}

loginBtn.addEventListener("click", function (e) {
  e.preventDefault();
  loginUser();
});

// Login function
function loginUser() {
  for (let i = 0; i < users.length; i++) {
    if (
      users[i].email === email.value &&
      users[i].password === password.value
    ) {
      Swal.fire({
        icon: "success",
        title: "Welcome",
        text: `Hello ${users[i].name}`,
        showConfirmButton: false,
        timer: 1500,
      });
      localStorage.setItem("loginUser", JSON.stringify(users[i]));
      setTimeout(function () {
        location.href = "home.html";
      }, 2000);
      return;
    }
  }
  Swal.fire({
    icon: "error",
    title: "Invalid login",
    text: "Email or password is incorrect",
  });
  email.classList.add("is-invalid");
  password.classList.add("is-invalid");
}
