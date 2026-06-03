let taskInput= document.getElementById('task-input');
let addBtn= document.getElementById('add-btn');
let taskList= document.getElementById('task-list'); 
function addTask(){
    let taskText=taskInput.Value.trim();
    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }
    // Create a new list item (li)
    let li = document.createElement('li');
    // Create a checkbox to mark as completed
    let checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.addEventListener('change', function() {
        if(checkbox.checked){
            li.classList.add('completed')
        }
        else{
            li.classList.remove('completed')
        }
    })
    let span = document.createElement('span');
    span.textContent = taskText; 
     
    //create a delete button
    let deleteBtn = document.createElement('button');
    deleteBtn.textContent='Delete';
    deleteBtn.className='delete-btn';
    deleteBtn.addEventListener('click', function() {
        taskList.removeChild(li);
    })

    // Add elements to the list item
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    // Add the list item to the task list
    taskList.appendChild(li);

    // Clear the input field
    taskInput.value = '';
}
