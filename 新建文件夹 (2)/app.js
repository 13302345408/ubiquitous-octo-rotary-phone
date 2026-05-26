// ========== 菜品数据 ==========
const menuData = [
    {
        id: 'hot',
        name: '热门推荐',
        icon: '🔥',
        items: [
            { id: 101, name: '香辣鸡腿堡', price: 18, emoji: '🍔', desc: '酥脆鸡腿搭配新鲜生菜与秘制酱料', sales: 956, tags: ['人气'] },
            { id: 102, name: '招牌牛肉面', price: 22, emoji: '🍜', desc: '慢炖8小时的浓郁牛骨汤底，手工拉面', sales: 823, tags: ['招牌'] },
            { id: 103, name: '芝士焗饭', price: 25, emoji: '🍚', desc: '浓郁芝士覆盖，搭配时蔬与烤鸡', sales: 712, tags: ['新品'] },
        ]
    },
    {
        id: 'rice',
        name: '米饭套餐',
        icon: '🍚',
        items: [
            { id: 201, name: '红烧肉盖饭', price: 20, emoji: '🥩', desc: '肥而不腻的经典红烧肉，配时令蔬菜', sales: 634, tags: [] },
            { id: 202, name: '宫保鸡丁饭', price: 18, emoji: '🍗', desc: '花生鸡丁，麻辣鲜香，下饭神器', sales: 589, tags: ['人气'] },
            { id: 203, name: '鱼香肉丝饭', price: 17, emoji: '🐟', desc: '酸甜微辣，经典川味，米饭杀手', sales: 521, tags: [] },
            { id: 204, name: '番茄牛腩饭', price: 24, emoji: '🍅', desc: '番茄炖牛腩，酸甜浓郁，营养丰富', sales: 478, tags: ['新品'] },
            { id: 205, name: '黄焖鸡米饭', price: 19, emoji: '🍲', desc: '砂锅慢炖，鸡肉鲜嫩入味', sales: 698, tags: ['人气'] },
        ]
    },
    {
        id: 'noodle',
        name: '面食粉类',
        icon: '🍝',
        items: [
            { id: 301, name: '重庆小面', price: 15, emoji: '🌶️', desc: '麻辣鲜香，地道重庆味', sales: 456, tags: [] },
            { id: 302, name: '酸辣粉', price: 14, emoji: '🍜', desc: '红薯粉条，酸辣开胃', sales: 534, tags: ['人气'] },
            { id: 303, name: '炸酱面', price: 16, emoji: '🍝', desc: '老北京风味，肉酱浓郁', sales: 389, tags: [] },
            { id: 304, name: '担担面', price: 17, emoji: '🥜', desc: '芝麻酱香，微辣回甘', sales: 312, tags: [] },
        ]
    },
    {
        id: 'snack',
        name: '小食小吃',
        icon: '🍟',
        items: [
            { id: 401, name: '香酥鸡米花', price: 12, emoji: '🍗', desc: '外酥里嫩，一口一个', sales: 867, tags: ['人气'] },
            { id: 402, name: '薯条（大份）', price: 10, emoji: '🍟', desc: '金黄酥脆，配番茄酱', sales: 745, tags: [] },
            { id: 403, name: '烤鸡翅', price: 15, emoji: '🍖', desc: '蜜汁烤制，鲜嫩多汁', sales: 623, tags: [] },
            { id: 404, name: '春卷', price: 8, emoji: '🥟', desc: '传统炸春卷，脆皮鲜馅', sales: 432, tags: [] },
        ]
    },
    {
        id: 'drink',
        name: '饮品甜点',
        icon: '🥤',
        items: [
            { id: 501, name: '珍珠奶茶', price: 13, emoji: '🧋', desc: 'Q弹珍珠，香浓奶茶', sales: 923, tags: ['人气'] },
            { id: 502, name: '冰美式咖啡', price: 15, emoji: '☕', desc: '精选咖啡豆，清爽提神', sales: 567, tags: [] },
            { id: 503, name: '芒果冰沙', price: 16, emoji: '🥭', desc: '新鲜芒果打制，冰爽解暑', sales: 445, tags: ['新品'] },
            { id: 504, name: '草莓奶昔', price: 14, emoji: '🍓', desc: '新鲜草莓搭配香浓牛奶', sales: 378, tags: [] },
            { id: 505, name: '柠檬蜂蜜水', price: 8, emoji: '🍋', desc: '清新柠檬，温润蜂蜜', sales: 654, tags: [] },
        ]
    },
    {
        id: 'set',
        name: '超值套餐',
        icon: '🎁',
        items: [
            { id: 601, name: '单人豪华套餐', price: 32, emoji: '🍱', desc: '汉堡+薯条+可乐，经典搭配', sales: 876, tags: ['人气'] },
            { id: 602, name: '双人情侣套餐', price: 58, emoji: '❤️', desc: '两份主餐+两份小食+两杯饮品', sales: 534, tags: ['新品'] },
            { id: 603, name: '家庭分享套餐', price: 88, emoji: '👨‍👩‍👧‍👦', desc: '四份主餐+大份小食拼盘+四杯饮品', sales: 423, tags: [] },
        ]
    }
];

// ========== 全局状态 ==========
let cart = {};  // { foodId: quantity }
let currentCategory = 'hot';
let searchKeyword = '';
let selectedAddress = null;
let addresses = [
    { id: 1, name: '家', detail: '幸福小区3栋2单元1801' },
    { id: 2, name: '公司', detail: '科技园A座12楼' },
    { id: 3, name: '学校', detail: 'XX大学学生宿舍6号楼' },
];

// ========== 初始化 ==========
document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    renderMenu();
    bindEvents();
    updateCartUI();
});

// ========== 渲染分类 ==========
function renderCategories() {
    // 顶部横向分类（移动端）
    const nav = document.getElementById('categoryNav');
    nav.innerHTML = menuData.map(cat =>
        `<button class="cat-item ${cat.id === currentCategory ? 'active' : ''}" data-cat="${cat.id}">
            ${cat.icon} ${cat.name}
        </button>`
    ).join('');

    // 侧边栏分类（桌面端）
    const sidebar = document.getElementById('sidebarCategories');
    sidebar.innerHTML = menuData.map(cat =>
        `<button class="side-cat ${cat.id === currentCategory ? 'active' : ''}" data-cat="${cat.id}">
            <span class="side-cat-icon">${cat.icon}</span>
            ${cat.name}
        </button>`
    ).join('');
}

// ========== 渲染菜单 ==========
function renderMenu() {
    const section = document.getElementById('menuSection');
    let html = '';

    menuData.forEach(cat => {
        const filteredItems = cat.items.filter(item =>
            item.name.includes(searchKeyword) || item.desc.includes(searchKeyword)
        );

        if (filteredItems.length === 0) return;

        html += `<h2 class="menu-category-title" id="cat-${cat.id}">${cat.icon} ${cat.name}</h2>`;
        html += '<div class="menu-grid">';

        filteredItems.forEach(item => {
            const qty = cart[item.id] || 0;
            const tagHtml = item.tags.map(tag => {
                const cls = tag === '人气' ? 'popular' : (tag === '新品' ? 'new' : '');
                return `<span class="food-tag ${cls}">${tag}</span>`;
            }).join('');

            html += `
                <div class="food-card" data-id="${item.id}">
                    <div class="food-card-img">${item.emoji}</div>
                    <div class="food-card-info">
                        <div class="food-card-name">${item.name}</div>
                        <div class="food-card-desc">${item.desc}</div>
                        ${tagHtml ? `<div class="food-card-tags">${tagHtml}</div>` : ''}
                        <div class="food-card-bottom">
                            <div>
                                <span class="food-price"><span class="yen">¥</span>${item.price}</span>
                                <span class="food-sales">月售${item.sales}</span>
                            </div>
                            <div class="add-btn">
                                ${qty > 0 ? `
                                    <button class="btn-minus" data-id="${item.id}">−</button>
                                    <span class="food-quantity">${qty}</span>
                                ` : ''}
                                <button class="${qty > 0 ? 'btn-plus' : 'btn-add-first'}" data-id="${item.id}">+</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });

        html += '</div>';
    });

    if (!html) {
        html = `
            <div class="no-results">
                <span class="no-results-icon">🔍</span>
                <p>没有找到相关菜品</p>
            </div>
        `;
    }

    section.innerHTML = html;
}

// ========== 绑定事件 ==========
function bindEvents() {
    // 分类切换 - 顶部导航
    document.getElementById('categoryNav').addEventListener('click', (e) => {
        const btn = e.target.closest('.cat-item');
        if (!btn) return;
        switchCategory(btn.dataset.cat);
    });

    // 分类切换 - 侧边栏
    document.getElementById('sidebarCategories').addEventListener('click', (e) => {
        const btn = e.target.closest('.side-cat');
        if (!btn) return;
        switchCategory(btn.dataset.cat);
    });

    // 菜品加减按钮
    document.getElementById('menuSection').addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-plus, .btn-minus, .btn-add-first');
        if (!btn) return;
        const id = parseInt(btn.dataset.id);
        if (btn.classList.contains('btn-minus')) {
            removeFromCart(id);
        } else {
            addToCart(id);
        }
    });

    // 搜索
    document.getElementById('searchInput').addEventListener('input', (e) => {
        searchKeyword = e.target.value.trim();
        renderMenu();
    });

    // 购物车按钮
    document.getElementById('cartBtn').addEventListener('click', openCart);

    // 关闭购物车
    document.getElementById('cartClose').addEventListener('click', closeCart);
    document.getElementById('cartOverlay').addEventListener('click', closeCart);

    // 结算按钮
    document.getElementById('checkoutBtn').addEventListener('click', openOrderModal);

    // 关闭下单弹窗
    document.getElementById('modalClose').addEventListener('click', closeOrderModal);

    // 提交订单
    document.getElementById('submitOrderBtn').addEventListener('click', submitOrder);

    // 成功弹窗关闭
    document.getElementById('successBtn').addEventListener('click', () => {
        document.getElementById('successModal').classList.remove('show');
    });

    // 地址选择
    document.getElementById('addressSelector').addEventListener('click', openAddressModal);
    document.getElementById('addressModalClose').addEventListener('click', closeAddressModal);
    document.getElementById('addAddressBtn').addEventListener('click', addNewAddress);

    // 地址列表点击
    document.getElementById('addressList').addEventListener('click', (e) => {
        const option = e.target.closest('.address-option');
        if (!option) return;
        const id = parseInt(option.dataset.id);
        selectedAddress = addresses.find(a => a.id === id);
        document.getElementById('currentAddress').textContent = selectedAddress.detail;
        closeAddressModal();
    });
}

// ========== 分类切换 ==========
function switchCategory(catId) {
    currentCategory = catId;

    // 更新分类高亮
    document.querySelectorAll('.cat-item').forEach(el => {
        el.classList.toggle('active', el.dataset.cat === catId);
    });
    document.querySelectorAll('.side-cat').forEach(el => {
        el.classList.toggle('active', el.dataset.cat === catId);
    });

    // 滚动到对应分类
    const target = document.getElementById(`cat-${catId}`);
    if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ========== 购物车操作 ==========
function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    updateCartUI();
    renderMenu();
    showToast('已加入购物车');
}

function removeFromCart(id) {
    if (cart[id]) {
        cart[id]--;
        if (cart[id] <= 0) delete cart[id];
    }
    updateCartUI();
    renderMenu();
}

function updateCartUI() {
    const countEl = document.getElementById('cartCount');
    const totalEl = document.getElementById('totalPrice');
    const footerEl = document.getElementById('cartFooter');
    const emptyEl = document.getElementById('cartEmpty');
    const itemsEl = document.getElementById('cartItems');

    const entries = Object.entries(cart);
    const totalCount = entries.reduce((sum, [, qty]) => sum + qty, 0);
    const totalPrice = entries.reduce((sum, [id, qty]) => {
        const food = findFood(parseInt(id));
        return sum + (food ? food.price * qty : 0);
    }, 0);

    // 更新购物车角标
    if (totalCount > 0) {
        countEl.style.display = 'flex';
        countEl.textContent = totalCount;
    } else {
        countEl.style.display = 'none';
    }

    // 更新购物车侧栏
    if (entries.length === 0) {
        emptyEl.style.display = 'block';
        itemsEl.innerHTML = '';
        footerEl.style.display = 'none';
    } else {
        emptyEl.style.display = 'none';
        footerEl.style.display = 'flex';
        totalEl.textContent = `¥${totalPrice.toFixed(2)}`;

        itemsEl.innerHTML = entries.map(([id, qty]) => {
            const food = findFood(parseInt(id));
            if (!food) return '';
            return `
                <div class="cart-item">
                    <div class="cart-item-emoji">${food.emoji}</div>
                    <div class="cart-item-info">
                        <div class="cart-item-name">${food.name}</div>
                        <div class="cart-item-price">¥${(food.price * qty).toFixed(2)}</div>
                    </div>
                    <div class="cart-item-controls">
                        <button class="btn-minus" data-id="${food.id}">−</button>
                        <span class="food-quantity">${qty}</span>
                        <button class="btn-plus" data-id="${food.id}">+</button>
                    </div>
                </div>
            `;
        }).join('');

        // 购物车内加减按钮
        itemsEl.querySelectorAll('.btn-plus').forEach(btn => {
            btn.addEventListener('click', () => {
                addToCart(parseInt(btn.dataset.id));
            });
        });
        itemsEl.querySelectorAll('.btn-minus').forEach(btn => {
            btn.addEventListener('click', () => {
                removeFromCart(parseInt(btn.dataset.id));
            });
        });
    }
}

// ========== 查找菜品 ==========
function findFood(id) {
    for (const cat of menuData) {
        const item = cat.items.find(i => i.id === id);
        if (item) return item;
    }
    return null;
}

// ========== 购物车侧栏 ==========
function openCart() {
    document.getElementById('cartOverlay').classList.add('show');
    document.getElementById('cartSidebar').classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    document.getElementById('cartOverlay').classList.remove('show');
    document.getElementById('cartSidebar').classList.remove('show');
    document.body.style.overflow = '';
}

// ========== 下单弹窗 ==========
function openOrderModal() {
    closeCart();

    const entries = Object.entries(cart);
    if (entries.length === 0) return;

    // 填充订单商品
    const orderItems = document.getElementById('orderItems');
    let subtotal = 0;

    orderItems.innerHTML = entries.map(([id, qty]) => {
        const food = findFood(parseInt(id));
        if (!food) return '';
        subtotal += food.price * qty;
        return `
            <div class="order-item">
                <div class="order-item-left">
                    <span class="order-item-emoji">${food.emoji}</span>
                    <div>
                        <div class="order-item-name">${food.name}</div>
                        <div class="order-item-qty">x${qty}</div>
                    </div>
                </div>
                <span class="order-item-price">¥${(food.price * qty).toFixed(2)}</span>
            </div>
        `;
    }).join('');

    const deliveryFee = subtotal >= 30 ? 0 : 5;
    const total = subtotal + deliveryFee;

    document.getElementById('orderSubtotal').textContent = `¥${subtotal.toFixed(2)}`;
    document.getElementById('deliveryFee').textContent = deliveryFee === 0 ? '免配送费' : `¥${deliveryFee.toFixed(2)}`;
    document.getElementById('orderTotal').textContent = `¥${total.toFixed(2)}`;

    // 预填地址
    if (selectedAddress) {
        document.getElementById('orderAddress').value = selectedAddress.detail;
    }

    setTimeout(() => {
        document.getElementById('orderModal').classList.add('show');
        document.body.style.overflow = 'hidden';
    }, 350);
}

function closeOrderModal() {
    document.getElementById('orderModal').classList.remove('show');
    document.body.style.overflow = '';
}

// ========== 提交订单 ==========
function submitOrder() {
    const address = document.getElementById('orderAddress').value.trim();
    const phone = document.getElementById('orderPhone').value.trim();

    if (!address) {
        showToast('请填写收货地址');
        document.getElementById('orderAddress').focus();
        return;
    }

    if (!phone) {
        showToast('请填写联系电话');
        document.getElementById('orderPhone').focus();
        return;
    }

    if (!/^1[3-9]\d{9}$/.test(phone)) {
        showToast('请输入正确的手机号');
        document.getElementById('orderPhone').focus();
        return;
    }

    // 生成订单号
    const orderNo = 'XW' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 6).toUpperCase();
    document.getElementById('orderNo').textContent = orderNo;

    // 关闭下单弹窗，显示成功弹窗
    closeOrderModal();
    setTimeout(() => {
        document.getElementById('successModal').classList.add('show');
        document.body.style.overflow = 'hidden';
    }, 300);

    // 清空购物车
    cart = {};
    updateCartUI();
    renderMenu();

    // 清空表单
    document.getElementById('orderAddress').value = '';
    document.getElementById('orderPhone').value = '';
    document.getElementById('orderRemark').value = '';
}

// ========== 地址弹窗 ==========
function openAddressModal() {
    renderAddressList();
    document.getElementById('addressModal').classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeAddressModal() {
    document.getElementById('addressModal').classList.remove('show');
    document.body.style.overflow = '';
}

function renderAddressList() {
    const list = document.getElementById('addressList');
    list.innerHTML = addresses.map(addr => `
        <div class="address-option ${selectedAddress && selectedAddress.id === addr.id ? 'selected' : ''}" data-id="${addr.id}">
            <span class="address-option-icon">${addr.name === '家' ? '🏠' : (addr.name === '公司' ? '🏢' : '🏫')}</span>
            <div class="address-option-text">
                <div class="address-option-name">${addr.name}</div>
                <div class="address-option-detail">${addr.detail}</div>
            </div>
            <span class="address-option-check">✓</span>
        </div>
    `).join('');
}

function addNewAddress() {
    const input = document.getElementById('newAddress');
    const value = input.value.trim();
    if (!value) {
        showToast('请输入地址');
        return;
    }

    const newAddr = {
        id: Date.now(),
        name: '其他',
        detail: value
    };
    addresses.push(newAddr);
    selectedAddress = newAddr;
    document.getElementById('currentAddress').textContent = value;
    input.value = '';
    renderAddressList();
    showToast('地址添加成功');
    closeAddressModal();
}

// ========== Toast 提示 ==========
function showToast(msg) {
    let toast = document.querySelector('.toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 1500);
}
