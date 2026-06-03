let meds = JSON.parse(localStorage.getItem("meds")) || [];

function addMedicine(){
  let name = document.getElementById("medicine").value;
  let time = document.getElementById("time").value;

  if(name === "" || time === ""){
    alert("Enter details bro");
    return;
  }

  meds.push({name, time});
  localStorage.setItem("meds", JSON.stringify(meds));

  display();
}

function display(){
  let list = document.getElementById("list");
  if(!list) return;

  list.innerHTML = "";

  meds.forEach(m => {
    let li = document.createElement("li");
    li.innerText = m.name + " - " + m.time;
    list.appendChild(li);
  });
}

function goHistory(){
  window.location.href = "history.html";
}

display();