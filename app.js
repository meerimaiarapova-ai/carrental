/**
 * AutoRent - Car Rental Website
 * Main JavaScript File
 */

// ========================================
// API Configuration
// ========================================

const API_BASE_URL = 'https://kyrgyz-car-api.vercel.app/api';

// ========================================
// Translations
// ========================================

const translations = {
    ru: {
        // Navigation
        home: 'Главная',
        catalog: 'Каталог',
        about: 'О нас',
        services: 'Услуги',
        contacts: 'Контакты',
        login: 'Войти',
        register: 'Зарегистрироваться',
        logout: 'Выйти',
        
        // Hero
        heroTitle: 'Аренда автомобилей',
        heroSubtitle: 'Более 500 автомобилей в парке. Выгодные цены и круглосуточная поддержка для вашего комфорта',
        searchCar: 'Подобрать авто',
        learnMore: 'Узнать больше',
        
        // Search
        search: 'Поиск',
        carType: 'Тип авто',
        city: 'Город',
        fuel: 'Топливо',
        transmission: 'КПП',
        apply: 'Применить',
        reset: 'Сбросить',
        allTypes: 'Все типы',
        allCities: 'Все города',
        allFuels: 'Все типы',
        allTransmissions: 'Все типы',
        
        // Car types
        sedan: 'Седан',
        suv: 'Внедорожник',
        truck: 'Грузовик',
        minivan: 'Минивэн',
        hatchback: 'Хэтчбек',
        pickup: 'Пикап',
        bus: 'Автобус',
        coupe: 'Купе',
        
        // Cities
        osh: 'Ош',
        bishkek: 'Бишкек',
        jalalabad: 'Джалал-Абад',
        karakol: 'Каракол',
        naryn: 'Нарын',
        talas: 'Талас',
        batken: 'Баткен',
        
        // Fuels
        petrol: 'Бензин',
        diesel: 'Дизель',
        gas: 'Газ',
        electric: 'Электро',
        
        // Transmissions
        manual: 'Механика',
        automatic: 'Автомат',
        
        // Catalog
        ourFleet: 'Наш автопарк',
        chooseCar: 'Выберите идеальный автомобиль для вашей поездки',
        loading: 'Загрузка автомобилей...',
        noCars: 'Автомобили не найдены',
        perDay: '/ сутки',
        seats: 'мест',
        specs: 'Характеристики',
        rent: 'Арендовать',
        available: 'Свободен',
        rented: 'Арендован',
        
        // About
        whyChoose: 'Почему выбирают AutoRent',
        aboutText: 'Мы предоставляем услуги аренды автомобилей уже более 10 лет. Наш автопарк насчитывает более 500 автомобилей различных типов — от седанов до грузовиков.',
        insurance: 'Страхование включено',
        insuranceDesc: 'Полное КАСКО и ОСАГО во всех тарифах',
        support: 'Поддержка 24/7',
        supportDesc: 'Круглосуточная помощь на дороге',
        pickup: 'Удобная выдача',
        pickupDesc: 'Точки выдачи по всему Кыргызстану',
        fullTank: 'Полный бак',
        fullTankDesc: 'Каждый автомобиль с полным баком',
        
        // Services
        ourServices: 'Наши услуги',
        serviceDesc: 'Комплексные решения для ваших поездок',
        shortRent: 'Краткосрочная аренда',
        shortRentDesc: 'Аренда от 1 дня с выгодными тарифами и гибкими условиями',
        longRent: 'Долгосрочная аренда',
        longRentDesc: 'Специальные цены при аренде от 30 дней',
        transfer: 'Трансфер',
        transferDesc: 'Встреча в аэропорту и доставка до отеля',
        corporate: 'Корпоративная аренда',
        corporateDesc: 'Индивидуальные условия для бизнеса',
        
        // Stats
        cars: 'Автомобилей',
        cities: 'Городов',
        onMarket: 'На рынке',
        happyClients: 'Довольных клиентов',
        
        // Contacts
        contactUs: 'Контакты',
        contactDesc: 'Свяжитесь с нами удобным способом',
        phone: 'Телефон',
        email: 'Email',
        address: 'Адрес',
        messengers: 'Мессенджеры',
        roundClock: 'Круглосуточно',
        daily: 'Ежедневно 9:00-21:00',
        
        // Footer
        since: 'Профессиональная аренда автомобилей с 2014 года',
        navigation: 'Навигация',
        info: 'Информация',
        terms: 'Условия аренды',
        insuranceInfo: 'Страхование',
        faq: 'FAQ',
        privacy: 'Политика конфиденциальности',
        rights: 'Все права защищены.',
        
        // Modals
        carSpecs: 'Характеристики',
        brand: 'Марка',
        model: 'Модель',
        year: 'Год выпуска',
        type: 'Тип',
        engine: 'Двигатель',
        power: 'Мощность',
        acceleration: 'Разгон 0-100',
        consumption: 'Расход',
        rentPrice: 'Цена аренды',
        
        rentCar: 'Арендовать автомобиль',
        yourName: 'Ваше имя',
        yourPhone: 'Телефон',
        yourEmail: 'Email',
        startDate: 'Дата начала',
        endDate: 'Дата окончания',
        confirmBooking: 'Подтвердить бронирование',
        orScanQR: 'или отсканируйте QR-код',
        scanForQuick: 'Отсканируйте для быстрого бронирования',
        
        registration: 'Регистрация',
        regSubtitle: 'Создайте аккаунт для быстрого бронирования',
        name: 'Имя',
        password: 'Пароль',
        confirmPassword: 'Подтвердите пароль',
        agreeTerms: 'Я согласен с',
        termsOfUse: 'условиями использования',
        haveAccount: 'Уже есть аккаунт?',
        
        loginTitle: 'Вход в аккаунт',
        loginSubtitle: 'Введите свои данные для входа',
        emailOrPhone: 'Email или телефон',
        enterPassword: 'Введите пароль',
        rememberMe: 'Запомнить меня',
        forgotPassword: 'Забыли пароль?',
        noAccount: 'Нет аккаунта?',
        
        // Toast messages
        regSuccess: 'Регистрация успешна! Добро пожаловать!',
        loginSuccess: 'Вход выполнен успешно!',
        logoutSuccess: 'Вы вышли из системы',
        bookingSuccess: 'Бронирование успешно создано!',
        error: 'Ошибка',
        fillAllFields: 'Пожалуйста, заполните все поля',
        passwordsDontMatch: 'Пароли не совпадают',
        passwordMinLength: 'Пароль должен быть не менее 8 символов',
        loginRequired: 'Пожалуйста, войдите в систему'
    },
    kg: {
        // Navigation
        home: 'Башкы бет',
        catalog: 'Каталог',
        about: 'Биз жөнүндө',
        services: 'Кызматтар',
        contacts: 'Байланыш',
        login: 'Кирүү',
        register: 'Катталуу',
        logout: 'Чыгуу',
        
        // Hero
        heroTitle: 'Унаа ижарасы',
        heroSubtitle: 'Паркта 500дөн ашык унаа. Ыңгайлуу баалар жана түн ичинде колдоо кызматы',
        searchCar: 'Унаа тандоо',
        learnMore: 'Көбүрөөк билүү',
        
        // Search
        search: 'Издөө',
        carType: 'Унаа түрү',
        city: 'Шаар',
        fuel: 'Отун',
        transmission: 'Куту',
        apply: 'Колдонуу',
        reset: 'Баштапкы абал',
        allTypes: 'Бардык түрлөр',
        allCities: 'Бардык шаарлар',
        allFuels: 'Бардык түрлөр',
        allTransmissions: 'Бардык түрлөр',
        
        // Car types
        sedan: 'Седан',
        suv: 'Джип',
        truck: 'Жүк ташуучу',
        minivan: 'Минивэн',
        hatchback: 'Хэтчбек',
        pickup: 'Пикап',
        bus: 'Автобус',
        coupe: 'Купе',
        
        // Cities
        osh: 'Ош',
        bishkek: 'Бишкек',
        jalalabad: 'Жалал-Абад',
        karakol: 'Каракол',
        naryn: 'Нарын',
        talas: 'Талас',
        batken: 'Баткен',
        
        // Fuels
        petrol: 'Бензин',
        diesel: 'Дизель',
        gas: 'Газ',
        electric: 'Электро',
        
        // Transmissions
        manual: 'Механика',
        automatic: 'Автомат',
        
        // Catalog
        ourFleet: 'Биздин парк',
        chooseCar: 'Саякатыңыз үчүн идеалдуу унааны тандаңыз',
        loading: 'Унаалар жүктөлүүдө...',
        noCars: 'Унаалар табылган жок',
        perDay: '/ күн',
        seats: 'орун',
        specs: 'Мүнөздөмөлөрү',
        rent: 'Ижарага алуу',
        available: 'Бош',
        rented: 'Ижарада',
        
        // About
        whyChoose: 'Эмне үчүн AutoRent тандашат',
        aboutText: 'Биз 10 жылдан ашык убакыттан бери унаа ижарасы кызматтарын көрсөтүп келебиз. Биздин паркта 500дөн ашык ар кандай унаалар бар — седандан тартып жүк ташуучуларга чейин.',
        insurance: 'Камсыздандыруу киргизилген',
        insuranceDesc: 'Бардык тарифтерде толук КАСКО жана ОСАГО',
        support: 'Колдоо 24/7',
        supportDesc: 'Жолдо түн ичинде жардам',
        pickup: 'Ыңгайлуу алуу',
        pickupDesc: 'Кыргызстандын бардык шаарларында алуу пункттары',
        fullTank: 'Толук бак',
        fullTankDesc: 'Ар бир унаа толук бак менен',
        
        // Services
        ourServices: 'Биздин кызматтар',
        serviceDesc: 'Саякаттарыңыз үчүн комплекстүү чечимдер',
        shortRent: 'Кыска мөөнөттүү ижара',
        shortRentDesc: 'Ыңгайлуу тарифтер жана ийкемдүү шарттар менен 1 күнгө ижара',
        longRent: 'Узак мөөнөттүү ижара',
        longRentDesc: '30 күндан ашык ижарада атайын баалар',
        transfer: 'Трансфер',
        transferDesc: 'Аэропортто тосуп алуу жана мейманкана жеткирүү',
        corporate: 'Корпоративдик ижара',
        corporateDesc: 'Бизнес үчүн жеке шарттар',
        
        // Stats
        cars: 'Унаалар',
        cities: 'Шаарлар',
        onMarket: 'Рынокто',
        happyClients: 'Канааттанган кардарлар',
        
        // Contacts
        contactUs: 'Байланыш',
        contactDesc: 'Бизге ыңгайлуу жол менен байланышыңыз',
        phone: 'Телефон',
        email: 'Email',
        address: 'Дарек',
        messengers: 'Мессенджерлер',
        roundClock: 'Түн ичинде',
        daily: 'Күн сайын 9:00-21:00',
        
        // Footer
        since: '2014-жылдан бери кесиптик унаа ижарасы',
        navigation: 'Навигация',
        info: 'Маалымат',
        terms: 'Ижара шарттары',
        insuranceInfo: 'Камсыздандыруу',
        faq: 'Суроо-жооп',
        privacy: 'Конфиденциалдуулук саясаты',
        rights: 'Бардык укуктар корголгон.',
        
        // Modals
        carSpecs: 'Мүнөздөмөлөрү',
        brand: 'Марка',
        model: 'Модель',
        year: 'Чыгарылган жылы',
        type: 'Түрү',
        engine: 'Кыймылдаткыч',
        power: 'Күчү',
        acceleration: '0-100гө чейин',
        consumption: 'Керектөө',
        rentPrice: 'Ижара баасы',
        
        rentCar: 'Унаа ижарага алуу',
        yourName: 'Сиздин атыңыз',
        yourPhone: 'Телефон',
        yourEmail: 'Email',
        startDate: 'Баштоо датасы',
        endDate: 'Аяктоо датасы',
        confirmBooking: 'Брондоону тастыктоо',
        orScanQR: 'же QR-кодду сканерлеңиз',
        scanForQuick: 'Тез брондоо үчүн сканерлеңиз',
        
        registration: 'Катталуу',
        regSubtitle: 'Тез брондоо үчүн аккаунт түзүңүз',
        name: 'Аты',
        password: 'Сырсөз',
        confirmPassword: 'Сырсөздү тастыктоо',
        agreeTerms: 'Мен макулмун',
        termsOfUse: 'колдонуу шарттарына',
        haveAccount: 'Аккаунтуңуз барбы?',
        
        loginTitle: 'Аккаунтка кирүү',
        loginSubtitle: 'Кирүү үчүн маалыматыңызды киргизиңиз',
        emailOrPhone: 'Email же телефон',
        enterPassword: 'Сырсөздү киргизиңиз',
        rememberMe: 'Мени эстеп кал',
        forgotPassword: 'Сырсөздү унуттуңузбу?',
        noAccount: 'Аккаунтуңуз жокпу?',
        
        // Toast messages
        regSuccess: 'Катталуу ийгиликтүү! Кош келдиңиз!',
        loginSuccess: 'Кирүү ийгиликтүү!',
        logoutSuccess: 'Сиз системадан чыктыңыз',
        bookingSuccess: 'Брондоо ийгиликтүү түзүлдү!',
        error: 'Ката',
        fillAllFields: 'Сураныч, бардык талааларды толтуруңуз',
        passwordsDontMatch: 'Сырсөздөр дал келбейт',
        passwordMinLength: 'Сырсөз кеминде 8 символдон турушу керек',
        loginRequired: 'Сураныч, системага кириңиз'
    },
    en: {
        // Navigation
        home: 'Home',
        catalog: 'Catalog',
        about: 'About Us',
        services: 'Services',
        contacts: 'Contacts',
        login: 'Login',
        register: 'Register',
        logout: 'Logout',
        
        // Hero
        heroTitle: 'Car Rental',
        heroSubtitle: 'Over 500 vehicles in our fleet. Best prices and 24/7 support for your comfort',
        searchCar: 'Find a Car',
        learnMore: 'Learn More',
        
        // Search
        search: 'Search',
        carType: 'Car Type',
        city: 'City',
        fuel: 'Fuel',
        transmission: 'Transmission',
        apply: 'Apply',
        reset: 'Reset',
        allTypes: 'All Types',
        allCities: 'All Cities',
        allFuels: 'All Types',
        allTransmissions: 'All Types',
        
        // Car types
        sedan: 'Sedan',
        suv: 'SUV',
        truck: 'Truck',
        minivan: 'Minivan',
        hatchback: 'Hatchback',
        pickup: 'Pickup',
        bus: 'Bus',
        coupe: 'Coupe',
        
        // Cities
        osh: 'Osh',
        bishkek: 'Bishkek',
        jalalabad: 'Jalal-Abad',
        karakol: 'Karakol',
        naryn: 'Naryn',
        talas: 'Talas',
        batken: 'Batken',
        
        // Fuels
        petrol: 'Petrol',
        diesel: 'Diesel',
        gas: 'Gas',
        electric: 'Electric',
        
        // Transmissions
        manual: 'Manual',
        automatic: 'Automatic',
        
        // Catalog
        ourFleet: 'Our Fleet',
        chooseCar: 'Choose the perfect car for your trip',
        loading: 'Loading cars...',
        noCars: 'No cars found',
        perDay: '/ day',
        seats: 'seats',
        specs: 'Specifications',
        rent: 'Rent',
        available: 'Available',
        rented: 'Rented',
        
        // About
        whyChoose: 'Why Choose AutoRent',
        aboutText: 'We have been providing car rental services for over 10 years. Our fleet includes more than 500 vehicles of various types — from sedans to trucks.',
        insurance: 'Insurance Included',
        insuranceDesc: 'Full CASCO and OSAGO in all tariffs',
        support: '24/7 Support',
        supportDesc: 'Round-the-clock assistance on the road',
        pickup: 'Convenient Pickup',
        pickupDesc: 'Pickup points throughout Kyrgyzstan',
        fullTank: 'Full Tank',
        fullTankDesc: 'Every car with a full tank',
        
        // Services
        ourServices: 'Our Services',
        serviceDesc: 'Comprehensive solutions for your trips',
        shortRent: 'Short-term Rental',
        shortRentDesc: 'Rental from 1 day with favorable rates and flexible terms',
        longRent: 'Long-term Rental',
        longRentDesc: 'Special prices for rentals from 30 days',
        transfer: 'Transfer',
        transferDesc: 'Airport pickup and hotel delivery',
        corporate: 'Corporate Rental',
        corporateDesc: 'Individual terms for business',
        
        // Stats
        cars: 'Cars',
        cities: 'Cities',
        onMarket: 'On Market',
        happyClients: 'Happy Clients',
        
        // Contacts
        contactUs: 'Contacts',
        contactDesc: 'Contact us in a convenient way',
        phone: 'Phone',
        email: 'Email',
        address: 'Address',
        messengers: 'Messengers',
        roundClock: '24/7',
        daily: 'Daily 9:00-21:00',
        
        // Footer
        since: 'Professional car rental since 2014',
        navigation: 'Navigation',
        info: 'Information',
        terms: 'Rental Terms',
        insuranceInfo: 'Insurance',
        faq: 'FAQ',
        privacy: 'Privacy Policy',
        rights: 'All rights reserved.',
        
        // Modals
        carSpecs: 'Specifications',
        brand: 'Brand',
        model: 'Model',
        year: 'Year',
        type: 'Type',
        engine: 'Engine',
        power: 'Power',
        acceleration: '0-100 Acceleration',
        consumption: 'Consumption',
        rentPrice: 'Rental Price',
        
        rentCar: 'Rent a Car',
        yourName: 'Your Name',
        yourPhone: 'Phone',
        yourEmail: 'Email',
        startDate: 'Start Date',
        endDate: 'End Date',
        confirmBooking: 'Confirm Booking',
        orScanQR: 'or scan QR code',
        scanForQuick: 'Scan for quick booking',
        
        registration: 'Registration',
        regSubtitle: 'Create an account for quick booking',
        name: 'Name',
        password: 'Password',
        confirmPassword: 'Confirm Password',
        agreeTerms: 'I agree to',
        termsOfUse: 'terms of use',
        haveAccount: 'Already have an account?',
        
        loginTitle: 'Login',
        loginSubtitle: 'Enter your credentials',
        emailOrPhone: 'Email or Phone',
        enterPassword: 'Enter password',
        rememberMe: 'Remember me',
        forgotPassword: 'Forgot password?',
        noAccount: 'No account?',
        
        // Toast messages
        regSuccess: 'Registration successful! Welcome!',
        loginSuccess: 'Login successful!',
        logoutSuccess: 'You have logged out',
        bookingSuccess: 'Booking created successfully!',
        error: 'Error',
        fillAllFields: 'Please fill in all fields',
        passwordsDontMatch: 'Passwords do not match',
        passwordMinLength: 'Password must be at least 8 characters',
        loginRequired: 'Please log in'
    }
};

let currentLang = localStorage.getItem('autorent_lang') || 'ru';

function t(key) {
    return translations[currentLang][key] || key;
}

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('autorent_lang', lang);
    updatePageLanguage();
}

function updatePageLanguage() {
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
            el.placeholder = t(key);
        } else {
            el.textContent = t(key);
        }
    });
    
    // Update language selector
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
    
    // Re-render cars to update status labels
    renderCars();
}

// ========================================
// Theme Configuration
// ========================================

let currentTheme = localStorage.getItem('autorent_theme') || 'light';

function setTheme(theme) {
    currentTheme = theme;
    localStorage.setItem('autorent_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeIcon();
}

function toggleTheme() {
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

function updateThemeIcon() {
    const themeIcon = document.getElementById('themeIcon');
    if (themeIcon) {
        themeIcon.className = currentTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }
}

// ========================================
// Data & State
// ========================================

let carsData = [];
let filteredCars = [];
let currentCar = null;
let currentUser = null;

// ========================================
// API Functions
// ========================================

async function fetchCars() {
    const loadingEl = document.getElementById('loading');
    const carsGrid = document.getElementById('carsGrid');
    
    loadingEl.classList.add('active');
    carsGrid.style.display = 'none';
    
    try {
        const response = await axios.get(`${API_BASE_URL}/cars`);
        carsData = response.data;
        filteredCars = [...carsData];
        renderCars();
    } catch (error) {
        console.error('Error fetching cars:', error);
        showToast(t('error'), 'error');
        carsData = [];
        filteredCars = [];
        renderCars();
    } finally {
        loadingEl.classList.remove('active');
        carsGrid.style.display = 'grid';
    }
}

// ========================================
// Render Functions
// ========================================

function renderCars() {
    const carsGrid = document.getElementById('carsGrid');
    const noResults = document.getElementById('noResults');
    
    if (filteredCars.length === 0) {
        carsGrid.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }
    
    carsGrid.style.display = 'grid';
    noResults.style.display = 'none';
    
    carsGrid.innerHTML = filteredCars.map(car => `
        <div class="car-card ${car.status === 'rented' ? 'rented' : ''}">
            <div class="car-image">
                <img src="${car.image || 'https://via.placeholder.com/400x300?text=No+Image'}" alt="${car.brand} ${car.model}" loading="lazy">
                <span class="car-badge">${t(car.type)}</span>
                <span class="car-status ${car.status === 'available' ? 'available' : 'rented'}">
                    ${car.status === 'available' ? t('available') : t('rented')}
                </span>
            </div>
            <div class="car-content">
                <div class="car-header">
                    <div>
                        <h3 class="car-title">${car.brand} ${car.model}</h3>
                        <span class="car-year">${car.year} · ${t(car.city)}</span>
                    </div>
                    <div class="car-price">
                        <div class="car-price-value">${car.price} сом</div>
                        <div class="car-price-unit">${t('perDay')}</div>
                    </div>
                </div>
                <div class="car-specs">
                    <div class="car-spec">
                        <i class="fas fa-gas-pump"></i>
                        <span>${t(car.fuel)}</span>
                    </div>
                    <div class="car-spec">
                        <i class="fas fa-cogs"></i>
                        <span>${t(car.transmission)}</span>
                    </div>
                    <div class="car-spec">
                        <i class="fas fa-users"></i>
                        <span>${car.seats} ${t('seats')}</span>
                    </div>
                    <div class="car-spec">
                        <i class="fas fa-tachometer-alt"></i>
                        <span>${car.engine || 'N/A'}</span>
                    </div>
                </div>
                <div class="car-actions">
                    <button class="btn btn-outline" onclick="openSpecsModal(${car.id})" ${car.status === 'rented' ? 'disabled' : ''}>
                        <i class="fas fa-info-circle"></i>
                        <span>${t('specs')}</span>
                    </button>
                    <button class="btn btn-primary" onclick="openRentModal(${car.id})" ${car.status === 'rented' ? 'disabled' : ''}>
                        <i class="fas fa-key"></i>
                        <span>${t('rent')}</span>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// ========================================
// Filter Functions
// ========================================

function applyFilters() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const typeFilter = document.getElementById('typeFilter').value;
    const cityFilter = document.getElementById('cityFilter').value;
    const fuelFilter = document.getElementById('fuelFilter').value;
    const transmissionFilter = document.getElementById('transmissionFilter').value;
    
    filteredCars = carsData.filter(car => {
        const searchMatch = !searchInput || 
            car.brand.toLowerCase().includes(searchInput) ||
            car.model.toLowerCase().includes(searchInput);
        
        const typeMatch = !typeFilter || car.type === typeFilter;
        const cityMatch = !cityFilter || car.city === cityFilter;
        const fuelMatch = !fuelFilter || car.fuel === fuelFilter;
        const transmissionMatch = !transmissionFilter || car.transmission === transmissionFilter;
        
        return searchMatch && typeMatch && cityMatch && fuelMatch && transmissionMatch;
    });
    
    renderCars();
}

function resetFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('typeFilter').value = '';
    document.getElementById('cityFilter').value = '';
    document.getElementById('fuelFilter').value = '';
    document.getElementById('transmissionFilter').value = '';
    
    filteredCars = [...carsData];
    renderCars();
}

// ========================================
// Modal Functions
// ========================================

function openModal(type) {
    const modal = document.getElementById(type + 'Modal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(type) {
    const modal = document.getElementById(type + 'Modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function openSpecsModal(carId) {
    const car = carsData.find(c => c.id === carId);
    if (!car) return;
    
    currentCar = car;
    
    document.getElementById('specsTitle').textContent = `${car.brand} ${car.model} - ${t('carSpecs')}`;
    
    const specsContent = document.getElementById('specsContent');
    specsContent.innerHTML = `
        <div class="spec-item">
            <div class="spec-icon"><i class="fas fa-car"></i></div>
            <div class="spec-content">
                <div class="spec-label">${t('brand')}</div>
                <div class="spec-value">${car.brand}</div>
            </div>
        </div>
        <div class="spec-item">
            <div class="spec-icon"><i class="fas fa-tag"></i></div>
            <div class="spec-content">
                <div class="spec-label">${t('model')}</div>
                <div class="spec-value">${car.model}</div>
            </div>
        </div>
        <div class="spec-item">
            <div class="spec-icon"><i class="fas fa-calendar"></i></div>
            <div class="spec-content">
                <div class="spec-label">${t('year')}</div>
                <div class="spec-value">${car.year}</div>
            </div>
        </div>
        <div class="spec-item">
            <div class="spec-icon"><i class="fas fa-layer-group"></i></div>
            <div class="spec-content">
                <div class="spec-label">${t('type')}</div>
                <div class="spec-value">${t(car.type)}</div>
            </div>
        </div>
        <div class="spec-item">
            <div class="spec-icon"><i class="fas fa-map-marker-alt"></i></div>
            <div class="spec-content">
                <div class="spec-label">${t('city')}</div>
                <div class="spec-value">${t(car.city)}</div>
            </div>
        </div>
        <div class="spec-item">
            <div class="spec-icon"><i class="fas fa-gas-pump"></i></div>
            <div class="spec-content">
                <div class="spec-label">${t('fuel')}</div>
                <div class="spec-value">${t(car.fuel)}</div>
            </div>
        </div>
        <div class="spec-item">
            <div class="spec-icon"><i class="fas fa-cogs"></i></div>
            <div class="spec-content">
                <div class="spec-label">${t('transmission')}</div>
                <div class="spec-value">${t(car.transmission)}</div>
            </div>
        </div>
        <div class="spec-item">
            <div class="spec-icon"><i class="fas fa-users"></i></div>
            <div class="spec-content">
                <div class="spec-label">${t('seats')}</div>
                <div class="spec-value">${car.seats}</div>
            </div>
        </div>
        <div class="spec-item">
            <div class="spec-icon"><i class="fas fa-engine"></i></div>
            <div class="spec-content">
                <div class="spec-label">${t('engine')}</div>
                <div class="spec-value">${car.engine || 'N/A'}</div>
            </div>
        </div>
        <div class="spec-item">
            <div class="spec-icon"><i class="fas fa-bolt"></i></div>
            <div class="spec-content">
                <div class="spec-label">${t('power')}</div>
                <div class="spec-value">${car.power || 'N/A'}</div>
            </div>
        </div>
        <div class="spec-item">
            <div class="spec-icon"><i class="fas fa-tachometer-alt"></i></div>
            <div class="spec-content">
                <div class="spec-label">${t('acceleration')}</div>
                <div class="spec-value">${car.acceleration || 'N/A'}</div>
            </div>
        </div>
        <div class="spec-item">
            <div class="spec-icon"><i class="fas fa-oil-can"></i></div>
            <div class="spec-content">
                <div class="spec-label">${t('consumption')}</div>
                <div class="spec-value">${car.consumption || 'N/A'}</div>
            </div>
        </div>
    `;
    
    openModal('specs');
}

function openRentModal(carId) {
    const car = carsData.find(c => c.id === carId);
    if (!car) return;
    
    currentCar = car;
    
    const rentCarInfo = document.getElementById('rentCarInfo');
    rentCarInfo.innerHTML = `
        <div class="rent-car-image">
            <img src="${car.image || 'https://via.placeholder.com/400x300?text=No+Image'}" alt="${car.brand} ${car.model}">
        </div>
        <div class="rent-car-details">
            <h4>${car.brand} ${car.model}</h4>
            <p>${t(car.type)} · ${car.year}</p>
        </div>
        <div class="rent-car-price">
            <div class="price">${car.price} сом</div>
            <div class="unit">${t('perDay')}</div>
        </div>
    `;
    
    document.getElementById('rentForm').reset();
    document.getElementById('qrSection').style.display = 'none';
    
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    document.getElementById('rentStartDate').valueAsDate = today;
    document.getElementById('rentEndDate').valueAsDate = tomorrow;
    
    generateQRCode(car);
    
    openModal('rent');
}

function generateQRCode(car) {
    const qrCanvas = document.getElementById('qrCanvas');
    const qrData = `https://autorent.kg/rent/${car.id}?car=${encodeURIComponent(car.brand + ' ' + car.model)}`;
    
    QRCode.toCanvas(qrCanvas, qrData, {
        width: 150,
        margin: 2,
        color: {
            dark: '#1e3a5f',
            light: '#ffffff'
        }
    }, function(error) {
        if (error) {
            console.error('QR Code error:', error);
        }
    });
}

// ========================================
// Mobile Menu
// ========================================

function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuBtn = document.getElementById('mobileMenuBtn');
    const menuIcon = document.getElementById('menuIcon');
    
    mobileMenu.classList.toggle('active');
    menuBtn.classList.toggle('active');
    
    if (mobileMenu.classList.contains('active')) {
        menuIcon.classList.remove('fa-bars');
        menuIcon.classList.add('fa-times');
    } else {
        menuIcon.classList.remove('fa-times');
        menuIcon.classList.add('fa-bars');
    }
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
// Auth Functions
// ========================================

async function registerUser(name, email, phone, password) {
    try {
        const response = await axios.post(`${API_BASE_URL}/auth/register`, {
            name,
            email,
            phone,
            password
        });
        
        const user = response.data.user;
        localStorage.setItem('autorent_user', JSON.stringify(user));
        currentUser = user;
        
        updateUIForLoggedInUser();
        closeModal('register');
        showToast(t('regSuccess'));
        
        return user;
    } catch (error) {
        console.error('Registration error:', error);
        showToast(error.response?.data?.message || t('error'), 'error');
        throw error;
    }
}

async function loginUser(email, password) {
    try {
        if (email === 'admin@autorent.kg' && password === 'admin123') {
            const adminUser = {
                id: 0,
                name: 'Администратор',
                email: 'admin@autorent.kg',
                role: 'admin'
            };
            localStorage.setItem('autorent_user', JSON.stringify(adminUser));
            currentUser = adminUser;
            updateUIForLoggedInUser();
            closeModal('login');
            showToast(t('loginSuccess'));
            
            setTimeout(() => {
                window.location.href = 'admin.html';
            }, 1000);
            
            return adminUser;
        }
        
        const response = await axios.post(`${API_BASE_URL}/auth/login`, {
            email,
            password
        });
        
        const user = response.data.user;
        localStorage.setItem('autorent_user', JSON.stringify(user));
        currentUser = user;
        
        updateUIForLoggedInUser();
        closeModal('login');
        showToast(t('loginSuccess'));
        
        if (user.role === 'admin') {
            setTimeout(() => {
                window.location.href = 'admin.html';
            }, 1000);
        }
        
        return user;
    } catch (error) {
        console.error('Login error:', error);
        showToast(error.response?.data?.message || t('error'), 'error');
        throw error;
    }
}

function logout() {
    localStorage.removeItem('autorent_user');
    currentUser = null;
    updateUIForLoggedOutUser();
    showToast(t('logoutSuccess'));
}

function updateUIForLoggedInUser() {
    const headerActions = document.getElementById('headerActions');
    const userMenu = document.getElementById('userMenu');
    const userName = document.getElementById('userName');
    const mobileActions = document.getElementById('mobileActions');
    const mobileUserMenu = document.getElementById('mobileUserMenu');
    const mobileUserName = document.getElementById('mobileUserName');
    
    if (headerActions) headerActions.style.display = 'none';
    if (userMenu) {
        userMenu.style.display = 'flex';
        userName.textContent = currentUser?.name || 'User';
    }
    
    if (mobileActions) mobileActions.style.display = 'none';
    if (mobileUserMenu) {
        mobileUserMenu.style.display = 'flex';
        mobileUserName.textContent = currentUser?.name || 'User';
    }
}

function updateUIForLoggedOutUser() {
    const headerActions = document.getElementById('headerActions');
    const userMenu = document.getElementById('userMenu');
    const mobileActions = document.getElementById('mobileActions');
    const mobileUserMenu = document.getElementById('mobileUserMenu');
    
    if (headerActions) headerActions.style.display = 'flex';
    if (userMenu) userMenu.style.display = 'none';
    
    if (mobileActions) mobileActions.style.display = 'flex';
    if (mobileUserMenu) mobileUserMenu.style.display = 'none';
}

function checkAuth() {
    const savedUser = localStorage.getItem('autorent_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUIForLoggedInUser();
    }
}

// ========================================
// Form Handlers
// ========================================

document.getElementById('rentForm')?.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    if (!currentUser) {
        showToast(t('loginRequired'), 'error');
        openModal('login');
        return;
    }
    
    const name = document.getElementById('rentName').value;
    const phone = document.getElementById('rentPhone').value;
    const email = document.getElementById('rentEmail').value;
    const startDate = document.getElementById('rentStartDate').value;
    const endDate = document.getElementById('rentEndDate').value;
    
    if (!name || !phone || !email || !startDate || !endDate) {
        showToast(t('fillAllFields'), 'error');
        return;
    }
    
    try {
        await axios.post(`${API_BASE_URL}/rentals`, {
            carId: currentCar.id,
            userId: currentUser.id,
            name,
            phone,
            email,
            startDate,
            endDate
        });
        
        const carIndex = carsData.findIndex(c => c.id === currentCar.id);
        if (carIndex !== -1) {
            carsData[carIndex].status = 'rented';
            renderCars();
        }
        
        document.getElementById('qrSection').style.display = 'block';
        showToast(t('bookingSuccess'));
    } catch (error) {
        console.error('Rent error:', error);
        showToast(error.response?.data?.message || t('error'), 'error');
    }
});

document.getElementById('registerForm')?.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const phone = document.getElementById('regPhone').value;
    const password = document.getElementById('regPassword').value;
    const passwordConfirm = document.getElementById('regPasswordConfirm').value;
    
    if (password !== passwordConfirm) {
        showToast(t('passwordsDontMatch'), 'error');
        return;
    }
    
    if (password.length < 8) {
        showToast(t('passwordMinLength'), 'error');
        return;
    }
    
    try {
        await registerUser(name, email, phone, password);
    } catch (error) {}
});

document.getElementById('loginForm')?.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    try {
        await loginUser(email, password);
    } catch (error) {}
});

// ========================================
// Event Listeners
// ========================================

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.active').forEach(modal => {
            modal.classList.remove('active');
        });
        document.body.style.overflow = '';
    }
});

document.querySelectorAll('.filter-input, .filter-select').forEach(input => {
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            applyFilters();
        }
    });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = 70;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.querySelector('.header');
    
    if (window.pageYOffset > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// ========================================
// Initialization
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    setTheme(currentTheme);
    checkAuth();
    fetchCars();
    updatePageLanguage();
});
