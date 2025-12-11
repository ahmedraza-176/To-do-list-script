const addbtnb=document.getElementById("addbtn");
const inputbox=document.getElementById("inputbox");
const todolist=document.getElementById("todolist");

let editTodo=null;

// function to add to do
const addtodo=()=>{

const inputtext=inputbox.value;
if(inputtext.length <=0){
    alert("please enter a task");
    return false;
}
if(addbtnb.value==="Edit"){
    editTodo.target.previousElementSibling.innerHTML=inputtext;
    editlocalTodos(inputtext);
    addbtnb.value="Add";
    inputbox.value="";
}else{
    
        // create li p tag
        const li=document.createElement("li");
        const p=document.createElement("p");
        p.innerHTML=inputtext;
        li.appendChild(p);
        // create edit button
        const editbtn=document.createElement("button");
        editbtn.innerText="Edit";
        editbtn.classList.add("btn" ,"editbtn");
        li.appendChild(editbtn);
        // create delete button
        const deletebtn=document.createElement("button");
        deletebtn.innerText="Remove";
        deletebtn.classList.add("btn","deletebtn");
        li.appendChild(deletebtn);
    
    
        todolist.appendChild(li);
        inputbox.value="";
        savelocalTodos(inputtext);
    }
        
    }





// function to update:( edit/remove) to do
const updatetodo = (e) => {
  if(e.target.innerText==="Remove"){
      todolist.removeChild(e.target.parentElement);
      deletelocalTodos(e.target.parentElement);
  }
    if(e.target.innerText ==='Edit'){
        inputbox.value=e.target.previousElementSibling.innerHTML;
        inputbox.focus();
        addbtnb.value="Edit";
        editTodo=e;

    }
};
// function to save to do
const savelocalTodos = (todo)=>{
    let todos;
    if(localStorage.getItem("todos")===null){
        todos=[];
    }else{
        todos=JSON.parse(localStorage.getItem("todos"));
    };
    todos.push(todo);
    localStorage.setItem("todos",JSON.stringify(todos));
    

}

// function to get to do
const getlocalTodos = () => {
     let todos;
    if(localStorage.getItem("todos")===null){
        todos=[];
    }else{
        todos=JSON.parse(localStorage.getItem("todos"));

        todos.forEach(todo => {
            // create li p tag
        const li=document.createElement("li");
        const p=document.createElement("p");
        p.innerHTML=todo;
        li.appendChild(p);
        // create edit button
        const editbtn=document.createElement("button");
        editbtn.innerText="Edit";
        editbtn.classList.add("btn" ,"editbtn");
        li.appendChild(editbtn);
        // create delete button
        const deletebtn=document.createElement("button");
        deletebtn.innerText="Remove";
        deletebtn.classList.add("btn","deletebtn");
        li.appendChild(deletebtn);
    
    
        todolist.appendChild(li);
        
            
        });
    };
    
}

// function to delete local to do
const deletelocalTodos = (todo) => {
      let todos;
    if(localStorage.getItem("todos")===null){
        todos=[];
        `<h2>No to do list found</h2>`
    }else{
        todos=JSON.parse(localStorage.getItem("todos"));
    };
    todos.push(todo);
    localStorage.setItem("todos",JSON.stringify(todos));

    let todotext =todo.children[0].innerHTML;
    let index=todos.indexOf(todotext);
    todos.splice(index>-1);
    todos.splice(index,1);
    localStorage.setItem("todos",JSON.stringify(todos));

    
    
}

const editlocalTodos = (todo) => {
  let todos=JSON.parse(localStorage.getItem("todos"));
  let todoindex=todos.indexOf(todo);
  todo[todoindex]=inputbox.value;
  localStorage.setItem("todos",JSON.stringify(todos));
    

    
}
document.addEventListener("DOMContentLoaded",getlocalTodos);
addbtnb.addEventListener("click",addtodo);
todolist.addEventListener("click",updatetodo);  


    

