window.displayReservations = displayReservations;

const resForm = document.getElementById('resForm');
const resList = document.getElementById('resList');

// Sayfa yüklendiğinde verileri getir
document.addEventListener('DOMContentLoaded', displayReservations);

resForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const reservation = {
        id: Date.now(),
        name: document.getElementById('name').value,
        route: document.getElementById('route').value,
        date: document.getElementById('date').value
    };

    const reservations = JSON.parse(localStorage.getItem('transfers') || '[]');
    reservations.push(reservation);
    localStorage.setItem('transfers', JSON.stringify(reservations));
    
    resForm.reset();
    displayReservations();
});

function displayReservations() {
    const reservations = JSON.parse(localStorage.getItem('transfers') || '[]');
    resList.innerHTML = reservations.map(res => `
        <div class="bg-slate-800 p-4 rounded-lg border-l-4 border-cyan-500 flex justify-between items-center">
            <div>
                <p class="font-bold text-lg">${res.name}</p>
                <p class="text-sm text-slate-400">${res.route} | ${new Date(res.date).toLocaleString('tr-TR')}</p>
            </div>
            <button onclick="deleteRes(${res.id})" class="text-red-400 hover:text-red-300 text-sm">Sil</button>
        </div>
    `).join('');
}

function deleteRes(id) {
    let reservations = JSON.parse(localStorage.getItem('transfers'));
    reservations = reservations.filter(res => res.id !== id);
    localStorage.setItem('transfers', JSON.stringify(reservations));
    displayReservations();
}