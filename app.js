// State Management
let currentView = 'dashboard';
let mobileMenuOpen = false;

// Initial Data
let materials = [
    { id: 'm1', name: 'دانه قهوه (عربیکا)', unit: 'کیلوگرم', costPerUnit: 800000 },
    { id: 'm2', name: 'شیر پرچرب', unit: 'لیتر', costPerUnit: 35000 },
    { id: 'm3', name: 'سیروپ کارامل', unit: 'لیتر', costPerUnit: 450000 },
    { id: 'm4', name: 'پودر شکلات', unit: 'کیلوگرم', costPerUnit: 300000 },
    { id: 'm5', name: 'لیوان بیرون‌بر', unit: 'عدد', costPerUnit: 2000 },
    { id: 'm6', name: 'پاکت قهوه (250 گرم)', unit: 'عدد', costPerUnit: 5000 },
    { id: 'm7', name: 'پاکت قهوه (1 کیلو)', unit: 'عدد', costPerUnit: 12000 },
];

let fixedCosts = [
    { id: 'fc1', name: 'اجاره مغازه', amount: 15000000 },
    { id: 'fc2', name: 'حقوق باریستا', amount: 12000000 },
    { id: 'fc3', name: 'قبض برق', amount: 2000000 },
    { id: 'fc4', name: 'اینترنت و تلفن', amount: 500000 },
    { id: 'fc5', name: 'مالیات و عوارض', amount: 1000000 },
];

let products = [
    {
        id: 'p1',
        name: 'اسپرسو سینگل',
        sellingPrice: 45000,
        dailySalesEstimate: 30,
        unit: 'فنجان',
        recipe: [
            { materialId: 'm1', amount: 0.018 }, // 18g coffee
            { materialId: 'm5', amount: 1 },    // 1 cup
        ]
    },
    {
        id: 'p2',
        name: 'کاپوچینو',
        sellingPrice: 65000,
        dailySalesEstimate: 20,
        unit: 'فنجان',
        recipe: [
            { materialId: 'm1', amount: 0.018 },
            { materialId: 'm2', amount: 0.15 }, // 150ml milk
            { materialId: 'm5', amount: 1 },
        ]
    },
    {
        id: 'p3',
        name: 'لاته',
        sellingPrice: 70000,
        dailySalesEstimate: 25,
        unit: 'فنجان',
        recipe: [
            { materialId: 'm1', amount: 0.018 },
            { materialId: 'm2', amount: 0.2 },  // 200ml milk
            { materialId: 'm5', amount: 1 },
        ]
    },
    {
        id: 'p4',
        name: 'موکا',
        sellingPrice: 85000,
        dailySalesEstimate: 10,
        unit: 'فنجان',
        recipe: [
            { materialId: 'm1', amount: 0.018 },
            { materialId: 'm2', amount: 0.2 },
            { materialId: 'm4', amount: 0.02 }, // 20g chocolate
            { materialId: 'm5', amount: 1 },
        ]
    },
    {
        id: 'p5',
        name: 'فروش قهوه (1 کیلو)',
        sellingPrice: 1100000,
        dailySalesEstimate: 1,
        unit: 'بسته',
        recipe: [
            { materialId: 'm1', amount: 1 },    // 1kg coffee
            { materialId: 'm7', amount: 1 },    // 1 bag
        ]
    }
];

/**
 * Manages the different views of the application.
 * @param {string} view - The view to be displayed.
 */
function showView(view) {
    currentView = view;
    updateNavItems();
    updateViewHeader();

    switch (view) {
        case 'dashboard':
            renderDashboard();
            break;
        case 'sales':
            renderSalesView();
            break;
        case 'products':
            renderProductsView();
            break;
        case 'materials':
            renderMaterialsView();
            break;
        case 'costs':
            renderFixedCostsView();
            break;
    }
}

/**
 * Updates the navigation items to reflect the current view.
 */
function updateNavItems() {
    const navButtons = document.querySelectorAll('nav button');
    navButtons.forEach(button => {
        button.classList.remove('bg-coffee-600', 'text-white', 'shadow-lg', 'shadow-coffee-200');
        button.classList.add('text-gray-500', 'hover:bg-white', 'hover:text-coffee-700');
    });

    const activeButton = document.querySelector(`nav button:nth-child(${getViewIndex(currentView)})`);
    if (activeButton) {
        activeButton.classList.remove('text-gray-500', 'hover:bg-white', 'hover:text-coffee-700');
        activeButton.classList.add('bg-coffee-600', 'text-white', 'shadow-lg', 'shadow-coffee-200');
    }
}

/**
 * Returns the index of the view.
 * @param {string} view - The view to get the index of.
 * @returns {number} The index of the view.
 */
function getViewIndex(view) {
    const viewMap = {
        'dashboard': 1,
        'sales': 2,
        'products': 3,
        'materials': 4,
        'costs': 5
    };
    return viewMap[view] || 1;
}

/**
 * Updates the header of the view.
 */
function updateViewHeader() {
    const titleElement = document.getElementById('viewTitle');
    const descriptionElement = document.getElementById('viewDescription');

    const viewInfo = {
        'dashboard': { title: 'داشبورد مدیریتی', description: 'نمای کلی وضعیت مالی کافه شما' },
        'sales': { title: 'مدیریت فروش', description: 'تعداد فروش تقریبی محصولات را وارد کنید' },
        'products': { title: 'مدیریت محصولات', description: 'رسپی‌ها و قیمت فروش را تنظیم کنید' },
        'materials': { title: 'مواد اولیه', description: 'قیمت خرید مواد اولیه را به‌روز نگه دارید' },
        'costs': { title: 'هزینه‌های جاری', description: 'هزینه‌های سربار ماهانه را مدیریت کنید' }
    };

    if (titleElement && descriptionElement) {
        titleElement.textContent = viewInfo[currentView].title;
        descriptionElement.textContent = viewInfo[currentView].description;
    }
}

/**
 * Toggles the mobile menu.
 */
function toggleMobileMenu() {
    mobileMenuOpen = !mobileMenuOpen;
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenuOpen) {
        mobileMenu.classList.remove('hidden');
    } else {
        mobileMenu.classList.add('hidden');
    }
}

/**
 * Renders the dashboard view.
 */
function renderDashboard() {
    const content = document.getElementById('content');

    // Calculations
    const totalFixedCostMonthly = fixedCosts.reduce((acc, curr) => acc + curr.amount, 0);

    let totalRevenueDaily = 0;
    let totalVariableCostDaily = 0;

    products.forEach(p => {
        const dailyRevenue = p.sellingPrice * p.dailySalesEstimate;
        const unitCost = p.recipe.reduce((total, ing) => {
            const mat = materials.find(m => m.id === ing.materialId);
            return total + (mat ? mat.costPerUnit * ing.amount : 0);
        }, 0);
        const dailyCost = unitCost * p.dailySalesEstimate;

        totalRevenueDaily += dailyRevenue;
        totalVariableCostDaily += dailyCost;
    });

    const totalRevenueMonthly = totalRevenueDaily * 30;
    const totalVariableCostMonthly = totalVariableCostDaily * 30;
    const totalCostMonthly = totalFixedCostMonthly + totalVariableCostMonthly;
    const netProfitMonthly = totalRevenueMonthly - totalCostMonthly;
    const isProfitable = netProfitMonthly > 0;

    // Break Even Analysis
    const totalDailyMargin = products.reduce((acc, p) => {
        const cost = p.recipe.reduce((t, i) => {
            const m = materials.find(mat => mat.id === i.materialId);
            return t + (m ? m.costPerUnit * i.amount : 0);
        }, 0);
        return acc + (p.sellingPrice - cost) * (p.dailySalesEstimate || 0);
    }, 0);

    const totalDailySalesCount = products.reduce((acc, p) => acc + (p.dailySalesEstimate || 0), 0);
    const avgMarginPerUnit = totalDailySalesCount > 0 ? totalDailyMargin / totalDailySalesCount : 0;

    const breakEvenUnitsMonthly = avgMarginPerUnit > 0 ? totalFixedCostMonthly / avgMarginPerUnit : 0;
    const breakEvenUnitsDaily = Math.round(breakEvenUnitsMonthly / 30);

    const chartData = [
        { name: 'درآمد', amount: totalRevenueMonthly, fill: '#10b981' },
        { name: 'هزینه متغیر', amount: totalVariableCostMonthly, fill: '#f59e0b' },
        { name: 'هزینه ثابت', amount: totalFixedCostMonthly, fill: '#ef4444' },
    ];

    content.innerHTML = `
                <div class="space-y-6">
                    <!-- Top Stats Cards -->
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div class="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 card-hover">
                            <div class="text-gray-500 text-sm mb-1">درآمد ماهانه</div>
                            <div class="text-2xl font-bold text-gray-800">${Math.round(totalRevenueMonthly / 1000000).toLocaleString()} <span class="text-sm font-normal text-gray-400">میلیون تومان</span></div>
                        </div>
                        <div class="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 card-hover">
                            <div class="text-gray-500 text-sm mb-1">هزینه کل ماهانه</div>
                            <div class="text-2xl font-bold text-gray-800">${Math.round(totalCostMonthly / 1000000).toLocaleString()} <span class="text-sm font-normal text-gray-400">میلیون تومان</span></div>
                        </div>
                        <div class="p-5 rounded-2xl shadow-sm border ${isProfitable ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'} card-hover">
                            <div class="${isProfitable ? 'text-green-600' : 'text-red-600'} text-sm mb-1">سود/زیان خالص</div>
                            <div class="text-2xl font-bold ${isProfitable ? 'text-green-700' : 'text-red-700'}">
                                ${Math.round(netProfitMonthly / 1000000).toLocaleString()} <span class="text-sm font-normal opacity-70">میلیون</span>
                            </div>
                        </div>
                        <div class="bg-gradient-to-br from-coffee-600 to-coffee-800 p-5 rounded-2xl shadow-lg text-white card-hover">
                            <div class="text-coffee-100 text-sm mb-1">نقطه سر به سر (روزانه)</div>
                            <div class="text-3xl font-bold">${breakEvenUnitsDaily} <span class="text-base font-normal">فروش</span></div>
                            <div class="text-xs mt-2 opacity-80 flex items-center gap-1">
                                ${totalDailySalesCount >= breakEvenUnitsDaily ? '<i class="fas fa-check-circle"></i>' : '<i class="fas fa-exclamation-triangle"></i>'}
                                فروش فعلی: ${Math.round(totalDailySalesCount)} واحد/فنجان
                            </div>
                        </div>
                    </div>

                    <!-- Charts Row -->
                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div class="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-80">
                            <h3 class="font-bold text-gray-700 mb-4">نمودار مالی ماهانه</h3>
                            <canvas id="financialChart"></canvas>
                        </div>

                        <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden">
                            <div class="absolute top-0 right-0 w-32 h-32 bg-purple-100 rounded-full blur-3xl opacity-50 -mr-10 -mt-10 pointer-events-none"></div>

                            <h3 class="font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <i class="fas fa-brain text-purple-600"></i>
                                تحلیل هوشمند کسب‌وکار
                            </h3>

                            <p class="text-sm text-gray-500 mb-4">
                                برای دریافت تحلیل دقیق وضعیت مالی کافه و پیشنهادهای بهبود، از هوش مصنوعی کمک بگیرید.
                            </p>

                            <button onclick="analyzeBusiness()" class="w-full py-3 bg-purple-600 text-white rounded-xl shadow-md hover:bg-purple-700 transition-all font-medium flex justify-center items-center gap-2 btn-hover">
                                دریافت تحلیل هوشمند
                            </button>

                            <div id="aiAnalysis" class="mt-4 p-3 bg-purple-50 rounded-xl text-xs text-gray-800 leading-6 max-h-40 overflow-y-auto custom-scrollbar border border-purple-100 whitespace-pre-line hidden">
                                <!-- AI Analysis will be displayed here -->
                            </div>
                        </div>
                    </div>
                </div>
            `;

    // Initialize Chart
    setTimeout(() => {
        const ctx = document.getElementById('financialChart').getContext('2d');
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: chartData.map(item => item.name),
                datasets: [{
                    data: chartData.map(item => item.amount),
                    backgroundColor: chartData.map(item => item.fill),
                    borderRadius: 8,
                    barThickness: 60
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: function (context) {
                                return context.raw.toLocaleString() + ' تومان';
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function (value) {
                                return value.toLocaleString();
                            }
                        }
                    }
                }
            }
        });
    }, 100);
}

/**
 * Analyzes the business data and displays the analysis.
 */
function analyzeBusiness() {
    const analysisDiv = document.getElementById('aiAnalysis');
    analysisDiv.classList.remove('hidden');
    analysisDiv.innerHTML = '<div class="flex justify-center items-center h-full"><i class="fas fa-spinner fa-spin"></i> در حال تحلیل...</div>';

    // Simulate AI analysis
    setTimeout(() => {
        analysisDiv.innerHTML = `
                    بر اساس داده‌های مالی کافه شما:

                    1. نقطه سر به سر روزانه شما حدود ${Math.round(fixedCosts.reduce((acc, curr) => acc + curr.amount, 0) / products.reduce((acc, p) => {
            const cost = p.recipe.reduce((t, i) => {
                const m = materials.find(mat => mat.id === i.materialId);
                return t + (m ? m.costPerUnit * i.amount : 0);
            }, 0);
            return acc + (p.sellingPrice - cost) * (p.dailySalesEstimate || 0);
        }, 0) / 30)} فنجان است.

                    2. برای افزایش سود، پیشنهاد می‌شود:
                    - افزایش قیمت فروش لاته و موکا به دلیل حاشیه سود پایین‌تر
                    - ارائه پیشنهاد ویژه برای فروش قهوه بسته‌بندی شده
                    - بررسی امکان کاهش هزینه‌های ثابت مانند اجاره

                    3. با توجه به فروش فعلی، کافه شما در وضعیت ${products.reduce((acc, p) => {
            const dailyRevenue = p.sellingPrice * p.dailySalesEstimate;
            const unitCost = p.recipe.reduce((total, ing) => {
                const mat = materials.find(m => m.id === ing.materialId);
                return total + (mat ? mat.costPerUnit * ing.amount : 0);
            }, 0);
            const dailyCost = unitCost * p.dailySalesEstimate;
            return acc + (dailyRevenue - dailyCost);
        }, 0) * 30 > fixedCosts.reduce((acc, curr) => acc + curr.amount, 0) ? 'سودآوری' : 'زیان‌دهی'} قرار دارد.
                `;
    }, 2000);
}

/**
 * Renders the sales view.
 */
function renderSalesView() {
    const content = document.getElementById('content');

    content.innerHTML = `
                <div class="bg-white p-6 rounded-2xl shadow-sm border border-coffee-100">
                    <h2 class="text-xl font-bold text-coffee-800 mb-4 flex items-center gap-2">
                        <span class="bg-coffee-100 p-2 rounded-lg"><i class="fas fa-chart-bar"></i></span> فروش روزانه
                    </h2>
                    <p class="text-sm text-gray-500 mb-6">تعداد فروش تقریبی هر محصول در یک روز معمولی را وارد کنید.</p>

                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        ${products.map(p => `
                            <div class="p-4 border border-gray-100 rounded-xl bg-gray-50 flex flex-col gap-2">
                                <label class="font-bold text-gray-700 text-sm truncate" title="${p.name}">${p.name}</label>
                                <div class="flex items-center gap-2">
                                    <input
                                        type="range"
                                        min="0"
                                        max="100"
                                        step="0.1"
                                        value="${p.dailySalesEstimate}"
                                        onchange="updateSalesEstimate('${p.id}', this.value)"
                                        class="flex-1 h-2 bg-coffee-200 rounded-lg appearance-none cursor-pointer accent-coffee-600"
                                    />
                                    <div class="flex items-center gap-1 w-24">
                                        <input
                                            type="number"
                                            value="${p.dailySalesEstimate}"
                                            step="0.1"
                                            onchange="updateSalesEstimate('${p.id}', this.value)"
                                            class="w-14 p-1 text-center font-bold text-coffee-800 bg-white border rounded text-sm"
                                        />
                                        <span class="text-xs text-gray-500">${p.unit || 'عدد'}</span>
                                    </div>
                                </div>
                                <div class="text-xs text-gray-500 text-right flex justify-between">
                                    <span>تعداد فروش (${p.unit || 'عدد'})</span>
                                    <span>درآمد: ${Math.round(p.dailySalesEstimate * p.sellingPrice).toLocaleString()}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
}

/**
 * Updates the sales estimate for a product.
 * @param {string} productId - The ID of the product to update.
 * @param {number} value - The new sales estimate.
 */
function updateSalesEstimate(productId, value) {
    const product = products.find(p => p.id === productId);
    if (product) {
        product.dailySalesEstimate = parseFloat(value);

        // Update both inputs
        const rangeInput = document.querySelector(`input[type="range"][onchange*="${productId}"]`);
        const numberInput = document.querySelector(`input[type="number"][onchange*="${productId}"]`);

        if (rangeInput) rangeInput.value = value;
        if (numberInput) numberInput.value = value;

        // Update revenue display
        const revenueSpan = numberInput.parentElement.nextElementSibling.querySelector('span:last-child');
        if (revenueSpan) {
            revenueSpan.textContent = `درآمد: ${Math.round(product.dailySalesEstimate * product.sellingPrice).toLocaleString()}`;
        }
    }
}

/**
 * Renders the products view.
 */
function renderProductsView() {
    const content = document.getElementById('content');

    content.innerHTML = `
                <div class="bg-white p-6 rounded-2xl shadow-sm border border-coffee-100">
                    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                        <h2 class="text-xl font-bold text-coffee-800 flex items-center gap-2">
                            <span class="bg-coffee-100 p-2 rounded-lg"><i class="fas fa-coffee"></i></span> منو و فروش
                        </h2>
                        <div class="flex gap-2">
                            <button onclick="addRetailProduct()" class="flex items-center gap-2 text-sm bg-orange-100 text-orange-800 border border-orange-200 px-3 py-2 rounded-lg hover:bg-orange-200 transition-colors btn-hover">
                                <i class="fas fa-shopping-bag"></i> افزودن فروش کیلویی
                            </button>
                            <button onclick="addNewProduct()" class="flex items-center gap-2 text-sm bg-coffee-600 text-white px-3 py-2 rounded-lg hover:bg-coffee-700 transition-colors btn-hover">
                                <i class="fas fa-plus"></i> محصول منو
                            </button>
                        </div>
                    </div>

                    <div class="space-y-4">
                        ${products.map(product => {
        const cost = product.recipe.reduce((total, ing) => {
            const mat = materials.find(m => m.id === ing.materialId);
            return total + (mat ? mat.costPerUnit * ing.amount : 0);
        }, 0);
        const profit = product.sellingPrice - cost;
        const margin = product.sellingPrice > 0 ? ((profit / product.sellingPrice) * 100).toFixed(1) : '0';

        return `
                                <div class="border rounded-xl border-gray-100 hover:border-coffee-200 transition-all">
                                    <div class="flex items-center justify-between p-4 cursor-pointer" onclick="toggleProductDetails('${product.id}')">
                                        <div class="flex items-center gap-3 flex-1">
                                            <input
                                                value="${product.name}"
                                                onchange="updateProduct('${product.id}', 'name', this.value)"
                                                onclick="event.stopPropagation()"
                                                class="font-bold text-gray-800 bg-transparent focus:border-b border-coffee-400 outline-none w-full sm:w-auto min-w-[150px]"
                                                placeholder="نام محصول"
                                            />
                                            <span class="text-xs px-2 py-1 bg-gray-100 rounded-md text-gray-500">
                                                ${product.unit || 'فنجان'}
                                            </span>
                                        </div>
                                        <div class="flex items-center gap-4">
                                            <div class="text-right hidden sm:block">
                                                <div class="text-xs text-gray-500">قیمت فروش</div>
                                                <div class="font-bold text-coffee-700">${product.sellingPrice.toLocaleString()}</div>
                                            </div>
                                            <i id="chevron-${product.id}" class="fas fa-chevron-down text-gray-400"></i>
                                        </div>
                                    </div>

                                    <div id="product-details-${product.id}" class="hidden p-4 border-t border-gray-100 bg-gray-50/50 rounded-b-xl">
                                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <!-- Recipe Section -->
                                            <div>
                                                <h4 class="font-bold text-sm text-gray-700 mb-3">مواد تشکیل دهنده (رسپی / بسته بندی)</h4>
                                                <div class="space-y-2 mb-3">
                                                    ${product.recipe.map((ing, idx) => `
                                                        <div class="flex items-center gap-2">
                                                            <select
                                                                class="flex-1 text-sm p-2 rounded border border-gray-200 outline-none focus:border-coffee-400"
                                                                onchange="updateIngredient('${product.id}', ${idx}, 'materialId', this.value)"
                                                            >
                                                                ${materials.map(m => `
                                                                    <option value="${m.id}" ${m.id === ing.materialId ? 'selected' : ''}>${m.name} (${m.unit})</option>
                                                                `).join('')}
                                                            </select>
                                                            <input
                                                                type="number"
                                                                class="w-20 text-sm p-2 rounded border border-gray-200 outline-none focus:border-coffee-400"
                                                                placeholder="مقدار"
                                                                step="0.001"
                                                                value="${ing.amount}"
                                                                onchange="updateIngredient('${product.id}', ${idx}, 'amount', this.value)"
                                                            />
                                                            <button onclick="removeIngredient('${product.id}', ${idx})" class="text-red-400 hover:text-red-600">
                                                                <i class="fas fa-trash"></i>
                                                            </button>
                                                        </div>
                                                    `).join('')}
                                                    <button onclick="addIngredient('${product.id}')" class="text-xs text-coffee-600 font-medium flex items-center gap-1 hover:underline">
                                                        <i class="fas fa-plus"></i> افزودن ماده
                                                    </button>
                                                </div>
                                                <div class="bg-white p-2 rounded border border-gray-200 text-xs text-gray-600 flex justify-between">
                                                    <span>هزینه مواد:</span>
                                                    <span class="font-bold text-gray-800">${Math.round(cost).toLocaleString()} تومان</span>
                                                </div>
                                            </div>

                                            <!-- Pricing Section -->
                                            <div class="flex flex-col gap-4">
                                                <div>
                                                    <label class="block text-xs font-bold text-gray-600 mb-1">قیمت فروش (تومان)</label>
                                                    <input
                                                        type="number"
                                                        class="w-full p-2 rounded border border-gray-300 focus:border-coffee-500 outline-none font-bold text-lg"
                                                        value="${product.sellingPrice}"
                                                        onchange="updateProduct('${product.id}', 'sellingPrice', this.value)"
                                                    />
                                                </div>

                                                <div class="flex justify-between items-center text-sm p-3 bg-green-50 rounded-lg text-green-800 border border-green-100">
                                                    <span>حاشیه سود (${margin}%):</span>
                                                    <span class="font-bold text-lg">${Math.round(profit).toLocaleString()}</span>
                                                </div>

                                                <div class="mt-auto">
                                                    <button
                                                        onclick="getPriceSuggestion('${product.id}')"
                                                        class="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white p-2 rounded-lg text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity btn-hover"
                                                    >
                                                        <i class="fas fa-sparkles"></i>
                                                        پیشنهاد قیمت با هوش مصنوعی
                                                    </button>

                                                    <div id="price-suggestion-${product.id}" class="mt-3 bg-indigo-50 border border-indigo-100 p-3 rounded-lg text-xs leading-relaxed text-indigo-900 whitespace-pre-line hidden">
                                                        <!-- Price suggestion will be displayed here -->
                                                    </div>
                                                </div>

                                                <button onclick="deleteProduct('${product.id}')" class="text-red-500 text-xs self-end mt-2 hover:underline">
                                                    حذف محصول
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            `;
    }).join('')}
                    </div>
                </div>
            `;
}

/**
 * Toggles the product details view.
 * @param {string} productId - The ID of the product to toggle.
 */
function toggleProductDetails(productId) {
    const details = document.getElementById(`product-details-${productId}`);
    const chevron = document.getElementById(`chevron-${productId}`);

    if (details.classList.contains('hidden')) {
        details.classList.remove('hidden');
        chevron.classList.remove('fa-chevron-down');
        chevron.classList.add('fa-chevron-up');
    } else {
        details.classList.add('hidden');
        chevron.classList.remove('fa-chevron-up');
        chevron.classList.add('fa-chevron-down');
    }
}

/**
 * Updates a product's information.
 * @param {string} productId - The ID of the product to update.
 * @param {string} field - The field to update.
 * @param {any} value - The new value.
 */
function updateProduct(productId, field, value) {
    const product = products.find(p => p.id === productId);
    if (product) {
        if (field === 'sellingPrice') {
            product[field] = parseFloat(value);
        } else {
            product[field] = value;
        }

        // If we're on the dashboard, refresh it
        if (currentView === 'dashboard') {
            renderDashboard();
        }
    }
}

/**
 * Adds a new ingredient to a product.
 * @param {string} productId - The ID of the product to add the ingredient to.
 */
function addIngredient(productId) {
    const product = products.find(p => p.id === productId);
    if (product && materials.length > 0) {
        product.recipe.push({ materialId: materials[0].id, amount: 0 });
        renderProductsView();
    }
}

/**
 * Removes an ingredient from a product.
 * @param {string} productId - The ID of the product to remove the ingredient from.
 * @param {number} ingredientIndex - The index of the ingredient to remove.
 */
function removeIngredient(productId, ingredientIndex) {
    const product = products.find(p => p.id === productId);
    if (product) {
        product.recipe.splice(ingredientIndex, 1);
        renderProductsView();
    }
}

/**
 * Updates an ingredient's information.
 * @param {string} productId - The ID of the product to update.
 * @param {number} ingredientIndex - The index of the ingredient to update.
 * @param {string} field - The field to update.
 * @param {any} value - The new value.
 */
function updateIngredient(productId, ingredientIndex, field, value) {
    const product = products.find(p => p.id === productId);
    if (product && product.recipe[ingredientIndex]) {
        if (field === 'amount') {
            product.recipe[ingredientIndex][field] = parseFloat(value);
        } else {
            product.recipe[ingredientIndex][field] = value;
        }

        // If we're on the dashboard, refresh it
        if (currentView === 'dashboard') {
            renderDashboard();
        }
    }
}

/**
 * Adds a new product.
 */
function addNewProduct() {
    const id = Date.now().toString();
    products.push({
        id,
        name: 'محصول جدید',
        sellingPrice: 0,
        dailySalesEstimate: 0,
        unit: 'فنجان',
        recipe: []
    });
    renderProductsView();

    // Open the new product details
    setTimeout(() => {
        toggleProductDetails(id);
    }, 100);
}

/**
 * Adds a new retail product.
 */
function addRetailProduct() {
    const id = Date.now().toString();
    const defaultMat = materials.find(m => m.name.includes('قهوه') || m.name.includes('coffee')) || materials[0];

    products.push({
        id,
        name: defaultMat ? `فروش ${defaultMat.name}` : 'فروش کیلویی',
        sellingPrice: 0,
        dailySalesEstimate: 1,
        unit: 'کیلو',
        recipe: defaultMat ? [{ materialId: defaultMat.id, amount: 1 }] : []
    });
    renderProductsView();

    // Open the new product details
    setTimeout(() => {
        toggleProductDetails(id);
    }, 100);
}

/**
 * Deletes a product.
 * @param {string} productId - The ID of the product to delete.
 */
function deleteProduct(productId) {
    products = products.filter(p => p.id !== productId);
    renderProductsView();
}

/**
 * Gets a price suggestion for a product.
 * @param {string} productId - The ID of the product to get the price suggestion for.
 */
function getPriceSuggestion(productId) {
    const suggestionDiv = document.getElementById(`price-suggestion-${productId}`);
    suggestionDiv.classList.remove('hidden');
    suggestionDiv.innerHTML = '<div class="flex justify-center items-center h-full"><i class="fas fa-spinner fa-spin"></i> در حال تحلیل...</div>';

    const product = products.find(p => p.id === productId);
    if (!product) return;

    const cost = product.recipe.reduce((total, ing) => {
        const mat = materials.find(m => m.id === ing.materialId);
        return total + (mat ? mat.costPerUnit * ing.amount : 0);
    }, 0);

    // Simulate AI price suggestion
    setTimeout(() => {
        const minPrice = Math.round(cost * 2.5);
        const recommendedPrice = Math.round(cost * 3.5);
        const premiumPrice = Math.round(cost * 5);

        suggestionDiv.innerHTML = `
                    پیشنهاد قیمت برای "${product.name}" (هزینه تولید: ${cost.toLocaleString()} تومان):

                    • حداقل قیمت: ${minPrice.toLocaleString()} تومان
                    • قیمت پیشنهادی: ${recommendedPrice.toLocaleString()} تومان
                    • قیمت ویژه: ${premiumPrice.toLocaleString()} تومان

                    این قیمت‌ها بر اساس حاشیه سود مناسب برای کافه‌ها و قیمت محصولات مشابه در منو شما محاسبه شده است.
                `;
    }, 1500);
}

/**
 * Renders the materials view.
 */
function renderMaterialsView() {
    const content = document.getElementById('content');

    content.innerHTML = `
                <div class="bg-white p-6 rounded-2xl shadow-sm border border-coffee-100">
                    <h2 class="text-xl font-bold text-coffee-800 mb-4 flex items-center gap-2">
                        <span class="bg-coffee-100 p-2 rounded-lg"><i class="fas fa-coffee"></i></span> مواد اولیه و خرید
                    </h2>
                    <p class="text-sm text-gray-500 mb-6">قیمت خرید مواد اولیه را وارد کنید (مثلا قیمت یک کیلو قهوه).</p>

                    <div class="overflow-x-auto">
                        <table class="w-full text-right">
                            <thead>
                                <tr class="border-b border-coffee-200 text-coffee-600 text-sm">
                                    <th class="pb-3 px-2">نام کالا</th>
                                    <th class="pb-3 px-2">واحد (کیلو/لیتر)</th>
                                    <th class="pb-3 px-2">قیمت خرید (تومان)</th>
                                    <th class="pb-3 px-2">عملیات</th>
                                </tr>
                            </thead>
                            <tbody class="text-sm text-gray-700">
                                ${materials.map(mat => `
                                    <tr class="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                        <td class="py-3 px-2">
                                            <input
                                                type="text"
                                                value="${mat.name}"
                                                onchange="updateMaterial('${mat.id}', 'name', this.value)"
                                                class="bg-transparent w-full focus:outline-none focus:text-coffee-600 font-medium"
                                            />
                                        </td>
                                        <td class="py-3 px-2">
                                            <input
                                                type="text"
                                                value="${mat.unit}"
                                                onchange="updateMaterial('${mat.id}', 'unit', this.value)"
                                                class="bg-transparent w-20 focus:outline-none"
                                            />
                                        </td>
                                        <td class="py-3 px-2">
                                            <input
                                                type="number"
                                                value="${mat.costPerUnit}"
                                                onchange="updateMaterial('${mat.id}', 'costPerUnit', this.value)"
                                                class="bg-transparent w-full focus:outline-none"
                                            />
                                        </td>
                                        <td class="py-3 px-2">
                                            <button onclick="deleteMaterial('${mat.id}')" class="text-red-400 hover:text-red-600 p-1">
                                                <i class="fas fa-trash"></i>
                                            </button>
                                        </td>
                                    </tr>
                                `).join('')}
                                <tr class="bg-coffee-50">
                                    <td class="py-3 px-2 rounded-r-lg">
                                        <input
                                            id="newMaterialName"
                                            placeholder="نام ماده جدید..."
                                            class="bg-transparent w-full outline-none"
                                        />
                                    </td>
                                    <td class="py-3 px-2">
                                        <input
                                            id="newMaterialUnit"
                                            placeholder="واحد"
                                            class="bg-transparent w-20 outline-none"
                                        />
                                    </td>
                                    <td class="py-3 px-2">
                                        <input
                                            type="number"
                                            id="newMaterialCost"
                                            placeholder="قیمت"
                                            class="bg-transparent w-full outline-none"
                                        />
                                    </td>
                                    <td class="py-3 px-2 rounded-l-lg">
                                        <button onclick="addMaterial()" class="bg-coffee-600 text-white p-2 rounded-full hover:bg-coffee-700 transition-colors btn-hover">
                                            <i class="fas fa-plus"></i>
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            `;
}

/**
 * Updates a material's information.
 * @param {string} materialId - The ID of the material to update.
 * @param {string} field - The field to update.
 * @param {any} value - The new value.
 */
function updateMaterial(materialId, field, value) {
    const material = materials.find(m => m.id === materialId);
    if (material) {
        if (field === 'costPerUnit') {
            material[field] = parseFloat(value);
        } else {
            material[field] = value;
        }

        // If we're on the dashboard, refresh it
        if (currentView === 'dashboard') {
            renderDashboard();
        }
    }
}

/**
 * Deletes a material.
 * @param {string} materialId - The ID of the material to delete.
 */
function deleteMaterial(materialId) {
    materials = materials.filter(m => m.id !== materialId);
    renderMaterialsView();
}

/**
 * Adds a new material.
 */
function addMaterial() {
    const name = document.getElementById('newMaterialName').value;
    const unit = document.getElementById('newMaterialUnit').value;
    const cost = document.getElementById('newMaterialCost').value;

    if (!name || !unit || !cost) return;

    const id = Date.now().toString();
    materials.push({ id, name, unit, costPerUnit: parseFloat(cost) });

    // Clear inputs
    document.getElementById('newMaterialName').value = '';
    document.getElementById('newMaterialUnit').value = '';
    document.getElementById('newMaterialCost').value = '';

    renderMaterialsView();
}

/**
 * Renders the fixed costs view.
 */
function renderFixedCostsView() {
    const content = document.getElementById('content');
    const totalFixed = fixedCosts.reduce((sum, c) => sum + c.amount, 0);

    content.innerHTML = `
                <div class="bg-white p-6 rounded-2xl shadow-sm border border-coffee-100">
                    <h2 class="text-xl font-bold text-coffee-800 mb-4 flex items-center gap-2">
                        <span class="bg-coffee-100 p-2 rounded-lg"><i class="fas fa-lightbulb"></i></span> هزینه‌های ثابت ماهانه
                    </h2>
                    <p class="text-sm text-gray-500 mb-6">هزینه‌هایی که به فروش ربطی ندارند مثل اجاره، حقوق ثابت و قبوض.</p>

                    <div class="space-y-3">
                        ${fixedCosts.map(cost => `
                            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                                <span class="font-medium text-gray-700">${cost.name}</span>
                                <div class="flex items-center gap-4">
                                    <span class="text-coffee-700 font-bold">${cost.amount.toLocaleString()} تومان</span>
                                    <button onclick="deleteFixedCost('${cost.id}')" class="text-gray-400 hover:text-red-500">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </div>
                            </div>
                        `).join('')}

                        <div class="flex items-center gap-2 mt-4 p-2 border-t border-dashed border-gray-300 pt-4">
                            <input
                                id="newCostName"
                                class="flex-1 p-2 border rounded-lg text-sm bg-gray-50 focus:border-coffee-400 outline-none"
                                placeholder="عنوان هزینه (مثلا تعمیرات)"
                            />
                            <input
                                type="number"
                                id="newCostAmount"
                                class="w-32 p-2 border rounded-lg text-sm bg-gray-50 focus:border-coffee-400 outline-none"
                                placeholder="مبلغ"
                            />
                            <button onclick="addFixedCost()" class="bg-coffee-600 text-white px-4 py-2 rounded-lg hover:bg-coffee-700 btn-hover">
                                افزودن
                            </button>
                        </div>
                    </div>

                    <div class="mt-6 p-4 bg-coffee-50 rounded-xl flex justify-between items-center">
                        <span class="text-coffee-800 font-medium">مجموع هزینه‌های ثابت:</span>
                        <span class="text-xl font-bold text-coffee-900">${totalFixed.toLocaleString()} تومان</span>
                    </div>
                </div>
            `;
}

/**
 * Deletes a fixed cost.
 * @param {string} costId - The ID of the cost to delete.
 */
function deleteFixedCost(costId) {
    fixedCosts = fixedCosts.filter(c => c.id !== costId);
    renderFixedCostsView();
}

/**
 * Adds a new fixed cost.
 */
function addFixedCost() {
    const name = document.getElementById('newCostName').value;
    const amount = document.getElementById('newCostAmount').value;

    if (!name || !amount) return;

    const id = Date.now().toString();
    fixedCosts.push({ id, name, amount: parseFloat(amount) });

    // Clear inputs
    document.getElementById('newCostName').value = '';
    document.getElementById('newCostAmount').value = '';

    renderFixedCostsView();
}

// Initialize the app
document.addEventListener('DOMContentLoaded', function () {
    showView('dashboard');
});