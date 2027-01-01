import './style.css';

document.querySelector('#app').innerHTML = `
  <main>
    <h1>Poro VPN</h1>
    <p>اتصال امن و مدیریت سرورها</p>
    <div class="status">وضعیت: قطع</div>
    <button id="connect">اتصال</button>
    <button id="import">افزودن کانفیگ</button>
    <input id="configs" type="file" accept=".txt" hidden>
    <p id="message">هنوز سروری اضافه نشده است.</p>
  </main>
`;

document.querySelector('#import').onclick = () =>
  document.querySelector('#configs').click();

document.querySelector('#configs').onchange = (e) => {
  document.querySelector('#message').textContent =
    e.target.files.length ? 'فایل انتخاب شد.' : 'فایلی انتخاب نشد.';
};

document.querySelector('#connect').onclick = () => {
  alert('موتور اتصال VPN هنوز نصب نشده است.');
};
