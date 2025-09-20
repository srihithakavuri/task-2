
  
    // ---- Contact Form Validation ----
    const form = document.getElementById("contactForm");
    const nameField = document.getElementById("name");
    const emailField = document.getElementById("email");
    const messageField = document.getElementById("message");
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");

    form.addEventListener("submit", function(e) {
      let valid = true;
      nameError.textContent = "";
      emailError.textContent = "";
      messageError.textContent = "";

      if(nameField.value.trim() === "") {
        nameError.textContent = "Name is required";
        valid = false;
      }
      if(emailField.value.trim() === "" || !/\S+@\S+\.\S+/.test(emailField.value)) {
        emailError.textContent = "Valid email is required";
        valid = false;
      }
      if(messageField.value.trim() === "") {
        messageError.textContent = "Message cannot be empty";
        valid = false;
      }

      if(!valid) e.preventDefault();
      else alert("Form submitted successfully! 🚀");
    });

    // ---- To-Do List ----
    const todoInput = document.getElementById("todoInput");
    const addTodoBtn = document.getElementById("addTodo");
    const todoList = document.getElementById("todoList");

    addTodoBtn.addEventListener("click", function() {
      const task = todoInput.value.trim();
      if(task === "") return;

      const li = document.createElement("li");
      li.innerHTML = `
        <span>${task}</span>
        <button class="delete-btn">X</button>
      `;
      todoList.appendChild(li);

      // Clear input
      todoInput.value = "";

      // Delete functionality
      li.querySelector(".delete-btn").addEventListener("click", function() {
        li.remove();
      });
    });
  