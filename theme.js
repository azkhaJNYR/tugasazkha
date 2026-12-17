const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

// Cek tema terakhir yang disimpan saat halaman dibuka
if (localStorage.getItem('tema') === 'terang') {
  body.classList.add('light-mode');
  if (toggleBtn) toggleBtn.textContent = '⏾';
}

// Saat tombol diklik
if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    body.classList.toggle('light-mode');

    if (body.classList.contains('light-mode')) {
      localStorage.setItem('tema', 'terang');
      toggleBtn.textContent = '⏾';
    } else {
      localStorage.setItem('tema', 'gelap');
      toggleBtn.textContent = '☀';
    }
  });
}