let loginBtn=document.getElementById("loginBtn");
if(loginBtn) {
  loginBtn.addEventListener("click",function() {
    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value;
    if(email=="admin@gmail.com" && password=="admin1234") {
      alert("Login Success");
      window.location.href="admin.html";
    }
    else {
      alert("Wrong email or password");
    }
  });
}
let fleetData=[];
let addBtn=document.getElementById("addFleet");
let main=document.getElementById("main");
if(addBtn) {
  addBtn.addEventListener("click",function() {
    let reg=document.getElementById("reg").value.trim();
    let category=document.getElementById("category").value;
    let driver=document.getElementById("driver").value.trim();
    let available=document.getElementById("available").value;
    if(!reg || !category || !driver || !available) {
      alert("All fields are required");
      return;
    }
    let obj={
      reg,
      category,
      driver,
      available
    };
    fleetData.push(obj);
    document.getElementById("reg").value="";
    document.getElementById("category").value="";
    document.getElementById("driver").value="";
    document.getElementById("available").value="";
    render(fleetData);
  });
}
function render(data) {
  main.innerHTML="";
  data.forEach((item,index)=> {
    let card=document.createElement("div");
    card.className="card";
    card.innerHTML=`
    <img src="https://coding-platform.s3.amazonaws.com/dev/lms/tickets/5e80fcb6-3f8e-480c-945b-30a5359eb40e/JNmYjkVr3WOjsrbu.png"/>
    <h3>${item.reg}</h3>
    <p>Category:$(item.category}</p>
    <p>Driver:$(item.driver}</p>
    <p>Status:$(item.available}</p>
    <button class="update" data-id="${index}">Update Driver</button>
    <button class="toggle" data-id="${index}">Change Availability</button>
    <button class="delete" data-id="${index}">Delete Vehicle</button>
    `;
    main.append(card);
  });
  attachEvents();
}
function attachEvents(){
  document.querySelectorAll(".update").forEach(btn=> {
    btn.addEventListener("click",function() {
      let id=this.dataset.id;
      let newDriver=prompt("Enter new driver name:");
      if(!newDriver || newDriver.trim()=="")
        return;
      fleetData[id].driver=newDriver;
      render(fleetData);
    });
  };
  document.querySelectorAll(".toggle").forEach(btn=> {
    btn.addEventListener("click",function() {
      let id=this.dataset.id;
      fleetData[id].available=
        fleetData[id].available=="Available" ? "Unavailable" : "Available";
      render(fleetData);
    });
  });
  document.querySelectorAll(".delete").forEach(btn=> {
    btn.addEvenListener("click",function() {
      let id=this.dataset.id;
      if(confirm("Are you sure you want to delete?")) {
        fleetData.splice(id,1);
        render(fleetData);
      }
    });
  });
}
let filterCategory=document.getElementById("filterCategory");
let flierAvailability=document.getElementById("filterAvailability");
let clearFilter=document.getElementById("clearFilter");
if(filterCategory) {
  filterCategory.addEventListener("change",applyFilters);
}
if(filterAvailability) {
  filterAvailability.addEventListener("change",applyFilters);
}
function applyFilters() {
  let c=filterCategory.value;
  let a=filterAvailability.value;
  let filtered=fleetData.filter(item=> {
    return (c=="" || item.category==c) && (a=="" || item.availability==a);
  });
  return(filtered);
}
if (clearFilter) {
  clearFilter.addEventListener("click",function() {
    filterCategory.value="";
    filterAvailability.value="";
    render(fleetData);
  });
}
