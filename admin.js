/**
 * AutoRent Admin Panel JavaScript
 * CRUD operations for car management
 */

// ========================================
// API Configuration
// ========================================

const API_BASE_URL = 'https://kyrgyz-car-api.vercel.app/api';

// ========================================
// State
// ========================================

let cars = [];
let rentals = [];
let users = [];
let editingCarId = null;

// ========================================
// Navigation
// ========================================

function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionName + '-section').classList.add('active');
    
    // Update nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    event?.target?.classList.add('active');
    
    // Load data for section
    if (sectionName === 'cars') {
        loadCars();
    } else if (sectionName === 'rentals') {
        loadRentals();
    } else if (sectionName === 'users') {
        loadUsers();
    } else if (sectionName === 'dashboard') {
        loadDashboardData();
    }
}

// ========================================
// Dashboard
// ========================================

async function loadDashboardData() {
    try {
        // Получаем статистику с API
        const [carsRes, rentalsRes, usersRes] = await Promise.all([
            axios.get(`${API_BASE_URL}/cars`),
            axios.get(`${API_BASE_URL}/rentals`),
            axios.get(`${API_BASE_URL}/users`)
        ]);
        
        cars = carsRes.data;
        rentals = rentalsRes.data;
        users = usersRes.data;
        
        // Update stats
        document.getElementById('totalCars').textContent = cars.length;
        document.getElementById('availableCars').textContent = cars.filter(c => c.status === 'available').length;
        document.getElementById('rentedCars').textContent = cars.filter(c => c.status === 'rented').length;
        document.getElementById('totalUsers').textContent = users.length;
        
        // Recent rentals
        renderRecentRentals(rentals.slice(0, 5));
        
        // Recent cars
        renderRecentCars(cars.slice(0, 5));
        
    } catch (error) {
        console.error('Error loading dashboard:', error);
        showToast('Ошибка загрузки данных', 'error');
    }
}

function renderRecentRentals(recentRentals) {
    const tbody = document.getElementById('recentRentals');
    
    if (recentRentals.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="text-center">Нет данных</td></tr>';
        return;
    }
    
    tbody.innerHTML = recentRentals.map(rental => `
        <tr>
            <td>${rental.car?.brand} ${rental.car?.model}</td>
            <td>${rental.name}</td>
            <td>${formatDate(rental.startDate)} - ${formatDate(rental.endDate)}</td>
            <td><span class="status-badge ${rental.status}">${getStatusName(rental.status)}</span></td>
        </tr>
    `).join('');
}

function renderRecentCars(recentCars) {
    const container = document.getElementById('recentCars');
    
    if (recentCars.length === 0) {
        container.innerHTML = '<p class="text-center">Нет данных</p>';
        return;
    }
    
    container.innerHTML = recentCars.map(car => `
        <div class="recent-car-item">
            <img src="${car.image || 'https://via.placeholder.com/50x40?text=No+Image'}" alt="${car.brand}">
            <div class="recent-car-info">
                <h4>${car.brand} ${car.model}</h4>
                <p>${getTypeName(car.type)} · ${getCityName(car.city)}</p>
            </div>
            <span class="recent-car-price">${car.price} сом</span>
        </div>
    `).join('');
}

// ========================================
// Cars Management
// ========================================

async function loadCars() {
    try {
        const response = await axios.get(`${API_BASE_URL}/cars`);
        cars = response.data;
        renderCarsTable(cars);
    } catch (error) {
        console.error('Error loading cars:', error);
        showToast('Ошибка загрузки автомобилей', 'error');
    }
}

function renderCarsTable(carsData) {
    const tbody = document.getElementById('carsTableBody');
    
    if (carsData.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">Нет автомобилей</td></tr>';
        return;
    }
    
    tbody.innerHTML = carsData.map(car => `
        <tr>
            <td><img src="${car.image || 'https://via.placeholder.com/60x45?text=No+Image'}" alt="${car.brand}" class="car-thumb"></td>
            <td><strong>${car.brand} ${car.model}</strong><br><small>${car.year}</small></td>
            <td>${getTypeName(car.type)}</td>
            <td>${getCityName(car.city)}</td>
            <td>${car.price} сом</td>
            <td><span class="status-badge ${car.status}">${car.status === 'available' ? 'Свободен' : 'Арендован'}</span></td>
            <td>
                <div class="action-btns">
                    <button class="btn-edit" onclick="editCar(${car.id})" title="Редактировать">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-delete" onclick="deleteCar(${car.id})" title="Удалить">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Add Car
async function addCar(carData) {
    try {
        const response = await axios.post(`${API_BASE_URL}/cars`, carData);
        showToast('Автомобиль успешно добавлен!');
        return response.data;
    } catch (error) {
        console.error('Error adding car:', error);
        showToast(error.response?.data?.message || 'Ошибка добавления автомобиля', 'error');
        throw error;
    }
}

// Edit Car
async function updateCar(carId, carData) {
    try {
        const response = await axios.put(`${API_BASE_URL}/cars/${carId}`, carData);
        showToast('Автомобиль успешно обновлен!');
        return response.data;
    } catch (error) {
        console.error('Error updating car:', error);
        showToast(error.response?.data?.message || 'Ошибка обновления автомобиля', 'error');
        throw error;
    }
}

// Delete Car
async function deleteCar(carId) {
    if (!confirm('Вы уверены, что хотите удалить этот автомобиль?')) {
        return;
    }
    
    try {
        await axios.delete(`${API_BASE_URL}/cars/${carId}`);
        showToast('Автомобиль успешно удален!');
        loadCars(); // Reload the list
    } catch (error) {
        console.error('Error deleting car:', error);
        showToast(error.response?.data?.message || 'Ошибка удаления автомобиля', 'error');
    }
}

// Edit Car Modal
function editCar(carId) {
    const car = cars.find(c => c.id === carId);
    if (!car) return;
    
    editingCarId = carId;
    
    document.getElementById('editCarId').value = car.id;
    document.getElementById('editBrand').value = car.brand;
    document.getElementById('editModel').value = car.model;
    document.getElementById('editYear').value = car.year;
    document.getElementById('editType').value = car.type;
    document.getElementById('editCity').value = car.city;
    document.getElementById('editPrice').value = car.price;
    document.getElementById('editStatus').value = car.status;
    document.getElementById('editImage').value = car.image || '';
    
    document.getElementById('editCarModal').classList.add('active');
}

function closeEditModal() {
    document.getElementById('editCarModal').classList.remove('active');
    editingCarId = null;
}

// ========================================
// Rentals Management
// ========================================

async function loadRentals() {
    try {
        const response = await axios.get(`${API_BASE_URL}/rentals`);
        rentals = response.data;
        renderRentalsTable(rentals);
    } catch (error) {
        console.error('Error loading rentals:', error);
        showToast('Ошибка загрузки аренд', 'error');
    }
}

function renderRentalsTable(rentalsData) {
    const tbody = document.getElementById('rentalsTableBody');
    
    if (rentalsData.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center">Нет аренд</td></tr>';
        return;
    }
    
    tbody.innerHTML = rentalsData.map(rental => `
        <tr>
            <td>#${rental.id}</td>
            <td>${rental.car?.brand} ${rental.car?.model}</td>
            <td>${rental.name}</td>
            <td>${rental.phone}</td>
            <td>${formatDate(rental.startDate)}</td>
            <td>${formatDate(rental.endDate)}</td>
            <td><span class="status-badge ${rental.status}">${getStatusName(rental.status)}</span></td>
            <td>
                <div class="action-btns">
                    <button class="btn-edit" onclick="completeRental(${rental.id})" title="Завершить">
                        <i class="fas fa-check"></i>
                    </button>
                    <button class="btn-delete" onclick="cancelRental(${rental.id})" title="Отменить">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

async function completeRental(rentalId) {
    try {
        await axios.put(`${API_BASE_URL}/rentals/${rentalId}`, { status: 'completed' });
        showToast('Аренда завершена!');
        loadRentals();
    } catch (error) {
        console.error('Error completing rental:', error);
        showToast('Ошибка завершения аренды', 'error');
    }
}

async function cancelRental(rentalId) {
    if (!confirm('Вы уверены, что хотите отменить эту аренду?')) {
        return;
    }
    
    try {
        await axios.put(`${API_BASE_URL}/rentals/${rentalId}`, { status: 'cancelled' });
        showToast('Аренда отменена!');
        loadRentals();
    } catch (error) {
        console.error('Error cancelling rental:', error);
        showToast('Ошибка отмены аренды', 'error');
    }
}

// ========================================
// Users Management
// ========================================

async function loadUsers() {
    try {
        const response = await axios.get(`${API_BASE_URL}/users`);
        users = response.data;
        renderUsersTable(users);
    } catch (error) {
        console.error('Error loading users:', error);
        showToast('Ошибка загрузки пользователей', 'error');
    }
}

function renderUsersTable(usersData) {
    const tbody = document.getElementById('usersTableBody');
    
    if (usersData.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center">Нет пользователей</td></tr>';
        return;
    }
    
    tbody.innerHTML = usersData.map(user => `
        <tr>
            <td>#${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.phone}</td>
            <td>${formatDate(user.createdAt)}</td>
            <td><span class="status-badge ${user.role === 'admin' ? 'rented' : 'available'}">${user.role === 'admin' ? 'Админ' : 'Клиент'}</span></td>
        </tr>
    `).join('');
}

// ========================================
// Form Handlers
// ========================================

// Add Car Form
document.getElementById('addCarForm')?.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const carData = {
        brand: formData.get('brand'),
        model: formData.get('model'),
        year: parseInt(formData.get('year')),
        type: formData.get('type'),
        city: formData.get('city'),
        price: parseInt(formData.get('price')),
        fuel: formData.get('fuel'),
        transmission: formData.get('transmission'),
        seats: parseInt(formData.get('seats')),
        engine: formData.get('engine') || '',
        power: formData.get('power') || '',
        acceleration: formData.get('acceleration') || '',
        consumption: formData.get('consumption') || '',
        image: formData.get('image') || '',
        status: 'available'
    };
    
    try {
        await addCar(carData);
        e.target.reset();
        showSection('cars');
    } catch (error) {
        // Error already shown in addCar
    }
});

// Edit Car Form
document.getElementById('editCarForm')?.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const carData = {
        brand: formData.get('brand'),
        model: formData.get('model'),
        year: parseInt(formData.get('year')),
        type: formData.get('type'),
        city: formData.get('city'),
        price: parseInt(formData.get('price')),
        status: formData.get('status'),
        image: formData.get('image') || ''
    };
    
    try {
        await updateCar(editingCarId, carData);
        closeEditModal();
        loadCars();
    } catch (error) {
        // Error already shown in updateCar
    }
});

// Search Cars
document.getElementById('carSearch')?.addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = cars.filter(car => 
        car.brand.toLowerCase().includes(searchTerm) ||
        car.model.toLowerCase().includes(searchTerm)
    );
    renderCarsTable(filtered);
});

// ========================================
// Helper Functions
// ========================================

function getTypeName(type) {
    const types = {
        sedan: 'Седан',
        suv: 'Внедорожник',
        truck: 'Грузовик',
        minivan: 'Минивэн',
        hatchback: 'Хэтчбек',
        pickup: 'Пикап',
        bus: 'Автобус',
        coupe: 'Купе'
    };
    return types[type] || type;
}

function getCityName(city) {
    const cities = {
        osh: 'Ош',
        bishkek: 'Бишкек',
        jalalabad: 'Джалал-Абад',
        karakol: 'Каракол',
        naryn: 'Нарын',
        talas: 'Талас',
        batken: 'Баткен'
    };
    return cities[city] || city;
}

function getStatusName(status) {
    const statuses = {
        available: 'Свободен',
        rented: 'Арендован',
        pending: 'Ожидает',
        completed: 'Завершено',
        cancelled: 'Отменено'
    };
    return statuses[status] || status;
}

function formatDate(dateString) {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU');
}

// ========================================
// Toast Notification
// ========================================

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    const toastIcon = toast.querySelector('i');
    
    toastMessage.textContent = message;
    
    if (type === 'error') {
        toast.classList.add('error');
        toastIcon.className = 'fas fa-exclamation-circle';
    } else {
        toast.classList.remove('error');
        toastIcon.className = 'fas fa-check-circle';
    }
    
    toast.classList.add('active');
    
    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

// ========================================
// Auth Check
// ========================================

function checkAdminAuth() {
    const savedUser = localStorage.getItem('autorent_user');
    if (!savedUser) {
        window.location.href = 'index.html';
        return;
    }
    
    const user = JSON.parse(savedUser);
    if (user.role !== 'admin') {
        window.location.href = 'index.html';
        return;
    }
    
    document.getElementById('adminName').textContent = user.name || 'Администратор';
}

function logout() {
    localStorage.removeItem('autorent_user');
    window.location.href = 'index.html';
}

// ========================================
// Current Date
// ========================================

function updateCurrentDate() {
    const dateEl = document.getElementById('currentDate');
    if (dateEl) {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateEl.textContent = now.toLocaleDateString('ru-RU', options);
    }
}

// ========================================
// Initialization
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    checkAdminAuth();
    updateCurrentDate();
    loadDashboardData();
});
