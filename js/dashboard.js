// Lógica interactiva para el Dashboard de Radar Financiero - Versión Simulada Estática
document.addEventListener('DOMContentLoaded', () => {

    // --- DATOS POR DEFECTO PARA SIMULACIÓN (SEMBRADORES) ---
    const defaultBanks = [
        { id: 1, name: 'Banco Unión', logo_url: 'https://upload.wikimedia.org/wikipedia/commons/e/ec/Logo_Banco_Uni%C3%B3n_Bolivia.png' },
        { id: 2, name: 'Banco Nacional de Bolivia', logo_url: 'https://upload.wikimedia.org/wikipedia/commons/e/e4/Logo_BNB.png' },
        { id: 3, name: 'Banco Mercantil Santa Cruz', logo_url: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Logo_BMSC.png' },
        { id: 4, name: 'Banco Solidario (Banco Sol)', logo_url: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Logo_BancoSol.png' },
        { id: 5, name: 'Banco BCP Bolivia', logo_url: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Logo_BCP.png' },
        { id: 6, name: 'Banco Ganadero', logo_url: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Logo_Banco_Ganadero.png' }
    ];

    const defaultRates = [
        {
            id: 1,
            rate_type: 'passive',
            rate: 5.50,
            term_days: 360,
            min_amount: 1000.00,
            financial_products: {
                id: 1,
                name: 'DPF UniPlazo 360',
                type: 'dpf',
                bank_id: 1,
                banks: { id: 1, name: 'Banco Unión', logo_url: 'https://upload.wikimedia.org/wikipedia/commons/e/ec/Logo_Banco_Uni%C3%B3n_Bolivia.png' }
            }
        },
        {
            id: 2,
            rate_type: 'passive',
            rate: 2.00,
            term_days: null,
            min_amount: 50.00,
            financial_products: {
                id: 2,
                name: 'Caja de Ahorro Rendimax',
                type: 'caja_ahorro',
                bank_id: 1,
                banks: { id: 1, name: 'Banco Unión', logo_url: 'https://upload.wikimedia.org/wikipedia/commons/e/ec/Logo_Banco_Uni%C3%B3n_Bolivia.png' }
            }
        },
        {
            id: 3,
            rate_type: 'active',
            rate: 11.50,
            term_days: 1800,
            min_amount: 5000.00,
            financial_products: {
                id: 3,
                name: 'Microcrédito Productivo Unión',
                type: 'credito',
                bank_id: 1,
                banks: { id: 1, name: 'Banco Unión', logo_url: 'https://upload.wikimedia.org/wikipedia/commons/e/ec/Logo_Banco_Uni%C3%B3n_Bolivia.png' }
            }
        },
        {
            id: 4,
            rate_type: 'passive',
            rate: 5.80,
            term_days: 360,
            min_amount: 1000.00,
            financial_products: {
                id: 4,
                name: 'DPF BNB Plazo Fijo',
                type: 'dpf',
                bank_id: 2,
                banks: { id: 2, name: 'Banco Nacional de Bolivia', logo_url: 'https://upload.wikimedia.org/wikipedia/commons/e/e4/Logo_BNB.png' }
            }
        },
        {
            id: 5,
            rate_type: 'passive',
            rate: 2.50,
            term_days: null,
            min_amount: 50.00,
            financial_products: {
                id: 5,
                name: 'Banca Joven Ahorro BNB',
                type: 'caja_ahorro',
                bank_id: 2,
                banks: { id: 2, name: 'Banco Nacional de Bolivia', logo_url: 'https://upload.wikimedia.org/wikipedia/commons/e/e4/Logo_BNB.png' }
            }
        },
        {
            id: 6,
            rate_type: 'active',
            rate: 14.00,
            term_days: 1800,
            min_amount: 5000.00,
            financial_products: {
                id: 6,
                name: 'Crédito de Consumo Automático',
                type: 'credito',
                bank_id: 2,
                banks: { id: 2, name: 'Banco Nacional de Bolivia', logo_url: 'https://upload.wikimedia.org/wikipedia/commons/e/e4/Logo_BNB.png' }
            }
        },
        {
            id: 7,
            rate_type: 'passive',
            rate: 5.25,
            term_days: 360,
            min_amount: 1000.00,
            financial_products: {
                id: 7,
                name: 'DPF Rentable Mercantil',
                type: 'dpf',
                bank_id: 3,
                banks: { id: 3, name: 'Banco Mercantil Santa Cruz', logo_url: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Logo_BMSC.png' }
            }
        },
        {
            id: 8,
            rate_type: 'passive',
            rate: 1.50,
            term_days: null,
            min_amount: 50.00,
            financial_products: {
                id: 8,
                name: 'Caja de Ahorro Súper Rendidora',
                type: 'caja_ahorro',
                bank_id: 3,
                banks: { id: 3, name: 'Banco Mercantil Santa Cruz', logo_url: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Logo_BMSC.png' }
            }
        },
        {
            id: 9,
            rate_type: 'active',
            rate: 5.50,
            term_days: 7200,
            min_amount: 120000.00,
            financial_products: {
                id: 9,
                name: 'Crédito de Vivienda de Interés Social',
                type: 'credito',
                bank_id: 3,
                banks: { id: 3, name: 'Banco Mercantil Santa Cruz', logo_url: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Logo_BMSC.png' }
            }
        },
        {
            id: 10,
            rate_type: 'passive',
            rate: 6.20,
            term_days: 360,
            min_amount: 1000.00,
            financial_products: {
                id: 10,
                name: 'DPF Sol Rendidor 360',
                type: 'dpf',
                bank_id: 4,
                banks: { id: 4, name: 'Banco Solidario (Banco Sol)', logo_url: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Logo_BancoSol.png' }
            }
        },
        {
            id: 11,
            rate_type: 'passive',
            rate: 3.75,
            term_days: null,
            min_amount: 50.00,
            financial_products: {
                id: 11,
                name: 'Ahorro Sol Ganancia Directa',
                type: 'caja_ahorro',
                bank_id: 4,
                banks: { id: 4, name: 'Banco Solidario (Banco Sol)', logo_url: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Logo_BancoSol.png' }
            }
        },
        {
            id: 12,
            rate_type: 'passive',
            rate: 5.00,
            term_days: 360,
            min_amount: 1000.00,
            financial_products: {
                id: 12,
                name: 'DPF BCP Plazo Plus',
                type: 'dpf',
                bank_id: 5,
                banks: { id: 5, name: 'Banco BCP Bolivia', logo_url: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Logo_BCP.png' }
            }
        },
        {
            id: 13,
            rate_type: 'passive',
            rate: 1.00,
            term_days: null,
            min_amount: 50.00,
            financial_products: {
                id: 13,
                name: 'Cuenta Sueldo Interactiva BCP',
                type: 'caja_ahorro',
                bank_id: 5,
                banks: { id: 5, name: 'Banco BCP Bolivia', logo_url: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Logo_BCP.png' }
            }
        },
        {
            id: 14,
            rate_type: 'active',
            rate: 9.00,
            term_days: 2555,
            min_amount: 70000.00,
            financial_products: {
                id: 14,
                name: 'Crédito Vehicular BCP',
                type: 'credito',
                bank_id: 5,
                banks: { id: 5, name: 'Banco BCP Bolivia', logo_url: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Logo_BCP.png' }
            }
        }
    ];

    const defaultIndicators = [
        { id: 1, name: 'Tipo de Cambio Oficial Venta', value: 6.9600, unit: 'Bs/$' },
        { id: 2, name: 'Tipo de Cambio Oficial Compra', value: 6.8600, unit: 'Bs/$' },
        { id: 3, name: 'Inflación Acumulada Anual (INE)', value: 3.1200, unit: '%' },
        { id: 4, name: 'Valor de la UFV Diario', value: 2.4789, unit: 'Bs/UFV' },
        { id: 5, name: 'Tasa de Referencia (TRE)', value: 2.8500, unit: '%' },
        { id: 6, name: 'Tasa Básica BCB (Pasiva)', value: 4.0000, unit: '%' },
        { id: 7, name: 'Crecimiento del PIB Bolivia', value: 2.3000, unit: '%' }
    ];

    const defaultNotifications = [
        { id: 1, title: 'Banco Sol incrementa DPF', message: 'Banco Solidario (Banco Sol) sube su tasa DPF a 360 días a un 6.20% anual para montos desde 1,000 Bs.', type: 'rate_change', created_at: new Date(Date.now() - 3600000).toISOString() },
        { id: 2, title: 'UFV en Alza', message: 'El Banco Central de Bolivia reporta un nuevo valor diario de la UFV situado en 2.4789 Bs.', type: 'info', created_at: new Date(Date.now() - 7200000).toISOString() },
        { id: 3, title: 'Inflación Reportada', message: 'El Instituto Nacional de Estadística (INE) sitúa la inflación acumulada interanual en 3.12%.', type: 'info', created_at: new Date(Date.now() - 86400000).toISOString() },
        { id: 4, title: 'Vivienda Social Disponible', message: 'Banco Mercantil mantiene su tasa de interés activa para Vivienda Social regulada en 5.50% anual.', type: 'success', created_at: new Date(Date.now() - 172800000).toISOString() }
    ];

    // Helper functions for mock database storage
    function getLocalStorageItem(key, defaultValue) {
        const stored = localStorage.getItem(key);
        if (!stored) {
            localStorage.setItem(key, JSON.stringify(defaultValue));
            return defaultValue;
        }
        try {
            return JSON.parse(stored);
        } catch (e) {
            console.error('Error parseando localStorage key:', key, e);
            return defaultValue;
        }
    }

    function saveLocalStorageItem(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    }

    // --- VARIABLES DE ESTADO LOCAL ---
    let banks = [];
    let rates = [];
    let indicators = [];
    let notifications = [];
    let watchlist = [];
    let registeredUsers = [];
    let activeCharts = {};

    // Datos del Usuario Registrado
    const userName = localStorage.getItem('userName') || 'Usuario Inversionista';
    const userEmail = localStorage.getItem('userEmail') || '';
    const userId = localStorage.getItem('userId') || '1';

    // Inicializar perfil en el Header
    document.getElementById('profile-name').textContent = userName;
    document.getElementById('avatar-letters').textContent = userName.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();

    // --- MANEJO DE ROLES (SIMULACIÓN DE ADMIN) ---
    const adminToggle = document.getElementById('admin-role-toggle');
    const menuAdmin = document.getElementById('menu-admin');
    const profileRole = document.getElementById('profile-role');

    // Inicializar rol desde localStorage
    const savedRole = localStorage.getItem('userRole') || 'user';
    if (savedRole === 'admin') {
        adminToggle.checked = true;
        menuAdmin.classList.remove('hidden');
        profileRole.textContent = 'Administrador Financiero';
    } else {
        adminToggle.checked = false;
        menuAdmin.classList.add('hidden');
        profileRole.textContent = 'Usuario Inversionista';
    }

    adminToggle.addEventListener('change', (e) => {
        if (e.target.checked) {
            localStorage.setItem('userRole', 'admin');
            menuAdmin.classList.remove('hidden');
            profileRole.textContent = 'Administrador Financiero';
            showToast('Modo administrador activado.', 'success');
        } else {
            localStorage.setItem('userRole', 'user');
            menuAdmin.classList.add('hidden');
            profileRole.textContent = 'Usuario Inversionista';
            showToast('Modo de solo lectura activado.', 'info');
            
            // Si estaba en la pestaña admin, regresarlo a resumen
            const activeTab = document.querySelector('.menu-item.active').dataset.tab;
            if (activeTab === 'admin') {
                switchTab('resumen');
            }
        }
    });

    // --- SISTEMA DE NAVEGACIÓN SPA ---
    const menuItems = document.querySelectorAll('.menu-item');
    const tabPanels = document.querySelectorAll('.tab-panel');
    const tabTitle = document.getElementById('tab-title');

    function switchTab(tabId) {
        menuItems.forEach(item => {
            if (item.dataset.tab === tabId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        tabPanels.forEach(panel => {
            if (panel.id === `tab-${tabId}`) {
                panel.classList.add('active');
            } else {
                panel.classList.remove('active');
            }
        });

        // Títulos de pestañas
        const titles = {
            'resumen': 'Resumen General',
            'comparador': 'Comparador de Tasas Bancarias',
            'indicadores': 'Módulo de Indicadores Económicos',
            'riesgo': 'Modelo de Riesgo Financiero',
            'calculadoras': 'Calculadoras y Simulador Financiero',
            'favoritos': 'Mi Watchlist y Alertas',
            'admin': 'Panel Administrativo del Sistema'
        };
        tabTitle.textContent = titles[tabId] || 'Radar Financiero';

        // Recargar o repintar cosas específicas si es necesario
        if (tabId === 'resumen') {
            renderResumenTab();
        } else if (tabId === 'comparador') {
            renderComparadorTable();
        } else if (tabId === 'indicadores') {
            renderIndicatorsTab();
        } else if (tabId === 'favoritos') {
            renderWatchlist();
            renderNotifications();
        } else if (tabId === 'admin') {
            renderAdminPanel();
        }
    }

    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const tabId = item.dataset.tab;
            switchTab(tabId);
        });
    });

    // --- CERRAR SESIÓN ---
    document.getElementById('logout-btn').addEventListener('click', () => {
        localStorage.removeItem('userRegistered');
        localStorage.removeItem('userName');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userPhone');
        localStorage.removeItem('userRole');
        localStorage.removeItem('userId');
        showToast('Sesión cerrada con éxito. Redirigiendo...', 'info');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1200);
    });

    // --- NOTIFICACIONES TOAST DEL DASHBOARD ---
    const toastEl = document.getElementById('dashboard-toast');
    const toastTextEl = toastEl.querySelector('.toast-text');

    function showToast(message, type = 'success') {
        toastTextEl.textContent = message;
        toastEl.className = `toast ${type}`;
        toastEl.classList.remove('hidden');
        setTimeout(() => {
            toastEl.classList.add('hidden');
        }, 4000);
    }

    // ==================== OPERACIONES DE DATOS SIMULADAS ====================

    // 1. Obtener Bancos
    async function loadBanks() {
        banks = getLocalStorageItem('rf_banks', defaultBanks);
    }

    // 2. Obtener Tasas / Productos unificados
    async function loadRates() {
        rates = getLocalStorageItem('rf_rates', defaultRates);
    }

    // 3. Obtener Indicadores Económicos
    async function loadIndicators() {
        indicators = getLocalStorageItem('rf_indicators', defaultIndicators);
    }

    // 4. Obtener Notificaciones
    async function loadNotifications() {
        notifications = getLocalStorageItem('rf_notifications', defaultNotifications);
    }

    // 5. Obtener Watchlist de Usuario
    async function loadWatchlist() {
        const rawWatchlist = getLocalStorageItem('rf_watchlist', []);
        const userWatchItems = rawWatchlist.filter(item => item.registro_id === userId);
        
        watchlist = userWatchItems.map(item => {
            const rateObj = rates.find(r => r.financial_products && r.financial_products.id === parseInt(item.product_id));
            if (!rateObj) return null;
            
            return {
                id: item.id,
                product_id: item.product_id,
                financial_products: {
                    id: rateObj.financial_products.id,
                    name: rateObj.financial_products.name,
                    type: rateObj.financial_products.type,
                    banks: {
                        name: rateObj.financial_products.banks.name,
                        logo_url: rateObj.financial_products.banks.logo_url
                    },
                    interest_rates: [{
                        id: rateObj.id,
                        rate: rateObj.rate,
                        term_days: rateObj.term_days,
                        min_amount: rateObj.min_amount
                    }]
                }
            };
        }).filter(item => item !== null);
    }

    // Cargar todo al inicio
    async function initData() {
        try {
            await loadBanks();
            await loadRates();
            await loadIndicators();
            await loadNotifications();
            await loadWatchlist();
            renderResumenTab();
        } catch (err) {
            console.error('Error al inicializar datos:', err);
            showToast('Error de conexión con el sistema de base de datos simulado.', 'error');
        }
    }

    initData();

    // ==================== RENDERS DE PESTAÑAS ====================

    // PESTAÑA: RESUMEN GENERAL
    function renderResumenTab() {
        // Cargar los KPI superiores
        const inflacionInd = indicators.find(i => i.name.includes('Inflación'));
        const ufvInd = indicators.find(i => i.name.includes('UFV'));
        
        if (inflacionInd) {
            document.getElementById('metric-inflacion').textContent = `${parseFloat(inflacionInd.value).toFixed(2)}${inflacionInd.unit}`;
            document.getElementById('risk-inflation-val').textContent = `${parseFloat(inflacionInd.value).toFixed(2)}${inflacionInd.unit}`;
        }
        if (ufvInd) {
            document.getElementById('metric-ufv').textContent = `Bs. ${parseFloat(ufvInd.value).toFixed(4)}`;
        }

        // Calcular promedio de tasas pasivas
        const passiveRates = rates.filter(r => r.rate_type === 'passive');
        if (passiveRates.length > 0) {
            const avg = passiveRates.reduce((sum, r) => sum + parseFloat(r.rate), 0) / passiveRates.length;
            document.getElementById('metric-tasa-promedio').textContent = `${avg.toFixed(2)}%`;
            
            // Actualizar valor de riesgo real neto
            if (inflacionInd) {
                const realNet = ((1 + avg/100) / (1 + parseFloat(inflacionInd.value)/100) - 1) * 100;
                document.getElementById('risk-real-val').textContent = `${realNet.toFixed(2)}%`;
            }
        }

        // Renderizar tabla de mejores tasas DPF (plazo 360)
        const bestRatesBody = document.getElementById('best-rates-table');
        bestRatesBody.innerHTML = '';
        
        const dpfRates = rates
            .filter(r => r.financial_products && r.financial_products.type === 'dpf')
            .sort((a, b) => parseFloat(b.rate) - parseFloat(a.rate))
            .slice(0, 4);

        if (dpfRates.length === 0) {
            bestRatesBody.innerHTML = `<tr><td colspan="5" class="text-center">No hay tasas de DPF registradas en la base de datos simulada.</td></tr>`;
        }

        dpfRates.forEach(r => {
            const prod = r.financial_products;
            const bank = prod.banks;
            const logo = bank.logo_url ? `<img src="${bank.logo_url}" class="logo-thumbnail" onerror="this.src='https://placehold.co/50x50/151f32/fff?text=${bank.name[0]}'">` : '';
            
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${logo} ${bank.name}</td>
                <td>${prod.name}</td>
                <td class="text-success font-bold">${parseFloat(r.rate).toFixed(2)}%</td>
                <td>${parseFloat(r.min_amount).toLocaleString('es-BO')} Bs.</td>
                <td>
                    <button class="btn-action btn-add-fav" data-id="${prod.id}">Seguir</button>
                </td>
            `;
            bestRatesBody.appendChild(tr);
        });

        // Configurar botones "Seguir" en la tabla
        bestRatesBody.querySelectorAll('.btn-add-fav').forEach(btn => {
            btn.addEventListener('click', () => {
                const prodId = btn.dataset.id;
                toggleWatchlist(prodId);
            });
        });

        // Cargar Alertas Recientes en Resumen
        const alertsList = document.getElementById('resumen-alerts-list');
        alertsList.innerHTML = '';
        notifications.slice(0, 3).forEach(n => {
            const div = document.createElement('div');
            div.className = `alert-item ${n.type || 'info'}`;
            div.innerHTML = `
                <span class="alert-icon">${n.type === 'success' ? '🟢' : n.type === 'rate_change' ? '⚡' : '🔵'}</span>
                <div class="alert-content">
                    <h5>${n.title}</h5>
                    <p>${n.message}</p>
                </div>
            `;
            alertsList.appendChild(div);
        });

        // Inicializar Gráfico de Rendimientos
        initRatesChart();
    }

    // GRÁFICO: RENDIMIENTO DE TASAS
    function initRatesChart() {
        if (activeCharts['rates']) {
            activeCharts['rates'].destroy();
        }

        const ctx = document.getElementById('ratesChart').getContext('2d');
        
        // Obtener tasas pasivas por banco
        const labels = [];
        const dpfData = [];
        const ahorroData = [];

        banks.forEach(b => {
            labels.push(b.name);
            
            // Buscar DPF de este banco
            const bDpf = rates.find(r => r.financial_products && r.financial_products.bank_id === b.id && r.financial_products.type === 'dpf');
            dpfData.push(bDpf ? parseFloat(bDpf.rate) : 0);

            // Buscar Caja de Ahorro
            const bAhorro = rates.find(r => r.financial_products && r.financial_products.bank_id === b.id && r.financial_products.type === 'caja_ahorro');
            ahorroData.push(bAhorro ? parseFloat(bAhorro.rate) : 0);
        });

        activeCharts['rates'] = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Depósitos a Plazo Fijo (DPF) %',
                        data: dpfData,
                        backgroundColor: '#10b981',
                        borderRadius: 6
                    },
                    {
                        label: 'Cajas de Ahorro %',
                        data: ahorroData,
                        backgroundColor: '#6366f1',
                        borderRadius: 6
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: '#94a3b8', font: { family: 'Inter' } }
                    }
                },
                scales: {
                    y: {
                        grid: { color: 'rgba(255,255,255,0.05)' },
                        ticks: { color: '#94a3b8' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#94a3b8' }
                    }
                }
            }
        });
    }

    // PESTAÑA: COMPARADOR DE TASAS
    const compSearch = document.getElementById('comp-search');
    const compType = document.getElementById('comp-type');
    const compSort = document.getElementById('comp-sort');

    compSearch.addEventListener('input', renderComparadorTable);
    compType.addEventListener('change', renderComparadorTable);
    compSort.addEventListener('change', renderComparadorTable);

    function renderComparadorTable() {
        const compBody = document.getElementById('comparador-table');
        compBody.innerHTML = '';

        const searchQuery = compSearch.value.toLowerCase();
        const typeFilter = compType.value;
        const sortFilter = compSort.value;

        // Filtrar
        let filteredRates = rates.filter(r => {
            if (!r.financial_products) return false;
            const prod = r.financial_products;
            const bank = prod.banks || { name: '' };

            const matchesSearch = prod.name.toLowerCase().includes(searchQuery) || bank.name.toLowerCase().includes(searchQuery);
            const matchesType = typeFilter === 'all' || prod.type === typeFilter;

            return matchesSearch && matchesType;
        });

        // Ordenar
        filteredRates.sort((a, b) => {
            if (sortFilter === 'rate-desc') return parseFloat(b.rate) - parseFloat(a.rate);
            if (sortFilter === 'rate-asc') return parseFloat(a.rate) - parseFloat(b.rate);
            if (sortFilter === 'bank-asc') {
                const nameA = a.financial_products.banks.name.toLowerCase();
                const nameB = b.financial_products.banks.name.toLowerCase();
                return nameA.localeCompare(nameB);
            }
            return 0;
        });

        if (filteredRates.length === 0) {
            compBody.innerHTML = `<tr><td colspan="7" class="text-center">No se encontraron productos financieros que coincidan con los filtros.</td></tr>`;
            return;
        }

        filteredRates.forEach(r => {
            const prod = r.financial_products;
            const bank = prod.banks;
            const logo = bank.logo_url ? `<img src="${bank.logo_url}" class="logo-thumbnail" onerror="this.src='https://placehold.co/50x50/151f32/fff?text=${bank.name[0]}'">` : '';
            
            const isFav = watchlist.some(w => w.product_id === prod.id);
            const favIcon = isFav ? '★' : '☆';
            const favClass = isFav ? 'btn-delete' : 'btn-action';

            const term = r.term_days ? `${r.term_days} Días` : 'N/A';
            const minAmt = r.min_amount ? `${parseFloat(r.min_amount).toLocaleString('es-BO')} Bs.` : '0 Bs.';
            const isCred = prod.type === 'credito';
            
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${logo} ${bank.name}</td>
                <td><span class="badge ${prod.type}">${prod.type.toUpperCase().replace('_', ' ')}</span></td>
                <td>${prod.name}</td>
                <td class="${isCred ? 'text-error' : 'text-success'} font-bold">${parseFloat(r.rate).toFixed(2)}%</td>
                <td>${term}</td>
                <td>${minAmt}</td>
                <td>
                    <button class="${favClass} btn-fav" data-id="${prod.id}">${favIcon}</button>
                </td>
            `;
            compBody.appendChild(tr);
        });

        // Agregar eventos de favoritos
        compBody.querySelectorAll('.btn-fav').forEach(btn => {
            btn.addEventListener('click', () => {
                const prodId = btn.dataset.id;
                toggleWatchlist(prodId);
            });
        });
    }

    // PESTAÑA: INDICADORES ECONOMICOS
    function renderIndicatorsTab() {
        const detailsContainer = document.getElementById('indicators-list-details');
        detailsContainer.innerHTML = '';

        indicators.forEach(ind => {
            const div = document.createElement('div');
            div.className = 'indicator-row';
            div.innerHTML = `
                <span class="indicator-name">${ind.name}</span>
                <div class="indicator-val-group">
                    <span class="indicator-value">${parseFloat(ind.value).toFixed(ind.name.includes('UFV') ? 4 : 2)}</span>
                    <span class="indicator-unit">${ind.unit}</span>
                </div>
            `;
            detailsContainer.appendChild(div);
        });

        // Gráfico de Indicadores
        initIndicatorsChart();
    }

    function initIndicatorsChart() {
        if (activeCharts['indicators']) {
            activeCharts['indicators'].destroy();
        }

        const ctx = document.getElementById('indicatorsChart').getContext('2d');
        const labels = indicators.map(i => i.name.replace(' (INE)', '').replace(' Diario', ''));
        const values = indicators.map(i => parseFloat(i.value));

        activeCharts['indicators'] = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Valores macroeconómicos Bolivia',
                    data: values,
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.3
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
                        grid: { color: 'rgba(255,255,255,0.05)' },
                        ticks: { color: '#94a3b8' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#94a3b8' }
                    }
                }
            }
        });
    }

    // PESTAÑA: MODELO DE RIESGO FINANCIERO
    const btnCalcRisk = document.getElementById('btn-calc-risk');
    const riskAmount = document.getElementById('risk-amount');
    const riskRate = document.getElementById('risk-rate');
    const riskResult = document.getElementById('risk-result');

    btnCalcRisk.addEventListener('click', () => {
        const amount = parseFloat(riskAmount.value);
        const nominalRate = parseFloat(riskRate.value);

        const inflacionInd = indicators.find(i => i.name.includes('Inflación'));
        const inflationRate = inflacionInd ? parseFloat(inflacionInd.value) : 3.12;

        if (isNaN(amount) || isNaN(nominalRate)) {
            showToast('Por favor, ingresa montos válidos.', 'error');
            return;
        }

        // Cálculos
        const nominalInterest = amount * (nominalRate / 100);
        
        // Rendimiento real ajustado: (1 + nominal) / (1 + inflacion) - 1
        const realRate = ((1 + nominalRate/100) / (1 + inflationRate/100) - 1);
        const realGain = amount * realRate;
        const inflationLoss = amount * (inflationRate / 100);

        document.getElementById('res-risk-capital').textContent = `${amount.toLocaleString('es-BO', {minimumFractionDigits: 2})} Bs.`;
        document.getElementById('res-risk-nominal').textContent = `+${nominalInterest.toLocaleString('es-BO', {minimumFractionDigits: 2})} Bs.`;
        document.getElementById('res-risk-loss').textContent = `-${inflationLoss.toLocaleString('es-BO', {minimumFractionDigits: 2})} Bs.`;
        document.getElementById('res-risk-net').textContent = `${realGain >= 0 ? '+' : ''}${realGain.toLocaleString('es-BO', {minimumFractionDigits: 2})} Bs.`;

        const netEl = document.getElementById('res-risk-net');
        if (realGain < 0) {
            netEl.className = 'text-error font-bold';
        } else {
            netEl.className = 'text-success font-bold';
        }

        riskResult.classList.remove('hidden');
    });

    // PESTAÑA: CALCULADORAS (SUB-TABS)
    const subTabBtns = document.querySelectorAll('.tab-sub-btn');
    const subTabPanels = document.querySelectorAll('.sub-tab-panel');

    subTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            subTabBtns.forEach(b => b.classList.remove('active'));
            subTabPanels.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const subId = btn.dataset.sub;
            document.getElementById(subId).classList.add('active');

            if (subId === 'calc-sim') {
                updateSimulator();
            }
        });
    });

    // Calculadora DPF
    const formDpf = document.getElementById('form-calc-dpf');
    formDpf.addEventListener('submit', (e) => {
        e.preventDefault();
        const capital = parseFloat(document.getElementById('dpf-capital').value);
        const rate = parseFloat(document.getElementById('dpf-tasa').value);
        const days = parseInt(document.getElementById('dpf-plazo').value);

        const interest = (capital * (rate / 100) * days) / 360;
        const total = capital + interest;

        document.getElementById('val-dpf-capital').textContent = `${capital.toLocaleString('es-BO')} Bs.`;
        document.getElementById('val-dpf-interes').textContent = `${interest.toLocaleString('es-BO', {maximumFractionDigits: 2})} Bs.`;
        document.getElementById('val-dpf-total').textContent = `${total.toLocaleString('es-BO', {maximumFractionDigits: 2})} Bs.`;

        document.getElementById('dpf-result').classList.remove('hidden');
    });

    // Calculadora de Rendimiento Real
    const formReal = document.getElementById('form-calc-real');
    formReal.addEventListener('submit', (e) => {
        e.preventDefault();
        const nominal = parseFloat(document.getElementById('real-nominal').value);
        const inflation = parseFloat(document.getElementById('real-inflacion').value);

        const realRate = (((1 + nominal/100) / (1 + inflation/100)) - 1) * 100;
        const resultVal = document.getElementById('val-real-result');
        resultVal.textContent = `${realRate.toFixed(2)}%`;

        if (realRate < 0) {
            resultVal.className = 'text-error text-center';
        } else {
            resultVal.className = 'text-success text-center';
        }

        document.getElementById('real-result').classList.remove('hidden');
    });

    // Simulador de Escenarios
    const simCapitalInput = document.getElementById('sim-capital');
    simCapitalInput.addEventListener('input', updateSimulator);

    function updateSimulator() {
        const capital = parseFloat(simCapitalInput.value) || 0;
        
        // Optimista: Nominal 6.5%, Inflación 2%
        const optRate = ((1 + 6.50/100) / (1 + 2.00/100) - 1);
        document.getElementById('sim-opt-real').textContent = `${(capital * optRate).toLocaleString('es-BO', {maximumFractionDigits: 2})} Bs.`;

        // Base: Nominal 5.68%, Inflación 3.12%
        const baseRate = ((1 + 5.68/100) / (1 + 3.12/100) - 1);
        document.getElementById('sim-base-real').textContent = `${(capital * baseRate).toLocaleString('es-BO', {maximumFractionDigits: 2})} Bs.`;

        // Pesimista: Nominal 5.0%, Inflación 6.5%
        const pesRate = ((1 + 5.00/100) / (1 + 6.50/100) - 1);
        const pesVal = capital * pesRate;
        const pesEl = document.getElementById('sim-pes-real');
        pesEl.textContent = `${pesVal.toLocaleString('es-BO', {maximumFractionDigits: 2})} Bs.`;
        pesEl.className = pesVal < 0 ? 'text-error font-bold' : 'text-success font-bold';
    }

    // PESTAÑA: WATCHLIST Y ALERTAS
    function renderWatchlist() {
        const body = document.getElementById('watchlist-table-body');
        body.innerHTML = '';

        if (watchlist.length === 0) {
            body.innerHTML = `<tr><td colspan="4" class="text-center">No estás siguiendo ningún producto aún.</td></tr>`;
            return;
        }

        watchlist.forEach(w => {
            const prod = w.financial_products;
            if (!prod) return;
            const bank = prod.banks;
            const rateObj = prod.interest_rates && prod.interest_rates[0] ? prod.interest_rates[0] : { rate: 0 };
            
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${bank ? bank.name : ''}</td>
                <td>${prod.name}</td>
                <td class="text-success font-bold">${parseFloat(rateObj.rate).toFixed(2)}%</td>
                <td>
                    <button class="btn-delete btn-remove-fav" data-id="${prod.id}">Eliminar</button>
                </td>
            `;
            body.appendChild(tr);
        });

        body.querySelectorAll('.btn-remove-fav').forEach(btn => {
            btn.addEventListener('click', () => {
                const prodId = btn.dataset.id;
                toggleWatchlist(prodId);
            });
        });
    }

    function renderNotifications() {
        const container = document.getElementById('alerts-list-container');
        container.innerHTML = '';

        notifications.forEach(n => {
            const div = document.createElement('div');
            div.className = `alert-item ${n.type || 'info'}`;
            div.innerHTML = `
                <span class="alert-icon">${n.type === 'success' ? '🟢' : n.type === 'rate_change' ? '⚡' : '🔵'}</span>
                <div class="alert-content">
                    <h5>${n.title}</h5>
                    <p>${n.message}</p>
                    <small class="text-secondary">${new Date(n.created_at).toLocaleString()}</small>
                </div>
            `;
            container.appendChild(div);
        });
    }

    // TOGGLE WATCHLIST (ADD / REMOVE)
    async function toggleWatchlist(productId) {
        productId = parseInt(productId);
        const rawWatchlist = getLocalStorageItem('rf_watchlist', []);
        const isFav = rawWatchlist.some(w => w.registro_id === userId && w.product_id === productId);

        try {
            if (isFav) {
                // Eliminar de favoritos
                const updated = rawWatchlist.filter(w => !(w.registro_id === userId && w.product_id === productId));
                saveLocalStorageItem('rf_watchlist', updated);
                showToast('Eliminado de tu lista de seguimiento.', 'info');
            } else {
                // Agregar a favoritos
                rawWatchlist.push({
                    id: 'fav_' + Date.now() + Math.floor(Math.random() * 1000),
                    registro_id: userId,
                    product_id: productId
                });
                saveLocalStorageItem('rf_watchlist', rawWatchlist);
                showToast('Agregado a tu lista de seguimiento.', 'success');
            }

            // Recargar datos y actualizar UI activa
            await loadWatchlist();
            const activeTab = document.querySelector('.menu-item.active').dataset.tab;
            if (activeTab === 'comparador') renderComparadorTable();
            if (activeTab === 'favoritos') renderWatchlist();
            if (activeTab === 'resumen') renderResumenTab();

        } catch (err) {
            console.error('Error al modificar favorito:', err);
            showToast('No se pudo guardar la acción.', 'error');
        }
    }

    // ==================== PANEL DE ADMINISTRACIÓN (CRUD) SIMULADO ====================

    // Cargar listas y desplegables de admin
    function renderAdminPanel() {
        // Rellenar Lista de Bancos
        const banksList = document.getElementById('admin-banks-list');
        banksList.innerHTML = '';
        banks.forEach(b => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${b.name}</span>
                <button class="btn-delete btn-del-bank" data-id="${b.id}">Borrar</button>
            `;
            banksList.appendChild(li);
        });

        banksList.querySelectorAll('.btn-del-bank').forEach(btn => {
            btn.addEventListener('click', async () => {
                const id = btn.dataset.id;
                if (confirm('¿Estás seguro de eliminar este banco? Se borrarán todas sus tasas asociadas.')) {
                    await deleteBank(id);
                }
            });
        });

        // Rellenar Selector de Bancos en Formulario de Tasas
        const bankSelect = document.getElementById('admin-rate-bank');
        bankSelect.innerHTML = '<option value="">-- Seleccionar Banco --</option>';
        banks.forEach(b => {
            const opt = document.createElement('option');
            opt.value = b.id;
            opt.textContent = b.name;
            bankSelect.appendChild(opt);
        });

        // Rellenar Tabla de Indicadores para Modificación Rápida
        const indTable = document.getElementById('admin-indicators-table');
        indTable.innerHTML = '';
        indicators.forEach(ind => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${ind.name}</td>
                <td><input type="number" step="0.0001" value="${parseFloat(ind.value)}" class="input-inline-val" data-id="${ind.id}"></td>
                <td>${ind.unit}</td>
                <td>
                    <button class="btn-action btn-update-ind" data-id="${ind.id}">Actualizar</button>
                </td>
            `;
            indTable.appendChild(tr);
        });

        indTable.querySelectorAll('.btn-update-ind').forEach(btn => {
            btn.addEventListener('click', async () => {
                const id = btn.dataset.id;
                const valInput = indTable.querySelector(`input[data-id="${id}"]`);
                await updateIndicator(id, parseFloat(valInput.value));
            });
        });

        // Cargar Tabla de Usuarios Registrados
        loadRegisteredUsers();
    }

    // Cargar Usuarios
    async function loadRegisteredUsers() {
        try {
            registeredUsers = getLocalStorageItem('rf_users', [
                { nombre_completo: 'Kamila Miranda', correo: 'kamila@radar.bo', telefono: '+591 78945612', created_at: new Date(Date.now() - 864000000).toISOString() }
            ]);

            const usersTable = document.getElementById('admin-users-table');
            usersTable.innerHTML = '';
            
            if (registeredUsers.length === 0) {
                usersTable.innerHTML = `<tr><td colspan="4" class="text-center">No hay usuarios registrados en el sistema.</td></tr>`;
                return;
            }

            registeredUsers.forEach(u => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${u.nombre_completo}</td>
                    <td>${u.correo}</td>
                    <td>${u.telefono}</td>
                    <td>${new Date(u.created_at).toLocaleDateString()}</td>
                `;
                usersTable.appendChild(tr);
            });
        } catch (err) {
            console.error('Error al cargar usuarios:', err);
        }
    }

    // CRUD: Agregar Banco
    const bankForm = document.getElementById('admin-bank-form');
    bankForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('admin-bank-name').value.trim();
        const logo_url = document.getElementById('admin-bank-logo').value.trim();

        try {
            let currentBanks = getLocalStorageItem('rf_banks', defaultBanks);
            const newId = currentBanks.length > 0 ? Math.max(...currentBanks.map(b => b.id)) + 1 : 1;
            
            currentBanks.push({ id: newId, name, logo_url });
            saveLocalStorageItem('rf_banks', currentBanks);

            showToast('Banco agregado con éxito.', 'success');
            bankForm.reset();
            await loadBanks();
            renderAdminPanel();
        } catch (err) {
            console.error(err);
            showToast('Error al agregar el banco.', 'error');
        }
    });

    // CRUD: Eliminar Banco
    async function deleteBank(id) {
        id = parseInt(id);
        try {
            let currentBanks = getLocalStorageItem('rf_banks', defaultBanks);
            currentBanks = currentBanks.filter(b => b.id !== id);
            saveLocalStorageItem('rf_banks', currentBanks);

            // Eliminar tasas asociadas a este banco
            let currentRates = getLocalStorageItem('rf_rates', defaultRates);
            currentRates = currentRates.filter(r => r.financial_products && r.financial_products.bank_id !== id);
            saveLocalStorageItem('rf_rates', currentRates);

            // Eliminar de Watchlist si ya no existe el producto
            let rawWatchlist = getLocalStorageItem('rf_watchlist', []);
            rawWatchlist = rawWatchlist.filter(w => {
                return currentRates.some(r => r.financial_products && r.financial_products.id === w.product_id);
            });
            saveLocalStorageItem('rf_watchlist', rawWatchlist);

            showToast('Banco y sus tasas asociadas eliminados con éxito.', 'info');
            
            await loadBanks();
            await loadRates();
            await loadWatchlist();
            renderAdminPanel();
            
            // Si la vista activa es resumen, comparador o favoritos, repintar
            const activeTab = document.querySelector('.menu-item.active').dataset.tab;
            if (activeTab === 'resumen') renderResumenTab();
            if (activeTab === 'comparador') renderComparadorTable();
            if (activeTab === 'favoritos') renderWatchlist();

        } catch (err) {
            console.error(err);
            showToast('Error al eliminar banco.', 'error');
        }
    }

    // CRUD: Registrar Tasa / Producto
    const rateForm = document.getElementById('admin-rate-form');
    rateForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const bank_id = document.getElementById('admin-rate-bank').value;
        const type = document.getElementById('admin-rate-type').value;
        const name = document.getElementById('admin-rate-name').value.trim();
        const rate = parseFloat(document.getElementById('admin-rate-value').value);
        const term_days = document.getElementById('admin-rate-term').value;
        const min_amount = document.getElementById('admin-rate-min').value;

        if (!bank_id) {
            showToast('Por favor, selecciona un banco.', 'error');
            return;
        }

        const rate_type = type === 'credito' ? 'active' : 'passive';

        // Buscar el banco emisor
        const selectedBankId = parseInt(bank_id);
        const bankObj = banks.find(b => b.id === selectedBankId);
        const bankName = bankObj ? bankObj.name : 'Banco';
        const bankLogo = bankObj ? bankObj.logo_url : '';

        try {
            let currentRates = getLocalStorageItem('rf_rates', defaultRates);
            
            const newRateId = currentRates.length > 0 ? Math.max(...currentRates.map(r => r.id)) + 1 : 1;
            const newProductId = currentRates.length > 0 ? Math.max(...currentRates.map(r => r.financial_products ? r.financial_products.id : 0)) + 1 : 1;

            const newRateObj = {
                id: newRateId,
                rate_type,
                rate,
                term_days: term_days ? parseInt(term_days) : null,
                min_amount: min_amount ? parseFloat(min_amount) : 0,
                financial_products: {
                    id: newProductId,
                    name,
                    type,
                    bank_id: selectedBankId,
                    banks: {
                        id: selectedBankId,
                        name: bankName,
                        logo_url: bankLogo
                    }
                }
            };

            currentRates.push(newRateObj);
            saveLocalStorageItem('rf_rates', currentRates);

            showToast('Producto y tasa registrados con éxito.', 'success');
            rateForm.reset();
            
            await loadRates();
            renderAdminPanel();

            // Agregar alerta de nueva tasa
            let currentNotifications = getLocalStorageItem('rf_notifications', defaultNotifications);
            const newNotifId = currentNotifications.length > 0 ? Math.max(...currentNotifications.map(n => n.id)) + 1 : 1;
            currentNotifications.unshift({
                id: newNotifId,
                title: `${bankName} registra nueva tasa`,
                message: `${bankName} añade el producto "${name}" con una tasa anual del ${rate.toFixed(2)}%.`,
                type: 'rate_change',
                created_at: new Date().toISOString()
            });
            saveLocalStorageItem('rf_notifications', currentNotifications);
            await loadNotifications();

        } catch (err) {
            console.error(err);
            showToast('Error al registrar producto financiero.', 'error');
        }
    });

    // CRUD: Actualizar Indicador
    async function updateIndicator(id, value) {
        id = parseInt(id);
        try {
            let currentIndicators = getLocalStorageItem('rf_indicators', defaultIndicators);
            currentIndicators = currentIndicators.map(ind => {
                if (ind.id === id) {
                    return { ...ind, value: parseFloat(value) };
                }
                return ind;
            });
            saveLocalStorageItem('rf_indicators', currentIndicators);

            showToast('Indicador económico actualizado.', 'success');
            await loadIndicators();
            renderAdminPanel();

            // Agregar alerta de indicador actualizado
            const updatedInd = indicators.find(i => i.id === id);
            if (updatedInd) {
                let currentNotifications = getLocalStorageItem('rf_notifications', defaultNotifications);
                const newNotifId = currentNotifications.length > 0 ? Math.max(...currentNotifications.map(n => n.id)) + 1 : 1;
                currentNotifications.unshift({
                    id: newNotifId,
                    title: 'Indicador Actualizado',
                    message: `El indicador "${updatedInd.name}" ha sido actualizado oficialmente a ${parseFloat(value).toFixed(updatedInd.name.includes('UFV') ? 4 : 2)} ${updatedInd.unit}.`,
                    type: 'info',
                    created_at: new Date().toISOString()
                });
                saveLocalStorageItem('rf_notifications', currentNotifications);
                await loadNotifications();
            }

        } catch (err) {
            console.error(err);
            showToast('Error al actualizar el indicador.', 'error');
        }
    }
});
