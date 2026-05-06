let currentTickets = [];

function showTab(tabId, btnElement) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(`tab-${tabId}`).classList.add('active');
    btnElement.classList.add('active');

    if (tabId === 'saved') {
        renderSaved();
    }
}

function searchTickets() {
    const from = document.getElementById('cityFrom').value;
    const to = document.getElementById('cityTo').value;
    const resultsDiv = document.getElementById('search-results');
    
    if (from === to) {
        alert('Будь ласка, оберіть різні міста!');
        return;
    }

    resultsDiv.innerHTML = ''; 
    currentTickets = []; 

    const transports = [
        { name: '🚆 Потяг (Укрзалізниця)', link: 'https://booking.uz.gov.ua/' },
        { name: '🚌 Автобус (FlixBus)', link: 'https://www.flixbus.ua/' },
        { name: '🚗 Авто (BlaBlaCar)', link: 'https://www.blablacar.com.ua/' }
    ];
    
    for (let i = 0; i < 3; i++) {
        let transport = transports[i];
        
        let ticket = {
            id: Date.now() + i, 
            route: `${from} — ${to}`,
            type: transport.name,
            url: transport.link,
            price: Math.floor(Math.random() * 1000) + 200 
        };
        currentTickets.push(ticket);

        resultsDiv.innerHTML += `
            <div class="ticket">
                <div>
                    <strong>${ticket.route}</strong><br>
                    <small>${ticket.type}</small>
                </div>
                <div style="text-align: right; display: flex; flex-direction: column; gap: 8px;">
                    <strong>${ticket.price} ₴</strong>
                    <button class="save-btn" style="background: #ed8936; color: white; border: none; cursor: pointer;" onclick="goToSite('${ticket.url}')">Придбати</button>
                    <button class="save-btn" style="background: #48bb78; color: white; border: none; cursor: pointer;" onclick="saveTicket(${ticket.id})">Зберегти</button>
                </div>
            </div>
        `;
    }
}

function goToSite(url) {
    window.open(url, '_blank');
}

function saveTicket(id) {
    const ticket = currentTickets.find(t => t.id === id);
    let saved = JSON.parse(localStorage.getItem('myTickets')) || [];
    
    saved.push(ticket);
    localStorage.setItem('myTickets', JSON.stringify(saved));
    alert('Квиток збережено у вкладку ❤️');
}

function renderSaved() {
    const savedDiv = document.getElementById('saved-results');
    let saved = JSON.parse(localStorage.getItem('myTickets')) || [];

    if (saved.length === 0) {
        savedDiv.innerHTML = '<p style="text-align: center; color: #a0aec0; margin-top: 20px;">Порожньо</p>';
        return;
    }

    savedDiv.innerHTML = '';
    saved.forEach((ticket, index) => {
        savedDiv.innerHTML += `
            <div class="ticket">
                <div>
                    <strong>${ticket.route}</strong><br>
                    <small>${ticket.type}</small>
                </div>
                <div style="text-align: right; display: flex; flex-direction: column; gap: 8px;">
                    <strong>${ticket.price} ₴</strong>
                    <button class="save-btn" style="background: #ed8936; color: white; border: none; cursor: pointer;" onclick="goToSite('${ticket.url}')">Придбати</button>
                    <button class="delete-btn" style="background: #f56565; color: white; border: none; cursor: pointer;" onclick="deleteTicket(${index})">Видалити</button>
                </div>
            </div>
        `;
    });
}

function deleteTicket(index) {
    let saved = JSON.parse(localStorage.getItem('myTickets')) || [];
    saved.splice(index, 1); 
    localStorage.setItem('myTickets', JSON.stringify(saved));
    renderSaved(); 
}