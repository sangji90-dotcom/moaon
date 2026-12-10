// ===== MOAON · 바람상점 스크립트 =====
// URL의 ?cat=xxx / ?product=xxx 값을 읽는 도우미
const params = new URLSearchParams(location.search);

// 1) 상품 페이지: 카테고리 필터
const filterButtons = document.querySelectorAll('.filter');
const productCards = document.querySelectorAll('.product');

function applyFilter(cat) {
  filterButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.cat === cat));
  productCards.forEach(card => {
    card.style.display = (cat === 'all' || card.dataset.cat === cat) ? '' : 'none';
  });
}

if (filterButtons.length) {
  filterButtons.forEach(btn => btn.addEventListener('click', () => applyFilter(btn.dataset.cat)));
  applyFilter(params.get('cat') || 'all');   // 홈에서 카테고리를 눌러 들어온 경우
}

// 2) 문의 페이지: 상품 자동 선택 + 폼 제출(실제 전송 없이 안내만 표시)
const form = document.getElementById('contactForm');
if (form) {
  const productSelect = document.getElementById('product');
  if (params.get('product')) productSelect.value = params.get('product');

  form.addEventListener('submit', e => {
    e.preventDefault();                       // 페이지 새로고침 막기
    const name = document.getElementById('name').value;
    const notice = document.getElementById('notice');
    notice.textContent = `${name}님, 문의가 접수되었습니다! (수업용 데모라 실제로 전송되지는 않아요)`;
    notice.classList.add('show');
    form.reset();
  });
}
