let logoutBtn = document.getElementById("logoutBtn")
let username =   document.getElementById("userName")


let user = JSON.parse(localStorage.getItem("loginUser"));
if (!user) {
  location.href = "index.html";
} else {
  username.innerHTML = user.name ;
}
logoutBtn.addEventListener("click", function () {
localStorage.removeItem("loginUser");
location.href = "index.html";
});