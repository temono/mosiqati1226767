// ===== MOSIQATI - Main JavaScript =====

// ===== PRODUCT CATALOG =====
const PRODUCTS = [
  // Guitars
  { id: 'g1', name: 'Gibson Les Paul Standard', nameAr: 'قيثارة جيبسون لس بول', category: 'guitars', categoryAr: 'قيثارات', price: 1299, originalPrice: 1499, badge: 'sale', badgeAr: 'خصم 13%', image: 'g1.png', description: 'قيثارة ثقيلة بجسم صلب mahogany ورنين عميق' },
  { id: 'g2', name: 'Fender Stratocaster', nameAr: 'قيثارة فندر ستراتوكاستر', category: 'guitars', categoryAr: 'قيثارات', price: 899, badge: 'best', badgeAr: 'الأفضل', image: 'g2.png', description: 'قيثارة كلاسيكية احترافية بصوت خرافي وتنوع لامتناهي' },
  { id: 'g3', name: 'Taylor Acoustic 114ce', nameAr: 'قيثارة أكوستيك تايلور', category: 'guitars', categoryAr: 'قيثارات', price: 650, badge: 'bestseller', badgeAr: 'الأكثر مبيعاً', image: 'g3.png', description: 'صوت دافئ ونظيف مثالي للأغاني والحفلات الأكوستيك' },
  { id: 'g4', name: 'Yamaha Classical C40', nameAr: 'قيثارة كلاسيكية ياماها', category: 'guitars', categoryAr: 'قيثارات', price: 180, image: 'g4.png', description: 'مثالية للمبتدئين مع أوتار النايلون ولعب ناعم' },
  { id: 'g5', name: 'PRS Custom 24', nameAr: 'قيثارة بي آر إس كاستوم', category: 'guitars', categoryAr: 'قيثارات', price: 1599, originalPrice: 1899, badge: 'sale', badgeAr: 'خصم 16%', image: 'g5.png', description: 'تصميم فاخر مع 24 فريت وصوت متوازن مثالي' },
  { id: 'g6', name: 'Ibanez RG550', nameAr: 'قيثارة آيبانيز آر جي', category: 'guitars', categoryAr: 'قيثارات', price: 750, badge: 'new', badgeAr: 'جديد', image: 'g6.png', description: 'قيثارة ميتال بجسر تعويم وعنق سريع' },

  // Piano / Keyboards
  { id: 'p1', name: 'Roland FP-30X Digital Piano', nameAr: 'بيانو رولاند FP-30X', category: 'piano', categoryAr: 'بيانو', price: 750, badge: 'new', badgeAr: 'جديد', image: 'p1.png', description: 'بيانو رقمي بمفاتيح مرجحة بالمطارق وصوت PHA-4' },
  { id: 'p2', name: 'Casio CT-S300 Keyboard', nameAr: 'كيبورد كاسيو CT-S300', category: 'piano', categoryAr: 'بيانو', price: 120, originalPrice: 150, badge: 'sale', badgeAr: 'خصم 20%', image: 'p2.png', description: 'كيبورد مبتدئين خفيف ومحمول مع 400 صوت' },
  { id: 'p3', name: 'Yamaha P-125', nameAr: 'بيانو ياماها P-125', category: 'piano', categoryAr: 'بيانو', price: 599, badge: 'bestseller', badgeAr: 'الأكثر مبيعاً', image: 'p3.png', description: 'أداء رائع بحجم مدمج وسهل الحمل للعروض' },
  { id: 'p4', name: 'Korg B2 Digital Piano', nameAr: 'بيانو كورج B2', category: 'piano', categoryAr: 'بيانو', price: 480, image: 'p4.png', description: 'بيانو رقمي أنيق بمفاتيح Natural Weighted Hammer' },
  { id: 'p5', name: 'Nord Stage 4', nameAr: 'نورد ستيج 4', category: 'piano', categoryAr: 'بيانو', price: 2499, badge: 'premium', badgeAr: 'بريميوم', image: 'p5.png', description: 'أفضل كيبورد مسرحي بأصوات بيانو وأورغ محسنة' },

  // Drums
  { id: 'd1', name: 'Pearl Export Drum Kit', nameAr: 'طقم درمز بيرل إكسبورت', category: 'drums', categoryAr: 'طبول', price: 1100, originalPrice: 1350, badge: 'sale', badgeAr: 'خصم 18%', image: 'd1.png', description: 'طقم احترافي 5 قطع للأداء الحي والاستوديو' },
  { id: 'd2', name: 'Roland TD-1K Electronic', nameAr: 'درمز كهربائي رولاند TD-1K', category: 'drums', categoryAr: 'طبول', price: 780, badge: 'bestseller', badgeAr: 'الأكثر مبيعاً', image: 'd2.png', description: 'درمز كهربائي للتدريب الصامت مع 15 طقم صوت' },
  { id: 'd3', name: 'Meinl Cajon MCAJ100', nameAr: 'كاخون مورينتي خشبي', category: 'drums', categoryAr: 'طبول', price: 95, image: 'd3.png', description: 'آلة إيقاع شرقية بصوت غني ومتنوع' },
  { id: 'd4', name: 'Zildjian A Custom Cymbal Set', nameAr: 'مجموعة صنج زيلدجيان', category: 'drums', categoryAr: 'طبول', price: 450, originalPrice: 520, badge: 'sale', badgeAr: 'خصم 13%', image: 'd4.png', description: 'مجموعة صنج احترافية بصوت ساطع وواضح' },

  // Wind
  { id: 'w1', name: 'Jupiter Alto Saxophone JAS710', nameAr: 'ساكسفون ألتو جوبيتر', category: 'wind', categoryAr: 'نفخ', price: 890, originalPrice: 1050, badge: 'sale', badgeAr: 'خصم 15%', image: 'w1.png', description: 'ساكسفون جاز احترافي بصوت مميز وتصميم أنيق' },
  { id: 'w2', name: 'Yamaha Trumpet YTR-2330', nameAr: 'ترمبيت ياماها YTR-2330', category: 'wind', categoryAr: 'نفخ', price: 420, image: 'w2.png', description: 'ترمبيت براس للمبتدئين والمتوسطين بصوت نقي' },
  { id: 'w3', name: 'Yamaha Flute YFL-222', nameAr: 'فلوت ياماها YFL-222', category: 'wind', categoryAr: 'نفخ', price: 340, image: 'w3.png', description: 'فلوت تقليدي نقي الصوت مع مفاتيح مطلية بالفضة' },
  { id: 'w4', name: 'Buffet Crampon Clarinet', nameAr: 'كلارينيت بوفيه كرامبون', category: 'wind', categoryAr: 'نفخ', price: 680, badge: 'new', badgeAr: 'جديد', image: 'w4.png', description: 'كلارينيت احترافي بصوت دافئ للأوركسترا' },

  // Strings
  { id: 's1', name: 'Yamaha Violin V7', nameAr: 'كمان ياماها V7', category: 'strings', categoryAr: 'وترية', price: 280, image: 's1.png', description: 'كمان للمبتدئين والمتوسطين بجودة ممتازة' },
  { id: 's2', name: 'Stentor Cello 4/4', nameAr: 'تشيلو ستيفن 4/4', category: 'strings', categoryAr: 'وترية', price: 480, originalPrice: 580, badge: 'sale', badgeAr: 'خصم 17%', image: 's2.png', description: 'تشيلو كامل الحجم للأداء الكلاسيكي الاحترافي' },
  { id: 's3', name: 'Professional Oud Rosewood', nameAr: 'عود شرقي احترافي', category: 'strings', categoryAr: 'وترية', price: 550, badge: 'heritage', badgeAr: 'تراث', image: 's3.png', description: 'عود عربي أصيل بخشب الوردي الطبيعي و11 وتر' },

  // Studio
  { id: 'st1', name: 'Shure SM7B Microphone', nameAr: 'ميكروفون شور SM7B', category: 'studio', categoryAr: 'استوديو', price: 399, badge: 'bestseller', badgeAr: 'الأكثر مبيعاً', image: 'st1.png', description: 'ميكروفون استوديو احترافي للتسجيل والبث الإذاعي' },
  { id: 'st2', name: 'Focusrite Scarlett Solo', nameAr: 'واجهة صوت فوكسريت', category: 'studio', categoryAr: 'استوديو', price: 120, badge: 'bestseller', badgeAr: 'الأكثر مبيعاً', image: 'st2.png', description: 'واجهة صوت USB للتسجيل المنزلي الاحترافي' },
  { id: 'st3', name: 'Yamaha HS5 Monitors Pair', nameAr: 'سماعات مونيتور ياماها HS5', category: 'studio', categoryAr: 'استوديو', price: 350, image: 'st3.png', description: 'سماعات محايدة للمكس والماسترينج الاحترافي' },
  { id: 'st4', name: 'Audio-Technica ATH-M50x', nameAr: 'سماعات أوديو تكنيكا', category: 'studio', categoryAr: 'استوديو', price: 129, originalPrice: 159, badge: 'sale', badgeAr: 'خصم 19%', image: 'st4.png', description: 'سماعات استوديو مغلقة بصوت دقيق ومتوازن' },

  // Accessories
  { id: 'a1', name: 'Chromatic Tuner Pedal', nameAr: 'مضبط آلات كروماتيكي', category: 'accessories', categoryAr: 'إكسسوارات', price: 25, image: 'a1.png', description: 'مضبط دقيق لجميع الآلات الموسيقية' },
  { id: 'a2', name: 'Jack Cable 6 Meter', nameAr: 'كابل جاك 6 متر', category: 'accessories', categoryAr: 'إكسسوارات', price: 18, originalPrice: 28, badge: 'sale', badgeAr: 'خصم 35%', image: 'a2.png', description: 'كابل توصيل مقاوم للتشويش بجودة احترافية' },
  { id: 'a3', name: 'Keyboard X-Stand', nameAr: 'حامل كيبورد X-Shape', category: 'accessories', categoryAr: 'إكسسوارات', price: 45, image: 'a3.png', description: 'حامل قابل للتعديل لجميع أحجام الكيبورد' },
  { id: 'a4', name: 'Guitar Picks 12-Pack', nameAr: 'بيك قيثارة مجموعة 12', category: 'accessories', categoryAr: 'إكسسوارات', price: 8, badge: 'gift', badgeAr: 'هدية رائعة', image: 'a4.png', description: 'تشكيلة متنوعة من البيكات بسمكات مختلفة' },
  { id: 'a5', name: 'Padded Guitar Bag', nameAr: 'حقيبة قيثارة مبطنة', category: 'accessories', categoryAr: 'إكسسوارات', price: 55, image: 'a5.png', description: 'حقيبة حماية مبطنة مع جيوب للإكسسوارات' },
  { id: 'a6', name: 'Guitar Capo Universal', nameAr: 'كابو قيثارة عالمي', category: 'accessories', categoryAr: 'إكسسوارات', price: 15, image: 'a6.png', description: 'كابو عالمي يناسب جميع أنواع القيثارات' },
];


// ===== AUDIO ENGINE =====
const AudioEngine = {
  ctx: null,
  enabled: true,

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  },

  // Short pleasant click sound
  click() {
    if (!this.enabled) return;
    this.init();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1200, this.ctx.currentTime + 0.05);
    gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.1);
    osc.start(this.ctx.currentTime);
    osc.stop(this.ctx.currentTime + 0.1);
  },

  // Success chime (cart add, checkout, form submit)
  success() {
    if (!this.enabled) return;
    this.init();
    const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + i * 0.08);
      gain.gain.setValueAtTime(0, this.ctx.currentTime + i * 0.08);
      gain.gain.linearRampToValueAtTime(0.12, this.ctx.currentTime + i * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + i * 0.08 + 0.25);
      osc.start(this.ctx.currentTime + i * 0.08);
      osc.stop(this.ctx.currentTime + i * 0.08 + 0.3);
    });
  },

  // Hover sound - soft whoosh
  hover() {
    if (!this.enabled) return;
    this.init();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(600, this.ctx.currentTime + 0.08);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, this.ctx.currentTime);
    gain.gain.setValueAtTime(0.06, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);
    osc.start(this.ctx.currentTime);
    osc.stop(this.ctx.currentTime + 0.08);
  },

  // Error / remove sound
  remove() {
    if (!this.enabled) return;
    this.init();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(300, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(150, this.ctx.currentTime + 0.15);
    gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.2);
    osc.start(this.ctx.currentTime);
    osc.stop(this.ctx.currentTime + 0.2);
  },

  // Modal open sound
  modalOpen() {
    if (!this.enabled) return;
    this.init();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);
    osc.start(this.ctx.currentTime);
    osc.stop(this.ctx.currentTime + 0.15);
  },

  toggle() {
    this.enabled = !this.enabled;
    const btn = document.getElementById('sound-toggle');
    if (btn) {
      btn.innerHTML = this.enabled 
        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>';
      btn.title = this.enabled ? 'كتم الصوت' : 'تشغيل الصوت';
    }
    return this.enabled;
  }
};

// ===== CART SYSTEM =====
const Cart = {
  get() {
    try {
      return JSON.parse(localStorage.getItem('mosiqati_cart')) || [];
    } catch {
      return [];
    }
  },

  save(cart) {
    localStorage.setItem('mosiqati_cart', JSON.stringify(cart));
    this.updateBadge();
  },

  add(productId) {
    const cart = this.get();
    const existing = cart.find(item => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      const product = PRODUCTS.find(p => p.id === productId);
      if (product) {
        cart.push({ id: productId, qty: 1, product });
      }
    }
    this.save(cart);
    showNotification('تمت إضافة المنتج إلى السلة');
    AudioEngine.success();
  },

  remove(productId) {
    let cart = this.get();
    cart = cart.filter(item => item.id !== productId);
    this.save(cart);
    renderCart();
    AudioEngine.remove();
  },

  updateQty(productId, qty) {
    const cart = this.get();
    const item = cart.find(item => item.id === productId);
    if (item) {
      item.qty = Math.max(1, parseInt(qty) || 1);
      this.save(cart);
      renderCart();
    }
  },

  clear() {
    this.save([]);
    renderCart();
    AudioEngine.remove();
  },

  getCount() {
    return this.get().reduce((sum, item) => sum + item.qty, 0);
  },

  getTotal() {
    return this.get().reduce((sum, item) => sum + (item.product.price * item.qty), 0);
  },

  updateBadge() {
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = this.getCount();
      el.style.display = this.getCount() > 0 ? 'flex' : 'none';
    });
  }
};


// ===== PRODUCT DETAIL PAGE =====
function renderProductDetail(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) { window.location.href = getBasePath() + 'shop/index.html'; return; }

  const container = document.getElementById('product-detail');
  const breadcrumbName = document.getElementById('breadcrumb-name');
  const productTitle = document.getElementById('product-title');

  if (breadcrumbName) breadcrumbName.textContent = product.nameAr;
  if (productTitle) productTitle.textContent = product.nameAr;

  const priceDisplay = product.originalPrice
    ? `<span class="original">${product.originalPrice} د.أ</span>${product.price} د.أ`
    : `${product.price} د.أ`;

  const badgeClass = product.badge === 'sale' ? 'sale' : product.badge === 'new' ? 'new' : product.badge === 'bestseller' ? 'bestseller' : '';
  const badgeHtml = product.badge ? `<span class="product-badge ${badgeClass}" style="position:static; display:inline-block; margin-bottom:16px;">${product.badgeAr}</span>` : '';

  if (container) {
    container.innerHTML = `
      <div class="product-gallery">
        <img src="${getProductImagePath(product.image)}" alt="${product.nameAr}" onerror="this.style.display='none'; this.parentElement.innerHTML='<span style=\'font-size:6rem;color:#cbd5e1\'>♪</span>'">
      </div>
      <div class="product-detail-info">
        <div class="product-detail-category">${product.categoryAr}</div>
        ${badgeHtml}
        <h1 class="product-detail-name">${product.nameAr}</h1>
        <div class="product-detail-price">${priceDisplay}</div>
        <p class="product-detail-desc">${product.description}</p>
        <div class="product-detail-actions">
          <button class="btn btn-primary" onclick="Cart.add('${product.id}')">أضف إلى السلة</button>
          <a href="${getBasePath()}shop/index.html" class="btn btn-outline">العودة للمتجر</a>
        </div>
        <div class="product-meta">
          <div class="meta-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            <span>ضمان أصلي 100%</span>
          </div>
          <div class="meta-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span>توصيل 2-5 أيام</span>
          </div>
          <div class="meta-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
            <span>صيانة متوفرة</span>
          </div>
          <div class="meta-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
            <span>دفع عند الاستلام</span>
          </div>
        </div>
      </div>
    `;
  }

  // Related products
  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const relatedContainer = document.getElementById('related-grid');
  if (relatedContainer) {
    relatedContainer.innerHTML = related.map(renderProductCard).join('');
  }
}

// ===== NOTIFICATION =====
function showNotification(message) {
  const existing = document.querySelector('.notification');
  if (existing) existing.remove();

  const notif = document.createElement('div');
  notif.className = 'notification';
  notif.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
    <span>${message}</span>
  `;
  notif.style.cssText = `
    position: fixed;
    bottom: 24px;
    left: 50%;
    transform: translateX(-50%) translateY(100px);
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    color: white;
    padding: 14px 28px;
    border-radius: 12px;
    font-weight: 700;
    font-size: 0.9rem;
    z-index: 3000;
    display: flex;
    align-items: center;
    gap: 10px;
    box-shadow: 0 8px 30px rgba(99,102,241,0.3);
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    white-space: nowrap;
  `;
  document.body.appendChild(notif);

  requestAnimationFrame(() => {
    notif.style.transform = 'translateX(-50%) translateY(0)';
  });

  setTimeout(() => {
    notif.style.transform = 'translateX(-50%) translateY(100px)';
    setTimeout(() => notif.remove(), 400);
  }, 2500);
}

// ===== PRODUCT RENDERING =====
function getProductImagePath(image) {
  const path = window.location.href;
  const isSubfolder = /\/(shop|cart|about|contact|gifts|offers|product)\/index\.html/.test(path);
  return isSubfolder ? '../assets/images/' + image : 'assets/images/' + image;
}

// ===== PATH HELPERS =====
function getBasePath() {
  const path = window.location.href;
  const isSubfolder = /\/(shop|cart|about|contact|gifts|offers|product)\/index\.html/.test(path);
  return isSubfolder ? '../' : '';
}


function renderProductCard(product) {
  const priceDisplay = product.originalPrice
    ? `<span class="original">${product.originalPrice} د.أ</span>${product.price} د.أ`
    : `${product.price} د.أ`;

  const badgeClass = product.badge === 'sale' ? 'sale' :
                     product.badge === 'new' ? 'new' :
                     product.badge === 'bestseller' ? 'bestseller' : '';

  const badgeHtml = product.badge ? `<span class="product-badge ${badgeClass}">${product.badgeAr}</span>` : '';

  return `
    <div class="product-card" data-category="${product.category}">
      <div class="product-image">
        <img src="${getProductImagePath(product.image)}" alt="${product.nameAr}" loading="lazy"
          onerror="this.style.display='none'; this.parentElement.innerHTML += '<span class=\\'placeholder\\'>${product.nameAr.charAt(0)}</span>';">
        ${badgeHtml}
      </div>
      <div class="product-info">
        <div class="product-category">${product.categoryAr}</div>
        <div class="product-name">${product.nameAr}</div>
        <div class="product-price">${priceDisplay}</div>
        <div class="product-actions">
          <button class="btn-add" onclick="Cart.add('${product.id}')">أضف للسلة</button>
          <button class="btn-view" onclick="location.href='${getBasePath()}product/index.html?id=${product.id}'">التفاصيل</button>
        </div>
      </div>
    </div>
  `;
}

function renderProducts(containerId, category = 'all', limit = null) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let filtered = category === 'all' ? [...PRODUCTS] : PRODUCTS.filter(p => p.category === category);

  if (limit) filtered = filtered.slice(0, limit);

  container.innerHTML = filtered.map(renderProductCard).join('');
}

// ===== FILTER & SORT =====
let currentCategory = 'all';
let currentSort = 'default';

function filterProducts(category, btn) {
  currentCategory = category;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  applyShopFilters();
}

function sortProducts(sortValue) {
  currentSort = sortValue;
  applyShopFilters();
}

function searchProducts(query) {
  const container = document.getElementById('shop-grid');
  if (!container) return;

  const q = query.toLowerCase().trim();
  if (!q) {
    applyShopFilters();
    return;
  }

  const filtered = PRODUCTS.filter(p =>
    p.nameAr.toLowerCase().includes(q) ||
    p.name.toLowerCase().includes(q) ||
    p.categoryAr.includes(q) ||
    p.description.toLowerCase().includes(q)
  );

  container.innerHTML = filtered.map(renderProductCard).join('');
  updateResultsCount(filtered.length);
}

function applyShopFilters() {
  const container = document.getElementById('shop-grid');
  if (!container) return;

  let filtered = currentCategory === 'all'
    ? [...PRODUCTS]
    : PRODUCTS.filter(p => p.category === currentCategory);

  // Apply sort
  if (currentSort === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (currentSort === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (currentSort === 'name') {
    filtered.sort((a, b) => a.nameAr.localeCompare(b.nameAr));
  }

  container.innerHTML = filtered.map(renderProductCard).join('');
  updateResultsCount(filtered.length);
}

function updateResultsCount(count) {
  const el = document.getElementById('results-count');
  if (el) el.textContent = `${count} منتج`;
}

// ===== CART PAGE =====
function renderCart() {
  const container = document.getElementById('cart-items');
  const summaryEl = document.getElementById('cart-summary');
  if (!container) return;

  const cart = Cart.get();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
          </svg>
        </div>
        <h2>السلة فارغة</h2>
        <p>لم تقم بإضافة أي منتجات إلى السلة بعد</p>
        <a href="../shop/index.html" class="btn btn-primary">تصفح المتجر</a>
      </div>
    `;
    if (summaryEl) summaryEl.style.display = 'none';
    return;
  }

  const subtotal = Cart.getTotal();
  const shipping = subtotal > 500 ? 0 : 15;
  const total = subtotal + shipping;

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-image">
        <img src="${getProductImagePath(item.product.image)}" alt="${item.product.nameAr}" loading="lazy"
          onerror="this.style.display='none'; this.parentElement.innerHTML='<span style=\\'font-size:2rem;color:#94a3b8\\'>♪</span>'">
      </div>
      <div class="cart-item-details">
        <div class="cart-item-name">${item.product.nameAr}</div>
        <div class="cart-item-category">${item.product.categoryAr}</div>
        <div class="cart-item-price">${item.product.price} د.أ</div>
      </div>
      <div class="quantity-control">
        <button class="qty-btn" onclick="Cart.updateQty('${item.id}', ${item.qty - 1})">−</button>
        <span class="qty-value">${item.qty}</span>
        <button class="qty-btn" onclick="Cart.updateQty('${item.id}', ${item.qty + 1})">+</button>
      </div>
      <button class="remove-btn" onclick="Cart.remove('${item.id}')">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="3 6 5 6 21 6"></polyline>
          <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"></path>
        </svg>
      </button>
    </div>
  `).join('');

  if (summaryEl) {
    summaryEl.style.display = 'block';
    summaryEl.innerHTML = `
      <h3>ملخص الطلب</h3>
      <div class="summary-row">
        <span class="label">المجموع</span>
        <span class="value">${subtotal} د.أ</span>
      </div>
      <div class="summary-row">
        <span class="label">التوصيل</span>
        <span class="value">${shipping === 0 ? 'مجاني' : shipping + ' د.أ'}</span>
      </div>
      <div class="summary-row total">
        <span class="label">الإجمالي</span>
        <span class="value">${total} د.أ</span>
      </div>
      <button class="btn btn-primary" onclick="checkout()">إتمام الشراء</button>
      <button class="btn btn-outline" style="width:100%; margin-top:10px;" onclick="Cart.clear()">إفراغ السلة</button>
    `;
  }
}

function checkout() {
  AudioEngine.success();
  openModal('تم تأكيد طلبك!', 'شكراً لتسوقك من موسيقاتي. سنتواصل معك قريباً لتأكيد التفاصيل.');
  Cart.clear();
}

// ===== MODAL =====
function openModal(title, message) {
  const modal = document.getElementById('modal');
  if (!modal) return;
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-message').textContent = message;
  AudioEngine.modalOpen();
  modal.classList.add('active');
}

function closeModal() {
  const modal = document.getElementById('modal');
  if (modal) modal.classList.remove('active');
}

// ===== CONTACT FORM =====
function submitContact(e) {
  e.preventDefault();
  const form = document.getElementById('contact-form');
  if (!form) return;

  const data = {
    name: form.name.value,
    email: form.email.value,
    phone: form.phone.value,
    subject: form.subject.value,
    message: form.message.value,
    date: new Date().toLocaleString('ar-JO')
  };

  const contacts = JSON.parse(localStorage.getItem('mosiqati_contacts') || '[]');
  contacts.push(data);
  localStorage.setItem('mosiqati_contacts', JSON.stringify(contacts));

  AudioEngine.success();
  openModal('تم الإرسال بنجاح!', 'شكراً على رسالتك. سنتواصل معك قريباً.');
  form.reset();
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  // Initialize audio on first user interaction
  document.body.addEventListener('click', () => AudioEngine.init(), { once: true });

  // Add hover sounds to interactive elements
  document.querySelectorAll('.product-card, .btn, .gift-category-card, .filter-btn, .cart-btn, .social-link').forEach(el => {
    el.addEventListener('mouseenter', () => AudioEngine.hover());
  });

  // Add click sounds to buttons
  document.querySelectorAll('.btn, .btn-add, .btn-view, .qty-btn, .filter-btn').forEach(el => {
    el.addEventListener('click', () => AudioEngine.click());
  });

  const soundBtn = document.getElementById('sound-toggle');
  if (soundBtn) {
    soundBtn.addEventListener('click', (e) => {
      e.preventDefault();
      AudioEngine.toggle();
    });
  }

  // Update cart badge
  Cart.updateBadge();

  // Modal close handlers
  const modal = document.getElementById('modal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // Search input handler
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchProducts(e.target.value);
    });
  }
});