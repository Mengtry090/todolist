const formEl = document.querySelector(".form");
const list_input = document.querySelector(".input");
const ulEl = document.querySelector(".lists")
const des = document.querySelector(".des");
formEl.addEventListener("submit", (event)=>{
    event.preventDefault();
    toDolist();
})



const savelists = JSON.parse(localStorage.getItem("list")) || []
savelists.forEach(element => {
    toDolist(element)
    
});
console.log(savelists);



function toDolist(element){
    let list = list_input.value;
    const liEl = document.createElement("li");
    const checkBth = document.createElement("input");
    checkBth.type = "checkbox";
    if(element){
        list = element.name;
    }
    if(element && element.checked){
        liEl.classList.add("checked")
        checkBth.checked = true;
    }
   
    ulEl.appendChild(liEl);
    
    liEl.textContent = list;
    
    liEl.appendChild(checkBth);
    checkBth.classList.add("check");

    const trashBth = document.createElement("div");
    trashBth.innerHTML = `<i class="fa-solid fa-trash">`
    liEl.appendChild(trashBth);
    
    

    checkBth.addEventListener("change", () =>{
        liEl.classList.toggle("checked");
        updatelocalstorage();
    })
    trashBth.addEventListener("click", () =>{
        liEl.remove();
        updatelocalstorage();
    })
    updatelocalstorage();
    list_input.value = "";
    des.style.display = "none";
   
    
}


function updatelocalstorage(){
    const liEls = document.querySelectorAll("li");
    let list = [];
    liEls.forEach(li => {
        list.push({
            name : li.innerText,
            checked : li.classList.contains("checked")
        })
    })
    localStorage.setItem("list", JSON.stringify(list))

    
}

