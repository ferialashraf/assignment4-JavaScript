let username = document.getElementById("newUsername");
let email = document.getElementById("email");
let password = document.getElementById("newPassword");
let submitBtn = document.querySelector('button')

let users = []  

if (JSON.parse(localStorage.getItem('users')) != null) {
  users = JSON.parse(localStorage.getItem('users'))
}
// ============= Prevent Default ==================
  submitBtn.addEventListener("click", function(e) {
    e.preventDefault(); 
    addUser()
  })
// ============= Submit Event =====================

  function addUser() {
  if (!validateName()) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Username must be 3–20 characters and contain only letters, numbers, or underscores.",
    });
    return;
  }
  if (!validateEmail()) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Please enter a valid Email",
    });
    return;
  }
  if (!validatePassword()) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "No Special Characters Please",
    });
    return;
  }
  if (emailExist(email)) {
  Swal.fire({
    icon: "error",
    title: "Email already exists",
    text: "Please use a different email.",
  });
  email.classList.add("is-invalid");
  return;
}

  let user = {
    name : username.value,
    email : email.value,
    password : password.value
  }
  users.push(user)
  localStorage.setItem('users',JSON.stringify(users))
  emailExist()
  clearForm()
    Swal.fire({
    position: "center",
    icon: "success",
    title: "Your Account has been created",
    showConfirmButton: false,
    timer: 1500,
  });
  }

function emailExist(checkEmail) {
  for (let i = 0; i < users.length; i++) {
  if (users[i].email.toLowerCase() === checkEmail.value.toLowerCase() ) {
    return true
    }
  }
  return false
}


function clearForm() {
  username.value = ''
  email.value = ''
  password.value = ''
}

function validateName() {
  let regex = /^[a-zA-Z0-9_]{3,20}$/  
  if (regex.test(username.value)) {
    username.classList.add("is-valid")
    username.classList.remove("is-invalid")
    return true
  }else{
    username.classList.add("is-invalid")
    username.classList.remove("is-valid")
    return false
  }
  
}
  function validateEmail() {
    let regex = /^\S+@\S+\.\S+$/;
    if (regex.test(email.value)) {
    email.classList.add("is-valid")
    email.classList.remove("is-invalid")
    return true
  }else{
    email.classList.add("is-invalid")
    email.classList.remove("is-valid")
    return false
  }
  }
  function validatePassword() {
    let regex =/^(?=.*[A-Za-z]).{6,}$/;
    if (regex.test(password.value)) {
    password.classList.add("is-valid")
    password.classList.remove("is-invalid")
    return true
  }else{
    password.classList.add("is-invalid")
    password.classList.remove("is-valid")
    return false
  }
  }
  
