let data = JSON.parse(localStorage.getItem("notes")) || [];

const showFormBtn = document.querySelector("#showFormBtn");
const overlay = document.querySelector(".overlay");
const form = document.querySelector(".form");
const addNoteBtn = document.getElementById("addNoteBtn");
const textarea = document.querySelector("textarea");
const notesContainer = document.querySelector(".notes-container");

// أزرار العدادات
const countAll = document.querySelector(".btn-gray span");
const countPending = document.querySelector(".btn-yellow span");
const countDone = document.querySelector(".btn-green span");

// === 1. عرض الفورم ===
showFormBtn.addEventListener("click", () => {
  overlay.classList.add("showOverlay");
  form.style.bottom = "0%";
});

overlay.addEventListener("click", () => {
  overlay.classList.remove("showOverlay");
  form.style.bottom = "-100%";
});

// === 2. إضافة ملاحظة جديدة ===
function addNewNote(text) {
  if (text.trim() === "") return;

  const newNote = {
    text: text.trim(),
    createdAt: new Date().toISOString(),
    status: "pending",
  };

  data.push(newNote);
  localStorage.setItem("notes", JSON.stringify(data));
}

// === 3. عند الضغط على زر الإضافة ===
addNoteBtn.addEventListener("click", () => {
  const text = textarea.value;
  addNewNote(text);
  textarea.value = "";
  overlay.classList.remove("showOverlay");
  form.style.bottom = "-100%";
  addNotes(data);
});

// === 4. عرض الملاحظات ===
function addNotes(notesList) {
  notesContainer.innerHTML = "";

  notesList.forEach((note) => {
    const noteClass = note.status === "done" ? "note change" : "note note-pending";
    const noteHTML = `
      <div class="${noteClass}">
        <p>${note.text}</p>
        <button></button>
        <span>${note.createdAt}</span>
      </div>`;
    notesContainer.innerHTML += noteHTML;
  });

  clickbtn();
  updateCount();
}

// === 5. تغيير حالة الملاحظة ===
function clickbtn() {
  const btns = document.querySelectorAll(".note button");

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const noteDiv = btn.parentElement;
      const noteText = noteDiv.querySelector("p").textContent;
      const note = data.find((n) => n.text === noteText);

      if (note) {
        // تبديل الحالة
        note.status = note.status === "pending" ? "done" : "pending";
        noteDiv.classList.toggle("change"); 
        noteDiv.classList.toggle("note-pending");
      }

      localStorage.setItem("notes", JSON.stringify(data));
      updateCount();
    });
  });
}

// === 6. تحديث العدادات ===
function updateCount() {
  countAll.textContent = data.length;
  countPending.textContent = data.filter((n) => n.status === "pending").length;
  countDone.textContent = data.filter((n) => n.status === "done").length;
}
searchInput=document.querySelector('.search_input')
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();

  if (query === "") {
    addNotes(data); // إذا الخانة فارغة، عرض كل الملاحظات
  } else {
    const filteredNotes = data.filter(note =>
      note.text.toLowerCase().includes(query)
    );
    addNotes(filteredNotes); // عرض الملاحظات اللي فيها النص
  }
});

// === 7. تحميل الصفحة ===
window.addEventListener("DOMContentLoaded", () => {
  addNotes(data);
});

































































// const data = [];
// const jsonData = JSON.stringify(data);


// const showFormBtn = document.querySelector("#showFormBtn");
// const overlay = document.querySelector(".overlay");
// const form = document.querySelector(".form");

// showFormBtn.addEventListener("click", () => {
//   overlay.classList.add("showOverlay");
//   form.style.bottom = "0%";
// });

// overlay.addEventListener("click", () => {
//   overlay.classList.remove("showOverlay");
//   form.style.bottom = "-100%";
// });

// function addNewNote(text) {
//   if (text.trim() === "") {
//     return;
//   }

//   const newNote = {
//     text: text.trim(),
//     createdAt: new Date().toISOString(),
//     status: "pending",
//   };

//   data.push(newNote);
// localStorage.setItem("notes", JSON.stringify(data));
// }

// // get add button
// const addNoteBtn = document.getElementById("addNoteBtn");
// const textarea = document.querySelector("textarea");

// addNoteBtn.addEventListener("click", () => {
//   const text = textarea.value;
//   addNewNote(text);
//   textarea.value = "";
//   overlay.classList.remove("showOverlay");
//   form.style.bottom = "-100%";
//   addNotes(data);
// });

// const notesContainer = document.querySelector(".notes-container");

// function addNotes(jsonData) {
//   let btnAll = document.querySelector(".btn-gray span")
//   let resultPadin = document.querySelector(".btn-yellow span")


//   let c = 0
//   notesContainer.innerHTML = "";
//   jsonData.forEach((note) => {
//     const noteHTML = `<div class="note note-pending">
//                     <p>${note.text}</p>
//                     <button></button>
//                     <span>${note.createdAt}</span>
//                   </div>`;
//     notesContainer.innerHTML += noteHTML;
//   });

// }


// function clickbtn() {

//   let resultDone = document.querySelector(".btn-green span")
//   let btns = document.querySelectorAll(".note button")

//   btns.forEach((btn) => {

//     btn.addEventListener("click", () => {
//       btn.parentElement.classList.add("change");
//       let doneCount = document.querySelectorAll(".note.change").length;
//       resultDone.textContent = doneCount

      
//     })
//   })
// }
// clickbtn()







// // function pending() {

// //   let resultPadin = document.querySelector(".btn-yellow span")
// //   let doneCount = document.querySelectorAll(".note.change").length;
// //   let all = document.querySelectorAll(".note").length;
// //   let r = all - doneCount
// //   resultPadin.textContent = r
// // }

// // function rechercher() {

// //   let champRecherche = document.querySelector('.search_input')
// //   champRecherche.addEventListener("input", () => {
// //     let resultat = data.filter(note => note.text[0] == champRecherche.value[0])
// //     addNotes(resultat)

// //   })
// //   champRecherche.addEventListener("blur", () => {
// //     addNotes(data)
// //   })

// // }
// // rechercher()


