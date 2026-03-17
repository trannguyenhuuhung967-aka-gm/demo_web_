// 1. Quản lý chuyển Tab
function openTab(tabId, btn) {
    document.querySelectorAll('.tab-pane').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.menu-item').forEach(m => m.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    btn.classList.add('active');

    const titles = { 'home': 'Chào mừng Hưng trở về!', 'living-room': 'Phòng Khách', 'kitchen': 'Phòng Bếp', 'bedroom': 'Phòng Ngủ' };
    document.querySelector('.header h1').innerText = titles[tabId];
}

// Biến toàn cục lưu tổng calo
let totalCalories = 0;

// Đối tượng lưu thông tin dinh dưỡng của món hiện tại
let currentNutrition = { protein: 8, carbs: 12, fat: 7 }; // Latte mặc định

// 2. Logic Máy pha cafe
function brewCoffee(selectEl) {
    const selectedOption = selectEl.options[selectEl.selectedIndex];
    if (!selectedOption.value) return;

    // Lấy dữ liệu từ data attributes
    const calorie = parseInt(selectedOption.getAttribute('data-calorie')) || 0;
    const protein = parseInt(selectedOption.getAttribute('data-protein')) || 0;
    const carbs = parseInt(selectedOption.getAttribute('data-carbs')) || 0;
    const fat = parseInt(selectedOption.getAttribute('data-fat')) || 0;

    // Cộng dồn calo
    totalCalories += calorie;
    document.getElementById('total-calories').innerText = totalCalories;

    // Cập nhật biểu đồ dinh dưỡng
    currentNutrition = { protein, carbs, fat };
    updateNutritionChart();

    // Ghi log chính
    const logBox = document.getElementById('log-content');
    const miniLogBox = document.getElementById('mini-log-content');
    const time = new Date().toLocaleTimeString('vi-VN');
    
    const mainItem = document.createElement('div');
    mainItem.innerHTML = `<span style="color:var(--primary)">[${time}]</span> Máy pha cafe: <b>Đang chuẩn bị ${selectedOption.value} (${calorie} kcal)...</b>`;
    logBox.insertBefore(mainItem, logBox.firstChild);
    
    if (miniLogBox) {
        const miniItem = document.createElement('div');
        miniItem.innerHTML = `[${time}] Pha ${selectedOption.value} (+${calorie}kcal)`;
        miniLogBox.insertBefore(miniItem, miniLogBox.firstChild);
        if (miniLogBox.children.length > 7) {
            miniLogBox.removeChild(miniLogBox.lastChild);
        }
    }

    // Giả lập pha xong
    setTimeout(() => {
        const finishItem = document.createElement('div');
        finishItem.innerHTML = `<span style="color:#27ae60">[${new Date().toLocaleTimeString()}]</span> Máy pha cafe: <b>${selectedOption.value} đã hoàn thành! (+${calorie} kcal)</b>`;
        logBox.insertBefore(finishItem, logBox.firstChild);
        
        if (miniLogBox) {
            const miniFinish = document.createElement('div');
            miniFinish.innerHTML = `[${new Date().toLocaleTimeString()}] Hoàn thành ${selectedOption.value}`;
            miniLogBox.insertBefore(miniFinish, miniLogBox.firstChild);
            if (miniLogBox.children.length > 7) {
                miniLogBox.removeChild(miniLogBox.lastChild);
            }
        }
        selectEl.value = "";
    }, 3000);
}

// Hàm cập nhật biểu đồ dinh dưỡng
function updateNutritionChart() {
    if (window.nutritionChart) {
        nutritionChart.data.datasets[0].data = [
            currentNutrition.protein,
            currentNutrition.carbs,
            currentNutrition.fat
        ];
        nutritionChart.update();
    }
}

// 3. Logic Lò Vi Sóng (chuyển ảnh)
function toggleMicrowave(checkbox) {
    const card = document.getElementById('microwave-card');
    const label = document.getElementById('microwave-label');
    const microwaveImg = document.getElementById('microwave-img');
    const logBox = document.getElementById('log-content');
    const miniLogBox = document.getElementById('mini-log-content');
    const time = new Date().toLocaleTimeString('vi-VN');

    if (checkbox.checked) {
        microwaveImg.src = 'oven.png';
        card.classList.add('microwave-on');
        label.innerText = "Trạng thái: Đang bật";
        logBox.innerHTML = `<span style="color:#e74c3c">[${time}]</span> <b>Lò vi sóng: Đã BẬT</b><br>` + logBox.innerHTML;
        if (miniLogBox) {
            const miniItem = document.createElement('div');
            miniItem.innerHTML = `[${time}] Lò vi sóng BẬT`;
            miniLogBox.insertBefore(miniItem, miniLogBox.firstChild);
            if (miniLogBox.children.length > 7) miniLogBox.removeChild(miniLogBox.lastChild);
        }
    } else {
        microwaveImg.src = 'microwave-oven.png';
        card.classList.remove('microwave-on');
        label.innerText = "Trạng thái: Đã tắt";
        logBox.innerHTML = `<span style="color:rgba(0,0,0,0.5)">[${time}]</span> <b>Lò vi sóng: Đã TẮT</b><br>` + logBox.innerHTML;
        if (miniLogBox) {
            const miniItem = document.createElement('div');
            miniItem.innerHTML = `[${time}] Lò vi sóng TẮT`;
            miniLogBox.insertBefore(miniItem, miniLogBox.firstChild);
            if (miniLogBox.children.length > 7) miniLogBox.removeChild(miniLogBox.lastChild);
        }
    }
}

// 4. Logic Wifi
function toggleWifiImage(checkbox) {
    const wifiImg = document.getElementById('wifi-img');
    const statusText = document.getElementById('wifi-status-text');
    wifiImg.src = checkbox.checked ? 'wifi.png' : 'wifi_off.png';
    statusText.innerText = checkbox.checked ? 'Đang hoạt động cực tốt' : 'Đã ngắt kết nối';
    statusText.style.color = checkbox.checked ? '#27ae60' : '#c0392b';
}

// 5. Logic Đèn Chùm (phòng khách)
function updateLightControl(slider) {
    const val = slider.value;
    const img = document.getElementById('light-img');
    const label = document.getElementById('light-status-label');
    const sw = document.getElementById('light-switch');
    const lightCard = document.getElementById('light-card');

    document.getElementById('light-val').innerText = val;
    if (val <= 30) img.src = 'idea-bulb(1).png';
    else if (val <= 60) img.src = 'idea-bulb(2).png';
    else img.src = 'idea-bulb (3).png';

    if (val > 0) {
        sw.checked = true;
        lightCard.classList.add('light-on');
        label.innerText = "Trạng thái: Đang bật";
    } else {
        sw.checked = false;
        lightCard.classList.remove('light-on');
        label.innerText = "Trạng thái: Đã tắt";
    }
    updateActiveDevicesCount();
}

function updateLightStatus(sw) {
    const img = document.getElementById('light-img');
    const lightCard = document.getElementById('light-card');
    const slider = document.querySelector('.modern-range');
    if (sw.checked) {
        lightCard.classList.add('light-on');
        document.getElementById('light-status-label').innerText = "Trạng thái: Đang bật";
        if (slider.value == 0) {
            slider.value = 50;
            updateLightControl(slider);
        }
    } else {
        lightCard.classList.remove('light-on');
        document.getElementById('light-status-label').innerText = "Trạng thái: Đã tắt";
        slider.value = 0;
        updateLightControl(slider);
    }
    logAction('Đèn PK', sw);
    updateActiveDevicesCount();
}

// 6. Logic Điều Hòa (phòng khách)
function toggleACImage(checkbox) {
    const acImg = document.getElementById('ac-img');
    const acCard = document.getElementById('ac-card');
    const statusLabel = document.getElementById('ac-status-label');

    acImg.src = checkbox.checked ? 'air-conditioner (1).png' : 'air-conditioner.png';
    if (checkbox.checked) {
        acCard.classList.add('ac-on');
        statusLabel.innerText = "Chế độ: Đang làm mát";
    } else {
        acCard.classList.remove('ac-on');
        statusLabel.innerText = "Chế độ: Chờ";
    }
    logAction('Điều hòa', checkbox);
    updateActiveDevicesCount();
}

// Cập nhật số thiết bị đang bật (phòng khách)
function updateActiveDevicesCount() {
    let count = 0;
    if (document.getElementById('light-switch').checked) count++;
    if (document.getElementById('ac-switch').checked) count++;
    document.getElementById('active-devices-count').innerText = count;
}

// 7. Logic Đèn ngủ (phòng ngủ)
function toggleBedroomLight(checkbox) {
    const img = document.getElementById('bedroom-light-img');
    img.src = checkbox.checked ? 'table-lamp.png' : 'lamp.png';
    logAction('Đèn ngủ', checkbox);
}

// 8. Logic Tivi (phòng ngủ)
function toggleTV(checkbox) {
    const img = document.getElementById('tv-img');
    img.src = checkbox.checked ? 'smart-tv.png' : 'monitor.png';
    logAction('Tivi', checkbox);
}

// 9. Thời gian thực
function updateTime() {
    const now = new Date();
    document.getElementById('live-clock').innerText = now.toLocaleTimeString('vi-VN');
    document.getElementById('live-date').innerText = now.toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}
setInterval(updateTime, 1000);
updateTime();

// 10. Hàm log chung (cập nhật cả log chính và mini-log)
function logAction(name, el) {
    const logBox = document.getElementById('log-content');
    const miniLogBox = document.getElementById('mini-log-content');
    const time = new Date().toLocaleTimeString('vi-VN');
    const status = el.checked ? 'BẬT' : 'TẮT';
    const logEntry = `<span style="color:var(--primary)">[${time}]</span> <b>${name}</b> đã được ${status}`;
    
    const mainItem = document.createElement('div');
    mainItem.innerHTML = logEntry;
    logBox.insertBefore(mainItem, logBox.firstChild);
    
    if (miniLogBox) {
        const miniItem = document.createElement('div');
        miniItem.innerHTML = `[${time}] ${name} ${status}`;
        miniLogBox.insertBefore(miniItem, miniLogBox.firstChild);
        if (miniLogBox.children.length > 7) {
            miniLogBox.removeChild(miniLogBox.lastChild);
        }
    }
}

// 11. Nhiệt độ điều hòa phòng khách
let acTemp = 24;
function changeAC(v) {
    acTemp += v;
    if (acTemp < 16) acTemp = 16;
    if (acTemp > 30) acTemp = 30;
    document.getElementById('ac-temp').innerText = acTemp;
}

// 12. Biểu đồ môi trường (trang chủ)
const ctx = document.getElementById('envChart').getContext('2d');
new Chart(ctx, {
    type: 'doughnut',
    data: {
        labels: ['Nhiệt độ', 'Độ ẩm', 'AQI'],
        datasets: [{
            data: [28, 65, 42],
            backgroundColor: [
                'rgba(108, 117, 125, 0.8)',
                'rgba(73, 80, 87, 0.8)',
                'rgba(52, 58, 64, 0.8)'
            ],
            borderColor: 'rgba(255,255,255,0.5)',
            borderWidth: 2,
            hoverOffset: 8
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%',
        plugins: {
            legend: { display: false },
            tooltip: { enabled: false }
        },
        elements: {
            arc: {
                borderWidth: 0
            }
        }
    }
});

// 13. Biểu đồ dinh dưỡng (phòng bếp)
const nutritionCtx = document.getElementById('nutritionChart').getContext('2d');
window.nutritionChart = new Chart(nutritionCtx, {
    type: 'doughnut',
    data: {
        labels: ['Protein', 'Carbs', 'Fat'],
        datasets: [{
            data: [8, 12, 7],
            backgroundColor: ['#ff6384', '#36a2eb', '#ffce56'],
            borderWidth: 0,
            hoverOffset: 5
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '65%',
        plugins: {
            legend: { display: false },
            tooltip: { enabled: false }
        }
    }
});

// 14. Biểu đồ nhiệt độ & độ ẩm phòng khách
const livingRoomCtx = document.getElementById('livingRoomChart').getContext('2d');
new Chart(livingRoomCtx, {
    type: 'line',
    data: {
        labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '23:00'],
        datasets: [
            {
                label: 'Nhiệt độ (°C)',
                data: [22, 21, 24, 28, 30, 26, 23],
                borderColor: '#ff4757',
                backgroundColor: 'rgba(255, 71, 87, 0.1)',
                tension: 0.4,
                fill: true,
                yAxisID: 'y'
            },
            {
                label: 'Độ ẩm (%)',
                data: [70, 72, 65, 58, 55, 62, 68],
                borderColor: '#1e90ff',
                backgroundColor: 'rgba(30, 144, 255, 0.1)',
                tension: 0.4,
                fill: true,
                yAxisID: 'y1'
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                labels: { color: '#212529' }
            }
        },
        scales: {
            y: {
                type: 'linear',
                display: true,
                position: 'left',
                grid: { color: 'rgba(0,0,0,0.1)' },
                ticks: { color: '#212529' }
            },
            y1: {
                type: 'linear',
                display: true,
                position: 'right',
                grid: { drawOnChartArea: false },
                ticks: { color: '#212529' },
                min: 0,
                max: 100
            },
            x: {
                ticks: { color: '#212529' },
                grid: { color: 'rgba(0,0,0,0.1)' }
            }
        }
    }
});

// 15. Biểu đồ tiêu thụ điện phòng bếp
const kitchenPowerCtx = document.getElementById('kitchenPowerChart').getContext('2d');
new Chart(kitchenPowerCtx, {
    type: 'bar',
    data: {
        labels: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
        datasets: [{
            label: 'kWh',
            data: [2.4, 2.1, 2.8, 3.2, 4.0, 3.5, 2.9],
            backgroundColor: 'rgba(108, 117, 125, 0.7)',
            borderColor: '#6c757d',
            borderWidth: 1,
            borderRadius: 8
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: { color: 'rgba(0,0,0,0.1)' },
                ticks: { color: '#212529' }
            },
            x: {
                ticks: { color: '#212529' },
                grid: { display: false }
            }
        }
    }
});

// 16. Cập nhật cảm biến gas & khói (giả lập)
function updateSensors() {
    const gasValue = Math.floor(Math.random() * 30);
    const smokeValue = Math.floor(Math.random() * 25);
    
    document.getElementById('gas-value').innerText = gasValue + '%';
    document.getElementById('smoke-value').innerText = smokeValue + '%';
    document.getElementById('gas-bar').style.width = gasValue + '%';
    document.getElementById('smoke-bar').style.width = smokeValue + '%';
    
    const statusEl = document.getElementById('sensor-status');
    const timeEl = document.getElementById('sensor-time');
    
    if (gasValue > 70 || smokeValue > 70) {
        statusEl.innerText = 'CẢNH BÁO!';
        statusEl.classList.add('warning');
    } else {
        statusEl.innerText = 'Bình thường';
        statusEl.classList.remove('warning');
    }
    
    const now = new Date();
    timeEl.innerText = now.toLocaleTimeString('vi-VN');
}
setInterval(updateSensors, 5000);
updateSensors();

// 17. Hàm thêm báo thức (giả lập)
function addAlarm() {
    const alarmList = document.querySelector('.alarm-list');
    if (!alarmList) return;
    
    const newAlarm = document.createElement('div');
    newAlarm.className = 'alarm-item';
    newAlarm.innerHTML = `
        <span class="alarm-time">07:30</span>
        <span class="alarm-label">Mới</span>
        <label class="switch-custom small">
            <input type="checkbox" class="alarm-check">
            <span class="slider-round"></span>
        </label>
    `;
    alarmList.appendChild(newAlarm);
    
    // Log hành động
    const logBox = document.getElementById('log-content');
    const time = new Date().toLocaleTimeString('vi-VN');
    const logEntry = document.createElement('div');
    logEntry.innerHTML = `<span style="color:var(--primary)">[${time}]</span> Đã thêm báo thức 07:30`;
    logBox.insertBefore(logEntry, logBox.firstChild);
    
    alert('Đã thêm báo thức 07:30 (mô phỏng)');
}

// 18. Hàm cho 3 chế độ phòng ngủ
function setBedroomMode(mode) {
    const lightCheckbox = document.querySelector('#bedroom-light-card input');
    const tvCheckbox = document.querySelector('#tv-card input');
    const lightImg = document.getElementById('bedroom-light-img');
    const tvImg = document.getElementById('tv-img');
    
    switch(mode) {
        case 'read':
            lightCheckbox.checked = true;
            lightImg.src = 'table-lamp.png';
            toggleBedroomLight(lightCheckbox);
            alert('📖 Chế độ đọc sách: Đèn đã bật');
            break;
        case 'sleep':
            lightCheckbox.checked = false;
            lightImg.src = 'lamp.png';
            toggleBedroomLight(lightCheckbox);
            alert('😴 Chế độ ngủ: Đèn đã tắt');
            break;
        case 'relax':
            tvCheckbox.checked = true;
            tvImg.src = 'smart-tv.png';
            toggleTV(tvCheckbox);
            alert('🧘 Chế độ Relax: Tivi đã bật');
            break;
    }
}

// Giá trị AQI hiển thị giữa biểu đồ
document.getElementById('aqi-value').innerText = '42';

// Khởi tạo số thiết bị phòng khách
updateActiveDevicesCount();