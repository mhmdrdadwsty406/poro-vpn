(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})(),((e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports))((()=>{document.querySelector(`#app`).innerHTML=`
  <main>
    <h1>Poro VPN</h1>
    <p>اتصال امن و مدیریت سرورها</p>
    <div class="status">وضعیت: قطع</div>
    <button id="connect">اتصال</button>
    <button id="import">افزودن کانفیگ</button>
    <input id="configs" type="file" accept=".txt" hidden>
    <p id="message">هنوز سروری اضافه نشده است.</p>
  </main>
`,document.querySelector(`#import`).onclick=()=>document.querySelector(`#configs`).click(),document.querySelector(`#configs`).onchange=e=>{document.querySelector(`#message`).textContent=e.target.files.length?`فایل انتخاب شد.`:`فایلی انتخاب نشد.`},document.querySelector(`#connect`).onclick=()=>{alert(`موتور اتصال VPN هنوز نصب نشده است.`)}}))();