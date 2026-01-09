export function withoutDelegation() {
  const buttons = document.querySelectorAll(".delete");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      console.log("Button clicked");
    });
  });
}

export function withDelegation() {
  const list = document.getElementById("todo-list");

  list?.addEventListener("click", (e) => {
    const target = e.target as HTMLElement;

    if (target.classList.contains("delete")) {
      console.log("Button clicked");
    }
  });
}

export function setupUserList() {
  const userList = document.querySelector(".user-list");

  userList?.addEventListener("click", (e) => {
    const target = e.target as HTMLElement;
    const userId = target.dataset.id;

    if (target.classList.contains("delete-btn")) {
      console.log(`Delete user ${userId}`);
    }

    if (target.classList.contains("edit-btn")) {
      console.log(`Edit user ${userId}`);
    }
  });
}
