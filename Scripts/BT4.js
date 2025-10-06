
    const taskInput = document.getElementById('taskInput');
    const addBtn = document.getElementById('addBtn');
    const taskList = document.getElementById('taskList');

    // Add cong viec
    function addTask() {
            const taskText = taskInput.value.trim();
    if (taskText === '') {
                return; // xu li khong them neu khong co gi o trong
            }

    // Tao danh sach moi
    const li = document.createElement('li');
    li.textContent = taskText;

    // them su kien
    li.addEventListener('click', function () {
        li.classList.toggle('completed');
            });

    // them viec vao danh sach
    taskList.appendChild(li);

    // xoa noi dung va focus
    taskInput.value = '';
    taskInput.focus();
        }

    // them su kien vao nut "+"
    addBtn.addEventListener('click', addTask);

    // them su kien cho nut Enter
    taskInput.addEventListener('keydown', function (event) {
            if (event.key === 'Enter') {
        addTask();
            }
        });