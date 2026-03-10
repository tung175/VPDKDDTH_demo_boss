function setActiveMenu() {
  const links = document.querySelectorAll('#menuList a');
  const current = location.pathname.split('/').pop() || 'index.html';
  links.forEach((a) => {
    const href = a.getAttribute('href') || '';
    if (href.endsWith(current)) a.classList.add('active');
  });
}

function setupMobileMenu() {
  const btn = document.getElementById('menuBtn');
  const list = document.getElementById('menuList');
  if (!btn || !list) return;
  btn.addEventListener('click', () => list.classList.toggle('open'));
}

function renderHome() {
  const data = window.DEMO_DATA;
  const notices = document.getElementById('homeNotices');
  const serviceGrid = document.getElementById('serviceGrid');
  const newsList = document.getElementById('newsList');

  if (notices) {
    notices.innerHTML = data.notices
      .map((n) => `<li><a href="./pages/van-ban.html">${n.title}</a></li>`)
      .join('');
  }

  if (serviceGrid) {
    serviceGrid.innerHTML = data.services
      .map(
        (s) => `
        <article class="card">
          <h4>${s.title}</h4>
          <p>${s.description}</p>
          <div class="meta">${s.level} • ${s.eta}</div>
          <a class="btn primary" href="./pages/dich-vu-cong.html">Thực hiện</a>
        </article>`
      )
      .join('');
  }

  if (newsList) {
    newsList.innerHTML = data.news
      .map(
        (item, idx) => `
        <article class="news-card ${idx === 0 ? 'large' : ''}">
          <div class="news-thumb" style="background-image:url('${item.image}')"></div>
          <div class="news-body">
            <h4>${item.title}</h4>
            <p>${item.excerpt}</p>
          </div>
        </article>`
      )
      .join('');
  }
}

function renderProcedures() {
  const table = document.getElementById('procedureRows');
  const input = document.getElementById('procedureSearch');
  if (!table) return;

  const all = window.DEMO_DATA.procedures;
  const url = new URL(location.href);
  const qFromUrl = url.searchParams.get('q') || '';
  if (input) input.value = qFromUrl;

  const draw = (q = '') => {
    const keyword = q.trim().toLowerCase();
    const filtered = all.filter(
      (p) =>
        p.name.toLowerCase().includes(keyword) ||
        p.field.toLowerCase().includes(keyword) ||
        p.id.toLowerCase().includes(keyword)
    );

    table.innerHTML = filtered
      .map(
        (p) => `
          <tr>
            <td>${p.id}</td>
            <td>${p.name}</td>
            <td>${p.field}</td>
            <td>${p.eta}</td>
            <td>${p.level}</td>
            <td><a href="./dich-vu-cong.html">Nộp hồ sơ</a></td>
          </tr>`
      )
      .join('');

    if (!filtered.length) {
      table.innerHTML = '<tr><td colspan="6">Không tìm thấy thủ tục phù hợp.</td></tr>';
    }
  };

  draw(qFromUrl);
  if (input) input.addEventListener('input', (e) => draw(e.target.value));
}

function renderDossierLookup() {
  const form = document.getElementById('lookupForm');
  const result = document.getElementById('lookupResult');
  if (!form || !result) return;

  const rows = window.DEMO_DATA.dossiers;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const code = document.getElementById('dossierCode').value.trim().toUpperCase();
    const found = rows.find((r) => r.code.toUpperCase() === code);

    if (!found) {
      result.innerHTML = '<p>Không tìm thấy hồ sơ. Vui lòng kiểm tra lại mã hồ sơ.</p>';
      return;
    }

    const badgeClass = found.status === 'Hoàn thành' ? 'done' : 'pending';
    result.innerHTML = `
      <h4>Kết quả tra cứu: ${found.code}</h4>
      <p><strong>Người nộp:</strong> ${found.citizen}</p>
      <p><strong>Thủ tục:</strong> ${found.procedure}</p>
      <p><strong>Ngày nộp:</strong> ${found.submitted} | <strong>Hạn trả:</strong> ${found.due}</p>
      <p><strong>Trạng thái:</strong> <span class="badge ${badgeClass}">${found.status}</span></p>
      <p><strong>Chi tiết:</strong> ${found.detail}</p>
    `;
  });
}

function renderServicesPage() {
  const wrap = document.getElementById('serviceListPage');
  if (!wrap) return;
  wrap.innerHTML = window.DEMO_DATA.services
    .map(
      (s) => `
      <article class="card">
        <h4>${s.id} - ${s.title}</h4>
        <p>${s.description}</p>
        <div class="meta">Thời hạn: ${s.eta} • ${s.level}</div>
        <button class="btn primary" type="button" onclick="alert('Demo: Chức năng nộp hồ sơ trực tuyến sẽ tích hợp ở bản chính thức.')">Nộp hồ sơ trực tuyến</button>
      </article>`
    )
    .join('');
}

function renderDocuments() {
  const body = document.getElementById('docRows');
  const filter = document.getElementById('docType');
  if (!body) return;

  const docs = window.DEMO_DATA.documents;
  const draw = (type) => {
    const list = type && type !== 'all' ? docs.filter((d) => d.type === type) : docs;
    body.innerHTML = list
      .map(
        (d) => `
      <tr>
        <td>${d.no}</td>
        <td>${d.title}</td>
        <td>${d.type}</td>
        <td>${d.date}</td>
      </tr>`
      )
      .join('');
  };

  draw('all');
  if (filter) filter.addEventListener('change', (e) => draw(e.target.value));
}

function renderFaqs() {
  const wrap = document.getElementById('faqList');
  if (!wrap) return;
  wrap.innerHTML = window.DEMO_DATA.faqs
    .map(
      (f, idx) => `
      <details ${idx === 0 ? 'open' : ''} class="page-block">
        <summary><strong>${f.q}</strong></summary>
        <p>${f.a}</p>
      </details>`
    )
    .join('');
}

function setupContactForm() {
  const form = document.getElementById('contactForm');
  const msg = document.getElementById('contactMsg');
  if (!form || !msg) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    msg.textContent = 'Đã gửi phản ánh thành công (demo). Chúng tôi sẽ phản hồi trong 1-2 ngày làm việc.';
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setActiveMenu();
  setupMobileMenu();
  renderHome();
  renderProcedures();
  renderDossierLookup();
  renderServicesPage();
  renderDocuments();
  renderFaqs();
  setupContactForm();
});