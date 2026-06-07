// Tập lệnh Javascript cơ bản
// Lấy các phần tử từ DOM
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// Thêm sự kiện click cho nút "Thêm"
addTaskBtn.addEventListener('click', function() {
    const taskText = taskInput.value;

    // Kiểm tra xem người dùng có nhập gì không
    if (taskText === "") {
        alert("Vui lòng nhập công việc!");
        return;
    }

    // Tạo các phần tử HTML mới thông qua DOM
    const li = document.createElement('li');
    li.textContent = taskText;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Xóa';
    deleteBtn.className = 'delete-btn';

    // Thêm sự kiện xóa cho nút Xóa
    deleteBtn.addEventListener('click', function() {
        // Xóa phần tử cha của nút bấm là thẻ <li>
        taskList.removeChild(li);
    });

    // Thêm nút Xóa vào <li>
    li.appendChild(deleteBtn);

    // Thêm <li> vào danh sách <ul>
    taskList.appendChild(li);

    // Xóa nội dung trong ô input sau khi thêm
    taskInput.value = '';
});

// Bắt sự kiện nhấn phím Enter trong ô input
taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTaskBtn.click(); // Mô phỏng việc click nút Thêm
    }
});