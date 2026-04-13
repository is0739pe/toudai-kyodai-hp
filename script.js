// ===== スクロールアニメーション =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reason-card, .tutor-card, .flow-card').forEach(el => {
  observer.observe(el);
});

// ===== 折りたたみ：料金詳細 =====
const priceToggle = document.getElementById('price-details-toggle');
const priceDetails = document.getElementById('price-details');

if (priceToggle && priceDetails) {
  priceToggle.addEventListener('click', () => {
    const isOpen = priceDetails.classList.toggle('open');
    priceToggle.textContent = isOpen ? '閉じる' : '詳しい料金の仕組みはこちら ▼';
  });
}

// ===== 折りたたみ：授業の仕組み詳細 =====
const howToggle = document.getElementById('how-details-toggle');
const howDetails = document.getElementById('how-details');

if (howToggle && howDetails) {
  howToggle.addEventListener('click', () => {
    const isOpen = howDetails.classList.toggle('open');
    howToggle.textContent = isOpen ? '閉じる ▲' : '請求・決済の詳細を見る ▼';
  });
}

// ===== フォーム送信 =====
const form = document.getElementById('contact-form');
const formWrap = document.getElementById('form-wrap');
const formSuccess = document.getElementById('form-success');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector('.form-submit');
    submitBtn.textContent = '送信中...';
    submitBtn.disabled = true;

    const data = new FormData(form);

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      });

      if (res.ok) {
        form.style.display = 'none';
        formSuccess.classList.add('show');
      } else {
        alert('送信に失敗しました。お手数ですが、再度お試しください。');
        submitBtn.textContent = '無料相談を予約する';
        submitBtn.disabled = false;
      }
    } catch {
      alert('通信エラーが発生しました。再度お試しください。');
      submitBtn.textContent = '無料相談を予約する';
      submitBtn.disabled = false;
    }
  });
}
