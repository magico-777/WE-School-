const btn = document.getElementById("btn");

function validate() {
  const names = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("number").value.trim();
  const message = document.getElementById("messageTextArea").value.trim();

  const regexName = /^[a-zA-Z\s]{3,}$/; // \s The space Must be exist

  const regexphone = /^0\d{10}$/;

  const regexEmail = /^[a-zA-Z0-9._%-]+@[a-zA-Z0-9._]+\.[a-zA-Z]{2,}$/;
  //   const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;;

  const regexMessage = /^[a-zA-Z0-9._-\s]{3,}$/;

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const phoneError = document.getElementById("phoneError");
  const messageError = document.getElementById("messageError");

  let valid = true;

  if (regexName.test(names)) {
    nameError.textContent = "";
  } else {
    nameError.textContent = "Enter a valid name";
    valid = false;
  }
  if (regexEmail.test(email)) {
    emailError.textContent = "";
  } else {
    emailError.textContent = "Enter a valid Email";
    valid = false;
  }
  if (regexphone.test(phone)) {
    phoneError.textContent = "";
  } else {
    phoneError.textContent = "Enter a valid number";
    valid = false;
  }
  if (regexMessage.test(message)) {
    messageError.textContent = "";
  } else {
    messageError.textContent = "Enter a valid Message";
    valid = false;
  }
}

btn.addEventListener("click", validate);
