document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addButton = document.getElementById('addButton');
    const taskList = document.getElementById('taskList');
    
    const alarmInput = document.getElementById('alarmTime');
    const setAlarmButton = document.getElementById('setAlarmButton');
    const stopAlarmButton = document.getElementById('stopAlarmButton');
    const alarmStatus = document.getElementById('alarmStatus');
    
    let alarmTime = null;
    const alarmSound = new Audio('alarm.mp3');

    // تحميل المهام عند بدء التشغيل
    loadTasks();

    // --- وظائف قائمة المهام ---
    addButton.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    function addTask() {
        const taskText = taskInput.value.trim();
        if (taskText !== "") {
            const listItem = document.createElement('li');
            listItem.innerHTML = `
                <span>${taskText}</span>
                <button class="delete-btn">حذف</button>
            `;
            
            taskList.appendChild(listItem);
            taskInput.value = "";
            
            const deleteButton = listItem.querySelector('.delete-btn');
            deleteButton.addEventListener('click', () => {
                taskList.removeChild(listItem);
                saveTasks();
            });

            saveTasks();
        }
    }

    function saveTasks() {
        const tasks = [];
        taskList.querySelectorAll('li span').forEach(taskSpan => {
            tasks.push(taskSpan.textContent);
        });
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function loadTasks() {
        const storedTasks = localStorage.getItem('tasks');
        if (storedTasks) {
            const tasks = JSON.parse(storedTasks);
            tasks.forEach(taskText => {
                const listItem = document.createElement('li');
                listItem.innerHTML = `
                    <span>${taskText}</span>
                    <button class="delete-btn">حذف</button>
                `;
                taskList.appendChild(listItem);

                const deleteButton = listItem.querySelector('.delete-btn');
                deleteButton.addEventListener('click', () => {
                    taskList.removeChild(listItem);
                    saveTasks();
                });
            });
        }
    }
    
    // --- وظائف المنبه ---
    setAlarmButton.addEventListener('click', () => {
        alarmTime = alarmInput.value;
        if (alarmTime) {
            alarmStatus.textContent = `تم ضبط المنبه لـ: ${alarmTime}`;
            alert(`تم ضبط المنبه لـ: ${alarmTime}`);
        } else {
            alert("الرجاء تحديد وقت للمنبه.");
        }
    });

    stopAlarmButton.addEventListener('click', () => {
        if (alarmTime) {
            alarmTime = null;
            alarmSound.pause();
            alarmSound.currentTime = 0;
            alarmStatus.textContent = "تم إيقاف المنبه.";
            alarmInput.value = "";
        }
    });

    function checkAlarm() {
        if (!alarmTime) return;

        const now = new Date();
        const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        
        if (currentTime === alarmTime) {
            alarmSound.play();
            alert("حان وقت المنبه!");
            // لا نوقف المنبه تلقائياً، نترك المستخدم يوقفه بزر الإيقاف
        }
    }

    setInterval(checkAlarm, 60000);
});
