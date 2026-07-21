import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getDatabase,
  ref,
  push,
  onValue
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyBIgCFq6Oi9tBI_ysML13mjLVsuhL_yYrA",
  authDomain: "data-student-75853.firebaseapp.com",
  databaseURL: "https://data-student-75853-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "data-student-75853",
  storageBucket: "data-student-75853.firebasestorage.app",
  messagingSenderId: "843911271845",
  appId: "1:843911271845:web:eba8a07a24e0b3efe8444c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Save Data
window.saveData = async function () {

  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;

  if (name === "" || age === "") {
    alert("Please enter Name and Age.");
    return;
  }

  try {
    const studentRef = ref(db, "Students");

    await push(studentRef, {
      name: name,
      age: age
    });

    alert("Data Saved Successfully");

    document.getElementById("name").value = "";
    document.getElementById("age").value = "";

  } catch (err) {
    console.error(err);
    alert(err.message);
  }
};

// Load Data
window.loadData = function () {

  const studentRef = ref(db, "Students");

  onValue(studentRef, (snapshot) => {

    let output = "";

    if (!snapshot.exists()) {
      output = "<p>No Data Found</p>";
    } else {
      snapshot.forEach((childSnapshot) => {
        const data = childSnapshot.val();

        output += `
          <p>
            <b>Name:</b> ${data.name}<br>
            <b>Age:</b> ${data.age}
          </p>
          <hr>
        `;
      });
    }

    document.getElementById("output").innerHTML = output;

  });

};
script js