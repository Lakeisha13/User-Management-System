const API = "http://localhost:5000/api/users";

// ➕ ADD OR UPDATE USER
async function addUser() {
  try {
    const user = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      age: document.getElementById("age").value,
      hobbies: document.getElementById("hobbies").value.split(","),
      bio: document.getElementById("bio").value,
      userId: Date.now().toString()
    };

    console.log("Sending:", user);

    let res;

    // 🔄 EDIT or ADD
    if (window.editId) {
      res = await fetch(`${API}/${window.editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user)
      });
      window.editId = null;
    } else {
      res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user)
      });
    }

    const data = await res.json();

    // 🔥 SHOW BACKEND ERROR PROPERLY
    if (!res.ok) {
      console.error("Backend Error:", data);
      alert("Error: " + JSON.stringify(data));
      return;
    }

    console.log("Response:", data);
    alert("User Added / Updated Successfully ✅");

    loadUsers();

    // 🧹 CLEAR FORM
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("age").value = "";
    document.getElementById("hobbies").value = "";
    document.getElementById("bio").value = "";

  } catch (err) {
    console.error("ERROR:", err);
    alert("Error adding user ❌");
  }
}

// 📥 LOAD USERS
async function loadUsers() {
  try {
    const search = document.getElementById("search").value || "";

    const res = await fetch(`${API}?search=${search}`);
    const data = await res.json();

    const container = document.getElementById("users");
    container.innerHTML = "";

    data.forEach(u => {
      container.innerHTML += `
        <div class="card">
          <h3>${u.name}</h3>
          <p>${u.email}</p>
          <p>Age: ${u.age}</p>
          <p>Hobbies: ${u.hobbies.join(", ")}</p>
          <button onclick="editUser('${u._id}', '${u.name}', '${u.email}', '${u.age}', '${u.hobbies}', '${u.bio}')">Edit</button>
          <button onclick="deleteUser('${u._id}')">Delete</button>
        </div>
      `;
    });

  } catch (err) {
    console.error("Load Error:", err);
  }
}

// ❌ DELETE USER
async function deleteUser(id) {
  try {
    await fetch(`${API}/${id}`, {
      method: "DELETE"
    });

    loadUsers();

  } catch (err) {
    console.error("Delete Error:", err);
  }
}

// ✏️ EDIT USER
function editUser(id, name, email, age, hobbies, bio) {
  document.getElementById("name").value = name;
  document.getElementById("email").value = email;
  document.getElementById("age").value = age;
  document.getElementById("hobbies").value = hobbies;
  document.getElementById("bio").value = bio;

  window.editId = id;
}

// 🚀 INITIAL LOAD
loadUsers();