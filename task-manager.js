const API_BASE = 'http://localhost:5000';
let token = null;

// Login
document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    try {
        const res = await fetch(`${API_BASE}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await res.json();
        if (res.ok) {
            token = data.token;
            document.getElementById('login-section').classList.add('hidden');
            document.getElementById('tasks-section').classList.remove('hidden');
            loadTasks();
        } else {
            document.getElementById('login-error').textContent = data.error;
            document.getElementById('login-error').classList.remove('hidden');
        }
    } catch (err) {
        
        console.error(err);
    }
});

// Load Tasks
async function loadTasks() {
    const res = await fetch(`${API_BASE}/tasks`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const tasks = await res.json();
    const list = document.getElementById('tasks-list');
    list.innerHTML = '';
    tasks.forEach(task => {
        const div = document.createElement('div');
        div.className = `task ${task.completed ? 'completed' : ''}`;
        div.innerHTML = `
            <h3>${task.title}</h3>
            <p>${task.description || 'No description'}</p>
            <button onclick="toggleComplete('${task.id}', ${task.completed})">${task.completed ? 'Mark Incomplete' : 'Mark Complete'}</button>
            <button onclick="deleteTask('${task.id}')">Delete</button>
        `;
        list.appendChild(div);
    });
}

// Add Task
document.getElementById('task-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    await fetch(`${API_BASE}/tasks`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ title, description })
    });
    loadTasks();
    e.target.reset();
});

// Toggle Complete
async function toggleComplete(id, completed) {
    await fetch(`${API_BASE}/tasks/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ completed: !completed })
    });
    loadTasks();
}

// Delete Task
async function deleteTask(id) {
    await fetch(`${API_BASE}/tasks/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
    });
    loadTasks();
}