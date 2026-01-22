const emailList = document.getElementById("email-list");
const apiUrl = "https://flynn.boolean.careers/exercises/api/random/mail";
const button = document.getElementById("load-emails");

function loadEmails() {
  emailList.innerHTML = "";

  // Genero 10 email
  for (let i = 0; i < 10; i++) {
    fetch(apiUrl)
      .then((response) => response.json())
      .then((data) => {
        const li = document.createElement("li");
        li.textContent = data.response;
        emailList.appendChild(li);
      });
  }
}

button.addEventListener("click", loadEmails);
