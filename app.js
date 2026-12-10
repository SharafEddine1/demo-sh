const agency = { whatsapp: '212706016411', address: '' };
const fleet = [
  {
    "id": "logan",
    "name": "Dacia Logan NV 2024",
    "price": null,
    "type": "اقتصادية",
    "count": 3
  },
  {
    "id": "clio",
    "name": "Renault Clio 5 2025",
    "price": null,
    "type": "مدمجة",
    "count": 3,
    "gear": "مانيويل أو أوتوماتيك"
  },
  {
    "id": "jogger",
    "name": "Dacia Jogger",
    "price": 350,
    "type": "عائلية",
    "count": 4,
    "gear": "مانيويل",
    "seats": 7
  },
  {
    "id": "duster-2025",
    "name": "Dacia Duster 2025",
    "price": 400,
    "type": "SUV",
    "count": 2,
    "gear": "أوتوماتيك"
  },
  {
    "id": "macan",
    "name": "Porsche Macan 2025",
    "price": 2000,
    "type": "SUV",
    "count": 5
  },
  {
    "id": "evoque-2025",
    "name": "Range Rover Evoque R-Dynamic 2025",
    "price": 1200,
    "type": "SUV",
    "count": 6,
    "gear": null,
    "seats": null,
    "feature": "كاميرا 360°"
  },
  {
    "id": "range-rover-sport",
    "name": "Range Rover Sport",
    "price": null,
    "type": "SUV",
    "count": 6
  },
  {
    "id": "trafic",
    "name": "Renault Trafic",
    "price": 800,
    "type": "عائلية",
    "count": 5,
    "gear": "مانيويل",
    "seats": 9
  },
  {
    "id": "q3",
    "name": "Audi Q3 S line",
    "price": 1200,
    "type": "SUV",
    "count": 5
  },
  {
    "id": "evoque-2024",
    "name": "Range Rover Evoque R-Dynamic 2024",
    "price": null,
    "type": "SUV",
    "count": 6
  },
  {
    "id": "a3",
    "name": "Audi A3 S line 2025",
    "price": null,
    "type": "مدمجة",
    "count": 4
  },
  {
    "id": "tucson",
    "name": "Hyundai Tucson 2023",
    "price": null,
    "type": "SUV",
    "count": 3
  },
  {
    "id": "q3-2025",
    "name": "Audi Q3 S line 2025",
    "price": null,
    "type": "SUV",
    "count": 6
  },
  {
    "id": "touareg",
    "name": "Volkswagen Touareg 2025",
    "price": null,
    "type": "SUV",
    "count": 6
  },
  {
    "id": "golf",
    "name": "Volkswagen Golf 8.5 Style 2025",
    "price": null,
    "type": "مدمجة",
    "count": 3
  },
  {
    "id": "classe-a",
    "name": "Mercedes-Benz Classe A 2025",
    "price": null,
    "type": "مدمجة",
    "count": 4
  },
  {
    "id": "t-roc",
    "name": "Volkswagen T-Roc 2025",
    "price": null,
    "type": "SUV",
    "count": 4
  },
  {
    "id": "duster-2022",
    "name": "Dacia Duster 2022",
    "price": null,
    "type": "SUV",
    "count": 4,
    "gear": "أوتوماتيك"
  }
];
const paths = {
 instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.6h.01"/>',
 wheel:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="m4 9 6 2m10-2-6 2m-2 3v7"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 chat:'<path d="M20 11.5a8 8 0 0 1-8 8 9 9 0 0 1-3.8-.9L4 20l1.3-4.3A8 8 0 1 1 20 11.5Z"/><path d="M9 8c0 4 3 6 6 6"/>',
 pin:'<path d="M20 10c0 5-8 10-8 10s-8-5-8-10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2"/>',
 date:'<rect x="4" y="6" width="16" height="14" rx="2"/><path d="M4 10h16M8 3v5m8-5v5"/>',
 search:'<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/>',
 fuel:'<path d="M4 21V4h10v17M4 10h10m0 3h3v4a2 2 0 0 0 4 0v-6l-3-4M2 21h14"/>',
 users:'<circle cx="10" cy="8" r="3"/><path d="M4 20v-2a6 6 0 0 1 12 0v2m1-15a3 3 0 0 1 0 6m1 3c2 0 3 2 3 4v2"/>',
 check:'<path d="m5 12 4 4L19 6"/>',
 shield:'<path d="M12 22s7-3 7-9V5l-7-3-7 3v8c0 6 7 9 7 9Z"/><path d="m9 12 2 2 4-4"/>',
 phone:'<path d="M7 3H4c-1 9 8 18 16 17v-4l-5-2-2 2c-3-1-5-3-6-6l2-2Z"/>'
};
const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
const main = document.querySelector('main');
const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
const languagePicker = document.querySelector("#language");
const locales = { ar: "ar-MA", fr: "fr-FR", en: "en-GB" };
const languageStorageKey = "demo-sh-language";
let language = "ar";
try {
  const savedLanguage = localStorage.getItem(languageStorageKey);
  if (Object.hasOwn(locales, savedLanguage)) language = savedLanguage;
} catch { /* The picker also works when storage is unavailable. */ }

function t(text) {
  const index = language === "en" ? 0 : 1;
  return language === "ar" ? text : translations[text]?.[index] ?? text;
}
function applyLanguage() {
  document.documentElement.lang = language === "ar" ? "ary" : language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  languagePicker.value = language;
  languagePicker.setAttribute("aria-label", t("اللغة"));
  document.querySelectorAll("[data-text]").forEach(el => el.textContent = t(el.dataset.text));
  menu.setAttribute("aria-label", t("القائمة"));
  nav.setAttribute("aria-label", t("القائمة الرئيسية"));
  document.querySelector(".top .brand").setAttribute("aria-label", t("Demo SH، الرئيسية"));
  document.title = "Demo SH | " + t("كراء السيارات فمراكش");
  document.querySelector('meta[name="description"]').content = t("شوف سيارات الكراء فمراكش، قارن الأثمنة وسول على التوفر فواتساب.");
}
languagePicker.onchange = () => {
  const form = main.querySelector("form");
  if (form?.checkValidity()) {
    saveDates(form);
    if (form.elements.city) trip.city = form.elements.city.value;
  }
  language = languagePicker.value;
  try { localStorage.setItem(languageStorageKey, language); } catch {}
  applyLanguage();
  render();
};
menu.onclick = () => menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
function localDate(offset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return [date.getFullYear(), date.getMonth()+1, date.getDate()].map(n => String(n).padStart(2,'0')).join('-');
}
function nextDay(value) {
  const date = new Date(value + 'T00:00:00Z');
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0,10);
}
const trip = { city:'مراكش', pickup:localDate(), dropoff:localDate(1), searched:false };
const locations = ['مراكش','مطار مراكش المنارة','الفندق فمراكش'];
const filter = { type:'', price:'', max:'' };
const dates = () => `<label class="field"><span>${icon('date')} ${t("تاريخ الاستلام")}</span><input required type="date" name="pickup" min="${localDate()}" value="${trip.pickup}"></label>
<label class="field"><span>${icon('date')} ${t("تاريخ الإرجاع")}</span><input required type="date" name="dropoff" min="${nextDay(trip.pickup)}" value="${trip.dropoff}"></label>`;
const search = () => `<form class="search" id="search"><label class="field"><span>${icon('pin')} ${t("مدينة أو مكان الاستلام")}</span><select name="city">${locations.map(city => `<option value="${city}" ${trip.city === city ? 'selected' : ''}>${t(city)}</option>`).join('')}</select></label>${dates()}<button class="button">${icon('search')} ${t("قلب على سيارة")}</button></form>`;
const price = car => car.price === null ? `<span class="price">${t("الثمن عند الطلب")}</span>` : `<span class="price"><b>${car.price}</b> ${t("د.م.")} <small>${t("/ اليوم")}</small></span>`;
const specs = car => {
  const details = [car.seats && car.seats + ' ' + t("مقاعد"), car.gear && t(car.gear), car.feature && t(car.feature)].filter(Boolean);
  return details.length ? `<p class="specs">${details.join(' · ')}</p>` : '';
};
const whatsButton = id => `<button class="button wa" type="button" data-whatsapp="${id}">${icon('chat')} ${t("سول عليها فواتساب")}</button>`;
const photo = (car, angle = 0) => `assets/${car.id}-${angle}.jpg`;
const card = car => `<article class="card"><a class="car-photo" href="#car/${car.id}" aria-label="${t("تفاصيل")} ${car.name}"><img src="${photo(car)}" alt="${car.name}" loading="lazy" width="500" height="300">${car.type ? `<span class="tag">${t(car.type)}</span>` : ''}</a><div class="card-body"><div class="car-head"><h3 dir="ltr">${car.name}</h3>${price(car)}</div>${specs(car)}<div class="card-actions">${whatsButton(car.id)}<a class="outline" href="#car/${car.id}">${t("التفاصيل")}</a></div></div></article>`;
function home() {
  return `<section class="hero"><div class="wrap hero-copy"><span class="eyebrow">${icon('pin')} ${t("مراكش، المغرب")}</span><h1>${t("كرّي طوموبيلك")}<br><span>${t("بسهولة فمراكش")}</span></h1><p>${t("كراء السيارات بمدينة مراكش. أحسن العروض بأثمنة ابتداءً من 300 درهم.")}</p></div></section>
  <div class="wrap search-wrap">${search()}</div>
  <section class="wrap section"><div class="section-head"><div><span class="eyebrow">${t("أسطول Demo SH")}</span><h2>${t("سيارات مميزة")}</h2><p>${t("قارن الثمن والمواصفات واختار اللي تناسبك.")}</p></div><a class="outline" href="#cars">${t("شوف السيارات كاملة")}</a></div><div class="grid">${fleet.slice(0,6).map(card).join('')}</div></section>
  <section class="feature-zone"><div class="wrap section"><div class="section-head"><h2>${t("علاش تختار Demo SH؟")}</h2></div><div class="grid">
  <article class="feature"><i>${icon('check')}</i><h3>${t("الثمن واضح")}</h3><p>${t("شوف ثمن النهار ولا سول عليه فواتساب.")}</p></article>
  <article class="feature"><i>${icon('pin')}</i><h3>${t("اختار مكان الاستلام")}</h3><p>${t("التوصيل لمطار مراكش المنارة والفندق.")}</p></article>
  <article class="feature"><i>${icon('chat')}</i><h3>${t("طلب ساهل")}</h3><p>${t("وجد رسالة فيها السيارة والتواريخ اللي اخترتي.")}</p></article>
  </div></div></section>`;
}
function cars() {
  return `<section class="wrap page"><span class="eyebrow">${t("أسطول Demo SH")}</span><h1>${t("السيارات")}</h1><p class="intro">${t("التوفر والثمن النهائي كيتأكدو مع الوكالة.")}</p>${search()}
  <div class="filter"><label class="field"><span>${t("نوع السيارة")}</span><select id="type"><option value="">${t("جميع الأنواع")}</option>${[...new Set(fleet.map(car => car.type).filter(Boolean))].map(type => `<option value="${type}" ${type === filter.type ? 'selected' : ''}>${t(type)}</option>`).join('')}</select></label>
  <label class="field"><span>${t("ترتيب حسب الثمن")}</span><select id="price"><option value="">${t("الترتيب العادي")}</option><option value="asc" ${filter.price === 'asc' ? 'selected' : ''}>${t("من الأرخص للأغلى")}</option><option value="desc" ${filter.price === 'desc' ? 'selected' : ''}>${t("من الأغلى للأرخص")}</option></select></label><label class="field"><span>${t("أقصى ثمن فاليوم")}</span><select id="max"><option value="">${t("بلا حد")}</option>${[350,400,800,1200,2000].map(max => `<option value="${max}" ${String(max) === filter.max ? 'selected' : ''}>${max} ${t("د.م.")}</option>`).join('')}</select></label></div>
  <p id="results" class="results" aria-live="polite"></p><div class="grid" id="fleet"></div></section>`;
}
function updateFleet() {
  const cars = fleet.filter(car => (!filter.type || car.type === filter.type) && (!filter.max || (car.price !== null && car.price <= Number(filter.max))));
  if (filter.price) cars.sort((a,b) => a.price === null || b.price === null ? Number(a.price === null) - Number(b.price === null) : filter.price === 'asc' ? a.price-b.price : b.price-a.price);
  document.querySelector('#results').textContent = resultLabel(cars.length);
  document.querySelector('#fleet').innerHTML = cars.map(card).join('') || `<p class="surface empty">${t("ما كاينة حتى سيارة بهاد التصفية.")}</p>`;
}
function detail(car) {
  return `<section class="wrap page"><a class="back" href="#cars">${t("رجع للسيارات")}</a><div class="detail-layout">
  <div class="gallery"><img id="gallery-main" src="${photo(car)}" alt="${car.name}"><div class="thumbs">${Array.from({length:car.count}, (_, i) => `<button type="button" data-photo="${photo(car,i)}" data-alt="${car.name} · ${t("صورة")} ${i+1}" aria-label="${t("صورة")} ${i+1}" aria-pressed="${i===0}"><img src="${photo(car,i)}" alt="" loading="lazy"></button>`).join('')}</div></div>
  <div class="surface detail-panel"><span class="eyebrow">${t(car.type)}</span><h1><bdi>${car.name}</bdi></h1>${price(car)}${specs(car)}<p class="muted">${t("تأكّد مع الوكالة من التوفر، مبلغ الضمان وشروط التأمين قبل الطلب.")}</p><a class="back" href="#terms">${t("شوف الشروط والوثائق")}</a>
  <form id="request"><div class="dates">${dates()}</div><p class="muted">${t("مكان الاستلام المختار:")} ${t(trip.city)}</p><button class="button wa" data-whatsapp="${car.id}">${icon('chat')} ${t("سول عليها فواتساب")}</button></form></div></div></section>`;
}
const faq = [
 ['شحال خاص يكون عمري باش نكري؟','السن الأدنى ومدة رخصة السياقة كيختلفو حسب الوكالة وفئة السيارة. تأكّد منهم قبل الطلب.'],
 ['شنو داخل فالتأمين؟','سول الوكالة على التغطية والاستثناءات ومبلغ التحمل.'],
 ['واش كاين التوصيل للمطار؟','تقدر تختار مطار مراكش المنارة فالبحث. الوكالة كتأكد ليك واش التوصيل متاح، وفين يكون اللقاء وشحال كيكلف.'],
 ['شنو الوثائق اللي نوجد؟','وجد رخصة سياقة صالحة وبطاقة التعريف أو جواز السفر. سول الوكالة على الوثائق الإضافية والضمان قبل الاستلام.']
];
const terms = () => `<section class="wrap page"><h1>${t("الشروط والأسئلة")}</h1><p class="intro">${t("شروط الكراء النهائية خاصها تتأكد مع الوكالة.")}</p><div class="faq">${faq.map(([q,a]) => `<details class="surface"><summary>${t(q)}</summary><p>${t(a)}</p></details>`).join('')}</div></section>`;
const contact = () => `<section class="wrap page"><h1>${t("اتصل بنا")}</h1><p class="intro">${t("معلومات التواصل والاستلام فمراكش.")}</p><div class="grid contact-grid">
<div class="surface contact-tile"><i>${icon('chat')}</i><h2>${t("واتساب")}</h2>${agency.whatsapp ? `<a class="back" href="https://wa.me/${agency.whatsapp}" target="_blank" rel="noopener" dir="ltr">+212 706 016 411</a>` : `<p>${t("رقم واتساب ديال الوكالة مازال ما تضَافش.")}</p>`}</div>
<div class="surface contact-tile"><i>${icon('pin')}</i><h2>${t("التوصيل")}</h2><p>${t("التوصيل لمطار مراكش المنارة والفندق.")}</p></div>
<div class="surface contact-tile"><i>${icon('pin')}</i><h2>${t("العنوان")}</h2><p>${agency.address || t("مراكش · عنوان المكتب مازال ما تضَافش.")}</p></div></div>
<h2>${agency.address ? t("خريطة الوكالة") : t("خريطة مراكش")}</h2><iframe class="map" title="${t("الخريطة")}" loading="lazy" src="https://maps.google.com/maps?q=${encodeURIComponent(agency.address || 'Marrakech, Morocco')}&output=embed"></iframe></section>`;

function formatDate(value) {
  return new Intl.DateTimeFormat(locales[language], { dateStyle: "medium", timeZone: "UTC" }).format(new Date(value + "T00:00:00Z"));
}
function resultLabel(count) {
  const city = t(trip.city);
  const pickup = formatDate(trip.pickup);
  const dropoff = formatDate(trip.dropoff);
  const copy = {
    ar: [`${count} سيارات فالعرض`, `${city} · من ${pickup} حتى ${dropoff}`],
    en: [`${count} ${count === 1 ? "car" : "cars"} listed`, `${city} · ${pickup} to ${dropoff}`],
    fr: [`${count} ${count > 1 ? "voitures affichées" : "voiture affichée"}`, `${city} · du ${pickup} au ${dropoff}`]
  };
  return trip.searched ? copy[language].join(" · ") : copy[language][0];
}
function whatsappMessage(car) {
  const city = t(trip.city);
  const pickup = formatDate(trip.pickup);
  const dropoff = formatDate(trip.dropoff);
  const messages = {
    ar: `سلام، بغيت نسول على ${car.name}. مكان الاستلام: ${city}. تاريخ الاستلام: ${pickup}. تاريخ الإرجاع: ${dropoff}. واش متوفرة وشحال الثمن النهائي؟`,
    en: `Hi, I’m interested in the ${car.name}. Pick-up location: ${city}. Pick-up date: ${pickup}. Return date: ${dropoff}. Is it available, and what’s the final price?`,
    fr: `Bonjour, je suis intéressé par la ${car.name}. Lieu de départ : ${city}. Date de départ : ${pickup}. Date de retour : ${dropoff}. Est-elle disponible et quel est le prix final ?`
  };
  return messages[language];
}

function saveDates(form) {
  const {pickup,dropoff} = form.elements;
  trip.pickup = pickup.value;
  trip.dropoff = dropoff.value;
}
function openWhatsApp(id) {
  const car = fleet.find(item => item.id === id);
  const message = whatsappMessage(car);
  if (agency.whatsapp) {
    window.open('https://wa.me/' + agency.whatsapp + '?text=' + encodeURIComponent(({ar:"طلب تجريبي · Demo SH\n",en:"Demo enquiry · Demo SH\n",fr:"Demande de démonstration · Demo SH\n"})[language] + message),'_blank','noopener');
    return;
  }
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-label', t("رسالة واتساب"));
  dialog.innerHTML = `<h2>${t("رسالة واتساب")}</h2><p>${t("رقم الوكالة مازال ما تضَافش. تقدر تنسخ الرسالة الجاهزة.")}</p><textarea readonly rows="4" aria-label="${t("الرسالة الجاهزة")}"></textarea><form method="dialog"><button type="button" class="button wa">${t("نسخ الرسالة")}</button><button class="outline">${t("سدّ")}</button></form>`;
  dialog.querySelector('textarea').value = message;
  dialog.querySelector('[type=button]').onclick = async event => {
    try {
      await navigator.clipboard.writeText(message);
      event.target.textContent = t("تنسخات الرسالة");
    } catch {
      dialog.querySelector('textarea').select();
    }
  };
  dialog.addEventListener('close', () => dialog.remove());
  document.body.append(dialog);
  dialog.showModal();
}
function render() {
  const [route, id] = (location.hash.slice(1) || 'home').split('/');
  const car = fleet.find(item => item.id === id);
  const pages = { home, cars, terms, contact };
  const current = route === 'car' && car ? 'cars' : Object.hasOwn(pages, route) ? route : 'home';
  nav.querySelectorAll('a').forEach(link => {
    if (link.hash === '#' + current) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
  main.innerHTML = route === 'car' && car ? detail(car) : pages[current]();
  if (route === 'cars') {
    updateFleet();
    document.querySelector('#max').onchange = event => { filter.max = event.target.value; updateFleet(); };
    document.querySelector('#type').onchange = event => { filter.type = event.target.value; updateFleet(); };
    document.querySelector('#price').onchange = event => { filter.price = event.target.value; updateFleet(); };
  }
  const form = main.querySelector('form');
  if (form) {
    const {pickup,dropoff} = form.elements;
    pickup.onchange = () => {
      if (!pickup.value) return;
      dropoff.min = nextDay(pickup.value);
      if (dropoff.value < dropoff.min) dropoff.value = dropoff.min;
    };
    form.onsubmit = event => {
      event.preventDefault();
      saveDates(form);
      if (form.id === 'request') {
        openWhatsApp(car.id);
        return;
      }
      trip.city = form.elements.city.value;
      trip.searched = true;
      if (location.hash === '#cars') updateFleet();
      else location.hash = 'cars';
    };
  }
}
main.addEventListener('click', event => {
  const detailLink = event.target.closest('a[href^="#car/"]');
  if (detailLink) {
    const searchForm = main.querySelector('#search');
    if (searchForm?.checkValidity()) {
      saveDates(searchForm);
      trip.city = searchForm.elements.city.value;
    }
  }
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.whatsapp && button.type === 'button') {
    const searchForm = document.querySelector('#search');
    if (searchForm) {
      if (!searchForm.reportValidity()) return;
      saveDates(searchForm);
      trip.city = searchForm.elements.city.value;
    }
    openWhatsApp(button.dataset.whatsapp);
  }
  if (button.dataset.photo) {
    const image = document.querySelector('#gallery-main');
    image.src = button.dataset.photo;
    image.alt = button.dataset.alt;
    document.querySelectorAll('[data-photo]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  }
});
window.addEventListener('hashchange', () => { render(); window.scrollTo(0,0); });
applyLanguage();
render();

/* A quote is indicative until the agency confirms availability and terms. */
{
  const quoteCopy = {
    ar: ['الثمن التقديري', 'أيام', 'الوكالة كتأكد التوفر والثمن النهائي.', 'مبلغ الضمان', 'التأمين', 'الكيلومترات والتوصيل', 'خاص التأكيد مع الوكالة', 'التغطية ومبلغ التحمل خاصهم التأكيد.', 'نقطة اللقاء فمطار المنارة ومصاريف التوصيل كتأكدهم الوكالة.', 'رقم الرحلة (اختياري)', 'رقم الرحلة'],
    fr: ['Total estimé', 'jours', 'L’agence confirme la disponibilité et le prix final.', 'Caution', 'Assurance', 'Kilométrage et livraison', 'À confirmer auprès de l’agence', 'Couverture et franchise à confirmer.', 'L’agence confirme le point de rendez-vous à Marrakech-Ménara et les frais de livraison.', 'Numéro de vol (facultatif)', 'Numéro de vol'],
    en: ['Estimated total', 'days', 'The agency confirms availability and the final price.', 'Security deposit', 'Insurance', 'Mileage and delivery', 'Confirm with the agency', 'Confirm coverage and excess.', 'The agency confirms the Marrakech Menara Airport meeting point and any delivery fee.', 'Flight number (optional)', 'Flight number']
  };
  let flightNumber = '';
  const rentalDays = (pickup, dropoff) => (Date.parse(dropoff) - Date.parse(pickup)) / 86400000;
  function estimate(car, pickup, dropoff) {
    const count = rentalDays(pickup, dropoff);
    if (car.price === null || !Number.isSafeInteger(count) || count < 1) return '';
    const [title, plural] = quoteCopy[language];
    const days = count === 1 ? {ar:'نهار',fr:'jour',en:'day'}[language] : plural;
    const format = new Intl.NumberFormat(locales[language]);
    return `${title} · ${format.format(car.price * count)} ${t("د.م.")} (${count} ${days})`;
  }
  const originalDetail = detail;
  const originalMessage = whatsappMessage;
  const originalRender = render;
  const originalResultLabel = resultLabel;

  detail = car => originalDetail(car).replace(
    '<form id="request"><div class="dates">',
    `<div class="surface" style="background:var(--paper)">
      <p><strong>${quoteCopy[language][3]}</strong> · ${quoteCopy[language][6]}</p>
      <p><strong>${quoteCopy[language][4]}</strong> · ${quoteCopy[language][6]}</p>
      <p><strong>${quoteCopy[language][5]}</strong> · ${quoteCopy[language][6]}</p>
    </div><form id="request"><div class="dates">`
  ).replace(
    '<button class="button wa" data-whatsapp=',
    `<p id="detail-estimate" class="included" aria-live="polite"></p>
    <p class="muted">${quoteCopy[language][2]}</p>
    <button class="button wa" data-whatsapp=`
  );

  resultLabel = count => originalResultLabel(count) +
    (trip.searched ? ` · ${quoteCopy[language][2]}` : '');

  whatsappMessage = car => {
    const flight = trip.city === locations[1] && flightNumber ? `\n${quoteCopy[language][10]}: ${flightNumber}` : '';
    const total = estimate(car, trip.pickup, trip.dropoff);
    return `${originalMessage(car)}${total ? `\n${total}` : ''}${flight}`;
  };

  function addAirportFields(form) {
    const copy = quoteCopy[language];
    const label = document.createElement('label');
    label.className = 'field';
    label.style.gridColumn = '1 / -1';
    label.innerHTML = `<span>${copy[9]}</span><input name="flight" dir="ltr" maxlength="16" placeholder="AT 402"><small class="muted">${copy[8]}</small>`;
    form.append(label);
    const input = form.elements.flight;
    input.value = flightNumber;
    input.addEventListener('input', () => {
      flightNumber = input.value.trim().replace(/[^a-z0-9 -]/gi, '').toUpperCase();
    });
    function showAirportFields() {
      label.style.display = (form.elements.city?.value ?? trip.city) === locations[1] ? '' : 'none';
    }
    form.elements.city?.addEventListener('change', showAirportFields);
    showAirportFields();
  }

  function addTripDetails() {
    const form = main.querySelector('#search, #request');
    if (!form) return;
    addAirportFields(form);
    const total = form.querySelector('#detail-estimate');
    if (!total) return;
    const car = fleet.find(item => item.id === form.querySelector('[data-whatsapp]').dataset.whatsapp);
    const update = () => {
      const {pickup, dropoff} = form.elements;
      total.textContent = estimate(car, pickup.value, dropoff.value);
    };
    form.addEventListener('input', update);
    form.addEventListener('change', update);
    update();
  }

  const originalUpdateFleet = updateFleet;
  updateFleet = function () {
    originalUpdateFleet();
    if (!trip.searched) return;
    for (const item of main.querySelectorAll('#fleet .card')) {
      const id = item.querySelector('[data-whatsapp]').dataset.whatsapp;
      const car = fleet.find(entry => entry.id === id);
      const line = document.createElement('p');
      line.className = 'included';
      line.textContent = estimate(car, trip.pickup, trip.dropoff);
      if (!line.textContent) continue;
      item.querySelector('.card-actions').before(line);
    }
  };

  render = function () {
    originalRender();
    addTripDetails();
  };
  render();
}

