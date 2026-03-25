const logData = [
    { index: 0, topic: 'casa/interruptor', qos: 0, payload: 'on' },
    { index: 1, topic: 'casa/temperatura', qos: 0, payload: '{"temp": 42.60, "umi": 51.00, "device": "esp32_001"}' },
    { index: 2, topic: 'casa/temperatura', qos: 0, payload: '{"temp": 42.60, "umi": 51.00, "device": "esp32_001"}' },
    { index: 3, topic: 'casa/temperatura', qos: 0, payload: '{"temp": 42.60, "umi": 51.00, "device": "esp32_001"}' },
    { index: 4, topic: 'casa/temperatura', qos: 0, payload: '{"temp": 42.60, "umi": 51.00, "device": "esp32_001"}' },
    { index: 5, topic: 'casa/interruptor', qos: 0, payload: 'off' },
    { index: 6, topic: 'casa/temperatura', qos: 0, payload: '{"temp": 42.60, "umi": 51.00, "device": "esp32_001"}' },
    { index: 7, topic: 'casa/interruptor', qos: 0, payload: 'on' },
    { index: 8, topic: 'casa/temperatura', qos: 0, payload: '{"temp": 42.60, "umi": 51.00, "device": "esp32_001"}' },
    { index: 9, topic: 'casa/temperatura', qos: 0, payload: '{"temp": -8.30, "umi": 51.00, "device": "esp32_001"}' },
    { index: 10, topic: 'casa/temperatura', qos: 0, payload: '{"temp": 55.40, "umi": 51.00, "device": "esp32_001"}' },
    { index: 11, topic: 'casa/interruptor', qos: 0, payload: 'off' },
    { index: 12, topic: 'casa/temperatura', qos: 0, payload: '{"temp": 55.40, "umi": 51.00, "device": "esp32_001"}' },
];

let currentIndex = 0;
const logsContainer = document.getElementById('logs-container');
const tempValue = document.getElementById('temp-value');
const humValue = document.getElementById('hum-value');
const switchStatus = document.getElementById('switch-status');
const switchToggle = document.getElementById('switch-toggle');
const switchCard = document.getElementById('switch-card');
const deviceId = document.getElementById('device-id');
const tempWidget = document.querySelector('.temp-widget');

function formatPayload(payloadStr) {
    try {
        const obj = JSON.parse(payloadStr);
        return `<span style="color:#7ee787;">{</span><br/>&nbsp;&nbsp;<span style="color:#79c0ff;">"temp"</span>: <span style="color:#a5d6ff;">${obj.temp.toFixed(2)}</span>,<br/>&nbsp;&nbsp;<span style="color:#79c0ff;">"umi"</span>: <span style="color:#a5d6ff;">${obj.umi.toFixed(2)}</span>,<br/>&nbsp;&nbsp;<span style="color:#79c0ff;">"device"</span>: <span style="color:#a5d6ff;">"${obj.device}"</span><br/><span style="color:#7ee787;">}</span>`;
    } catch (e) {
        return payloadStr;
    }
}

function processLogEntry(log) {
    const logEntry = document.createElement('div');
    const topicClass = log.topic.replace('/', '-');
    logEntry.className = `log-entry topic-${topicClass}`;
    
    logEntry.innerHTML = `
        <div class="log-index">${log.index}</div>
        <div class="log-content">
            <div class="log-tags">
                <span class="tag tag-topic">Topic: ${log.topic}</span>
                <span class="tag tag-qos">QoS: ${log.qos}</span>
            </div>
            <div class="log-payload">${formatPayload(log.payload)}</div>
        </div>
    `;
    
    logsContainer.appendChild(logEntry);
    
    logsContainer.scrollTop = logsContainer.scrollHeight;

    if (log.topic === 'casa/interruptor') {
        const isOn = log.payload === 'on';
        switchToggle.checked = isOn;
        switchStatus.textContent = isOn ? 'ON' : 'OFF';
        
        if (isOn) {
            switchCard.classList.add('active');
            switchStatus.classList.add('on');
        } else {
            switchCard.classList.remove('active');
            switchStatus.classList.remove('on');
        }
    } 
    else if (log.topic === 'casa/temperatura') {
        try {
            const data = JSON.parse(log.payload);
            
            tempValue.textContent = data.temp.toFixed(1);
            humValue.textContent = data.umi.toFixed(1);
            deviceId.textContent = `Device: ${data.device}`;
            
            tempWidget.classList.remove('hot', 'cold');
            if (data.temp > 45) {
                tempWidget.classList.add('hot');
            } else if (data.temp < 0) {
                tempWidget.classList.add('cold');
            }
            
        } catch (e) {
            console.error("Failed to parse telemetry data", e);
        }
    }
}

function simulateMqttFeed() {
    if (currentIndex < logData.length) {
        processLogEntry(logData[currentIndex]);
        currentIndex++;
        
        const nextTimeout = Math.floor(Math.random() * 1200) + 800;
        setTimeout(simulateMqttFeed, nextTimeout);
    } else {
        setTimeout(() => {
            logsContainer.innerHTML = '';
            currentIndex = 0;
            simulateMqttFeed();
        }, 5000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const initLog = document.createElement('div');
    initLog.className = 'log-entry';
    initLog.innerHTML = `
        <div class="log-index"><i class="fa-solid fa-power-off"></i></div>
        <div class="log-content">
            <div class="log-payload" style="color:var(--accent-green)">> System Initialized. Connecting to MQTT broker...<br/>> Connection established.<br/>> Subscribing to casa/# ...</div>
        </div>
    `;
    logsContainer.appendChild(initLog);
    
    setTimeout(simulateMqttFeed, 1500);
});
