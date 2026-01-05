const userInput=document.getElementById("user-input")
const todolist = document.getElementById("todolist")

function add(){
    if(userInput.value === ''){
        alert("Add a task first!")
    }
    else{
        let list = document.createElement("li");
        list.innerHTML = userInput.value;
        todolist.appendChild(list);
        let span = document.createElement("span");
        span.innerHTML = "Delete";
        list.appendChild(span)
    }
    userInput.value = '';
    saveData();
}

todolist.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");   
        saveData();
    }
    else if(e.target.tagName==="SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
},false);

function saveData(){
    localStorage.setItem("data",todolist.innerHTML)
}
function showTask(){
    todolist.innerHTML=localStorage.getItem("data");
}

showTask();