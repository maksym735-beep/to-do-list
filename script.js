const input = document.getElementById('task-input')
const addBtn = document.getElementById('add-task-btn')
const taskList = document.getElementById('task-list')

const tasks = JSON.parse(localStorage.getItem('tasks')) || []



addBtn.addEventListener('click', () => {
    const taskText = input.value.trim()
    if (taskText !== '') {
        tasks.push({ text: taskText, completed: false })
        save()
        render()
        input.value = ''
    }
})

document.addEventListener('DOMContentLoaded', () => {
    render()

})

const save = () => {
    localStorage.setItem('tasks', JSON.stringify(tasks))

}

const render = () => {
    taskList.innerHTML = ''

    tasks.forEach((task, index) => {
        const newTask = document.createElement('li')
        newTask.textContent = task.text
        if (task.completed) {
            newTask.classList.add('completed')
        }

        newTask.addEventListener('click', () => {
            task.completed = !task.completed
            save()
        newTask.classList.toggle('completed')
    })

    newTask.addEventListener('dblclick', () => {
    tasks.splice(index, 1)
    save()
    render()
    })

    taskList.appendChild(newTask)

    })
}

        



