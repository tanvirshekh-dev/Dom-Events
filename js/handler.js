document
  .getElementById("btn-update-title")
  .addEventListener("click", function () {
    const updateTitle = document.getElementById("page-title");

    updateTitle.innerText = "Something is Loading";
  });

document
  .getElementById("btn-user-login")
  .addEventListener("click", function () {
    const userInfoElement = document.getElementById("user-info");
    userInfoElement.innerText = "User Login Successfully";
  });
