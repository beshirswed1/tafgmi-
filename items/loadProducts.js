function loadProducts() {
  fetch('mine.json') // ✅ شغال لكل الصفحات لأنها بنفس المجلد
    .then(res => res.json())
    .then(data => {
      const pageName = window.location.pathname.split('/').pop().split('.')[0].toLowerCase();

      // خريطة أسماء الصفحات للمفاتيح في الجيسون
      const nameMap = {
        'cpu': 'CPUs',
        'gpu': 'GPUs',
        'ram': 'RAM',
        'ssd': 'SSD',
        'cooler': 'Coolers',
        'fans': 'Fans',
        'psu': 'PSU',
        'motherbd': 'Motherboards',
        'cases': 'Cases'
      };

      // نحدد المفتاح المطلوب
      let jsonKey = nameMap[pageName] || Object.keys(data).find(k => {
        const lower = k.toLowerCase();
        return lower === pageName || lower === pageName + 's';
      });

      console.log('pageName:', pageName, 'mappedKey:', jsonKey, 'jsonKeys:', Object.keys(data));

      const container = document.getElementById('all');
      if (!container) return;

      if (!jsonKey || !Array.isArray(data[jsonKey])) {
        container.innerHTML = '<p class="text-center">لا توجد منتجات في هذا القسم</p>';
        return;
      }

      // نجهز الكروت
      let items = '';
      data[jsonKey].forEach(p => {
        items += `
          <div class="card m-2 shadow" style="width: 18rem;">
            <img src="${p.image || ''}" class="card-img-top" alt="${p.name || ''}">
            <div class="card-body">
              <h5 class="card-title">${p.name || ''}</h5>
              <p class="card-text">${p.description || ''}</p>
              <div class="mb-2">
                <span class="text-success fw-bold">${p.price_USD ? '$' + p.price_USD : ''}</span>
                <span class="text-muted">${p.price_SAR ? ' / ' + p.price_SAR + ' ر.س' : ''}</span>
              </div>
              <button class="btn btn-primary"><i class="fas fa-cart-plus"></i> أضف إلى السلة</button>
            </div>
          </div>
        `;
      });

      container.innerHTML = items;
    })
    .catch(err => {
      console.error('خطأ في تحميل الـ JSON:', err);
      const container = document.getElementById('all');
      if (container) container.innerHTML = '<p class="text-center text-danger">حدث خطأ في تحميل البيانات</p>';
    });
}

document.addEventListener('DOMContentLoaded', loadProducts);
