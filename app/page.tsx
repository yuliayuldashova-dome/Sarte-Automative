 "use client";

import { useMemo, useState } from "react";
import {
  ArrowRight, ArrowUpRight, BadgeCheck, CalendarDays, CarFront, Check,
  ChevronDown, Clock3, Gauge, Instagram, MapPin, Menu, Phone, Search,
  ShieldCheck, Sparkles, Wrench, X, Droplets, Building2, MessageCircle
} from "lucide-react";

type Lang = "uz" | "ru";

const copy = {
  uz: {
    nav: ["Bosh sahifa", "Xizmatlar", "Avtomobillar", "Showroom", "Biz haqimizda", "Aloqa"],
    eyebrow: "AVTOMOBILGA OID BARCHA XIZMATLAR",
    heroTitle: "Har bir yo‘lga\nishonch bilan.",
    heroText: "Avtoservis, avtomobil savdosi, showroom va parvarish xizmatlari — barchasi bir manzilda.",
    explore: "Xizmatlarni ko‘rish", cars: "Avtomobillarni ko‘rish",
    trust: ["Sifatli xizmat", "Shaffof yondashuv", "Qulay yechimlar"],
    servicesLabel: "BIZNING YO‘NALISHLAR", servicesTitle: "Avtomobilingiz uchun\nmukammal yechim.",
    servicesText: "Kundalik parvarishdan tortib, avtomobil tanlash va texnik xizmatgacha.",
    serviceNames: ["Avtoservis", "Moyka & detailing", "Avtomobil savdosi", "Showroom"],
    serviceDescs: [
      "Diagnostika, moy almashtirish, dvigatel, tormoz va yurish qismi ta’miri.",
      "Kompleks yuvish, salon tozalash, polirovka va keramika qoplama.",
      "Turli rusumdagi avtomobillarni ko‘rish, tanlash va sotuvga qo‘yish.",
      "Tanlangan avtomobillarni qulay muhitda ko‘rish va test-drayvga yozilish."
    ],
    details: "Batafsil", inventory: "SARTE TANLOVI", inventoryTitle: "Siz izlagan avtomobil shu yerda.",
    inventoryText: "Narxlar O‘zbekiston bozoridagi ochiq manbalar asosida taxminiy ko‘rsatildi. Yil, komplektatsiya, probeg va holatga qarab o‘zgaradi.",
    allCars: "Barcha avtomobillar", year: "Yil", mileage: "Yurgan masofa", transmission: "Uzatma",
    showroomLabel: "SARTE SHOWROOM", showroomTitle: "Avtomobil tanlash — yangi taassurot.",
    showroomText: "O‘zingizga mos avtomobilni ko‘ring, solishtiring va mutaxassislarimiz bilan maslahat qiling.",
    bookVisit: "Tashrifga yozilish", aboutLabel: "SARTE AUTOMOTIVE HAQIDA",
    aboutTitle: "Bir brend. Barcha avtomobil xizmatlari.",
    aboutText: "Sarte Automotive — avtomobil egalari, xaridorlar va sotuvchilarni yagona ekotizimda birlashtirishga qaratilgan loyiha. Maqsadimiz — avtomobil bilan bog‘liq jarayonlarni qulay, tushunarli va ishonchli qilish.",
    values: ["Mijozga e’tibor", "Sifat va mas’uliyat", "Ochiq muloqot"],
    founderLabel: "ASOSCHI", founderTitle: "Sardor Qulahmadov",
    founderRole: "SARTE AUTOMOTIVE asoschisi",
    founderText: "DTPI institutini tamomlagan. Sarte Automotive orqali avtomobil xizmatlari, savdo va showroom yo‘nalishlarini birlashtirgan zamonaviy ekotizimni rivojlantirishni maqsad qilgan.",
    founderQuote: "Bizning maqsadimiz — avtomobil bilan bog‘liq har bir tajribani osonroq va ishonchliroq qilish.",
    contactLabel: "BOG‘LANISH", contactTitle: "Avtomobilingiz haqida\nsuhbatlashamiz.",
    contactText: "Savolingiz yoki xizmat bo‘yicha so‘rovingiz bormi? Biz bilan bog‘laning.",
    phone: "Telefon raqami", address: "Manzil", hours: "Ish vaqti",
    phoneValue: "+998 XX XXX XX XX", addressValue: "Manzil keyinroq kiritiladi", hoursValue: "Har kuni · 09:00–20:00",
    name: "Ismingiz", number: "Telefon raqamingiz", choose: "Xizmat turini tanlang",
    message: "Izoh (ixtiyoriy)", send: "So‘rov yuborish", sent: "So‘rovingiz qabul qilindi! Tez orada siz bilan bog‘lanamiz.",
    footer: "Avtomobilga oid barcha xizmatlar — bir manzilda.", rights: "Barcha huquqlar himoyalangan.",
    book: "Navbatga yozilish", sell: "Avtomobilingizni sotuvga qo‘ying"
  },
  ru: {
    nav: ["Главная", "Услуги", "Автомобили", "Шоурум", "О компании", "Контакты"],
    eyebrow: "ВСЁ ДЛЯ ВАШЕГО АВТОМОБИЛЯ",
    heroTitle: "Уверенность\nна каждой дороге.",
    heroText: "Автосервис, продажа автомобилей, шоурум и уход — всё в одном месте.",
    explore: "Наши услуги", cars: "Смотреть автомобили",
    trust: ["Качественный сервис", "Прозрачный подход", "Удобные решения"],
    servicesLabel: "НАШИ НАПРАВЛЕНИЯ", servicesTitle: "Комплексный подход\nк вашему автомобилю.",
    servicesText: "От ежедневного ухода до выбора автомобиля и технического обслуживания.",
    serviceNames: ["Автосервис", "Мойка & детейлинг", "Продажа автомобилей", "Шоурум"],
    serviceDescs: [
      "Диагностика, замена масла, ремонт двигателя, тормозной системы и ходовой.",
      "Комплексная мойка, чистка салона, полировка и керамическое покрытие.",
      "Выбор, просмотр и размещение автомобилей разных марок на продажу.",
      "Просмотр автомобилей в комфортной обстановке и запись на тест-драйв."
    ],
    details: "Подробнее", inventory: "ВЫБОР SARTE", inventoryTitle: "Автомобиль, который вы ищете.",
    inventoryText: "Цены указаны ориентировочно по открытым источникам рынка Узбекистана. Зависят от года, комплектации, пробега и состояния.",
    allCars: "Все автомобили", year: "Год", mileage: "Пробег", transmission: "Коробка",
    showroomLabel: "SARTE SHOWROOM", showroomTitle: "Выбор автомобиля — новые впечатления.",
    showroomText: "Посмотрите подходящие автомобили, сравните их и получите консультацию специалистов.",
    bookVisit: "Записаться на визит", aboutLabel: "О SARTE AUTOMOTIVE",
    aboutTitle: "Один бренд. Все автомобильные услуги.",
    aboutText: "Sarte Automotive — проект, объединяющий владельцев автомобилей, покупателей и продавцов в единую экосистему. Наша цель — сделать все процессы, связанные с автомобилями, удобными, понятными и надёжными.",
    values: ["Внимание к клиенту", "Качество и ответственность", "Открытое общение"],
    founderLabel: "ОСНОВАТЕЛЬ", founderTitle: "Сардор Кулахмадов",
    founderRole: "Основатель SARTE AUTOMOTIVE",
    founderText: "Окончил институт DTPI. Его цель — развивать современную автомобильную экосистему, объединяющую сервис, продажу автомобилей и шоурум под одним брендом.",
    founderQuote: "Наша цель — сделать каждый опыт взаимодействия с автомобилем проще и надёжнее.",
    contactLabel: "СВЯЗАТЬСЯ С НАМИ", contactTitle: "Давайте обсудим\nваш автомобиль.",
    contactText: "Есть вопрос или нужна услуга? Свяжитесь с нами.",
    phone: "Телефон", address: "Адрес", hours: "Режим работы",
    phoneValue: "+998 XX XXX XX XX", addressValue: "Адрес будет добавлен", hoursValue: "Ежедневно · 09:00–20:00",
    name: "Ваше имя", number: "Ваш номер телефона", choose: "Выберите услугу",
    message: "Комментарий (необязательно)", send: "Отправить заявку", sent: "Заявка принята! Мы скоро свяжемся с вами.",
    footer: "Всё для вашего автомобиля — в одном месте.", rights: "Все права защищены.",
    book: "Записаться", sell: "Разместить автомобиль на продажу"
  }
};

const cars = [
  { name: "Mercedes-AMG G 63", year: "2026", km: "0 km", gear: "Avtomat", price: "$325 940", currency: "USD", img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85", tag: "LUXURY SUV" },
  { name: "BMW M4 Competition", year: "2025", km: "5 000 km", gear: "Avtomat", price: "1 454 570 000", currency: "UZS · taxminiy", img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=85", tag: "M PERFORMANCE" },
  { name: "BMW M3 Competition", year: "2025", km: "5 000 km", gear: "Avtomat", price: "1 139 410 000", currency: "UZS · o‘rtacha", img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=85", tag: "M PERFORMANCE" },
  { name: "BMW M5", year: "2025", km: "Kelishiladi", gear: "Avtomat", price: "So‘rov asosida", currency: "", img: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1000&q=85", tag: "SPORT SEDAN" },
  { name: "BMW M8 Competition", year: "2024", km: "Kelishiladi", gear: "Avtomat", price: "So‘rov asosida", currency: "", img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=85", tag: "GRAND TOURER" },
  { name: "Porsche 911", year: "2024", km: "Kelishiladi", gear: "PDK / Avtomat", price: "3 151 560 000", currency: "UZS · o‘rtacha", img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85", tag: "ICONIC SPORTS CAR" },
  { name: "Rolls-Royce Cullinan", year: "2024", km: "Kelishiladi", gear: "Avtomat", price: "So‘rov asosida", currency: "", img: "https://images.unsplash.com/photo-1631295868223-63265b40d9e4?auto=format&fit=crop&w=1000&q=85", tag: "ULTRA LUXURY" },
  { name: "Li Auto L9", year: "2025", km: "Yangi / holatiga qarab", gear: "Avtomat", price: "845 700 000", currency: "UZS · yangi narx", img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85", tag: "SMART SUV" },
  { name: "Li Auto L7", year: "2025", km: "Yangi / holatiga qarab", gear: "Avtomat", price: "636 800 000", currency: "UZS · yangi narx", img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85", tag: "SMART SUV" },
  { name: "Chevrolet Malibu XL", year: "2025", km: "Yangi", gear: "Avtomat", price: "375 000 640", currency: "UZS · yangi narx", img: "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=1000&q=85", tag: "BUSINESS SEDAN" },
  { name: "Chevrolet Cobalt", year: "2025", km: "Yangi", gear: "Avtomat / Mexanika", price: "146 100 000", currency: "UZS · yangi narx", img: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1000&q=85", tag: "POPULAR CHOICE" }
];

export default function Home() {
  const [lang, setLang] = useState<Lang>("uz");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [query, setQuery] = useState("");
  const t = copy[lang];
  const filteredCars = useMemo(() => cars.filter(c => c.name.toLowerCase().includes(query.toLowerCase())), [query]);

  const services = [
    { icon: <Wrench />, n: t.serviceNames[0], d: t.serviceDescs[0], no: "01" },
    { icon: <Droplets />, n: t.serviceNames[1], d: t.serviceDescs[1], no: "02" },
    { icon: <CarFront />, n: t.serviceNames[2], d: t.serviceDescs[2], no: "03" },
    { icon: <Building2 />, n: t.serviceNames[3], d: t.serviceDescs[3], no: "04" }
  ];

  return (
    <main>
      <div className="topline"><span><MapPin size={13}/> Uzbekistan</span><span>{lang === "uz" ? "Premium avtomobil ekotizimi" : "Премиальная автомобильная экосистема"}</span><a href="tel:+998000000000"><Phone size={13}/> +998 XX XXX XX XX</a></div>
      <header className="header">
        <a className="brand" href="#home"><span className="brand-mark">S</span><span>SARTE<small>AUTOMOTIVE</small></span></a>
        <nav className="desktop-nav">{t.nav.map((n,i)=><a key={n} href={["#home","#services","#cars","#showroom","#about","#contact"][i]}>{n}</a>)}</nav>
        <div className="header-actions">
          <div className="lang-switch"><button className={lang==="uz"?"active":""} onClick={()=>setLang("uz")}>UZ</button><span>/</span><button className={lang==="ru"?"active":""} onClick={()=>setLang("ru")}>RU</button></div>
          <a className="header-cta" href="#contact">{t.book} <ArrowUpRight size={15}/></a>
          <button className="mobile-menu" aria-label="Menu" onClick={()=>setMobileOpen(!mobileOpen)}>{mobileOpen?<X/>:<Menu/>}</button>
        </div>
      </header>
      {mobileOpen && <div className="mobile-nav">{t.nav.map((n,i)=><a onClick={()=>setMobileOpen(false)} key={n} href={["#home","#services","#cars","#showroom","#about","#contact"][i]}>{n}</a>)}</div>}

      <section className="hero" id="home">
        <div className="hero-bg"/>
        <div className="hero-shade"/>
        <div className="hero-content">
          <div className="eyebrow light"><span/> {t.eyebrow}</div>
          <h1>{t.heroTitle.split("\n").map((x,i)=><span key={i}>{x}<br/></span>)}</h1>
          <p>{t.heroText}</p>
          <div className="hero-buttons"><a className="btn-primary" href="#services">{t.explore}<ArrowRight size={17}/></a><a className="btn-outline" href="#cars">{t.cars}</a></div>
          <div className="hero-proof">{t.trust.map((x,i)=><span key={x}><Check size={14}/>{x}</span>)}</div>
        </div>
        <div className="hero-caption"><span>01 / 04</span><span>ENGINEERED FOR YOUR JOURNEY</span></div>
        <div className="vertical-label">SARTE AUTOMOTIVE · EST. 2026</div>
      </section>

      <section className="services section-pad" id="services">
        <div className="section-head"><div><div className="eyebrow"><span/>{t.servicesLabel}</div><h2>{t.servicesTitle}</h2></div><p>{t.servicesText}</p></div>
        <div className="service-grid">{services.map((s,i)=><article className="service-card" key={s.no}><div className="service-top"><span>{s.no}</span><div className="service-icon">{s.icon}</div></div><h3>{s.n}</h3><p>{s.d}</p><a href="#contact">{t.details}<ArrowUpRight size={16}/></a></article>)}</div>
      </section>

      <section className="cars-section section-pad" id="cars">
        <div className="section-head"><div><div className="eyebrow"><span/>{t.inventory}</div><h2>{t.inventoryTitle}</h2></div><p>{t.inventoryText}</p></div>
        <div className="car-toolbar"><div className="searchbox"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={lang==="uz"?"Marka yoki model bo‘yicha qidirish":"Поиск по марке или модели"}/></div><a className="text-link" href="#contact">{t.allCars}<ArrowUpRight size={16}/></a></div>
        <div className="car-grid">{filteredCars.map((c,i)=><article className="car-card" key={c.name}><div className="car-photo"><img src={c.img} alt={c.name}/><span className="car-tag">{c.tag}</span><button aria-label="View car" className="car-arrow" onClick={()=>document.getElementById("contact")?.scrollIntoView({behavior:"smooth"})}><ArrowUpRight/></button></div><div className="car-info"><h3>{c.name}</h3><div className="car-specs"><span><CalendarDays size={14}/>{c.year}</span><span><Gauge size={14}/>{c.km}</span><span><CarFront size={14}/>{c.gear}</span></div><div className="car-price">{c.price} {c.currency && <small>{c.currency}</small>}</div></div></article>)}</div>
      </section>

      <section className="showroom" id="showroom">
        <div className="showroom-image"/>
        <div className="showroom-content"><div className="eyebrow light"><span/>{t.showroomLabel}</div><h2>{t.showroomTitle}</h2><p>{t.showroomText}</p><a className="btn-primary" href="#contact">{t.bookVisit}<ArrowRight size={17}/></a></div>
      </section>

      <section className="about section-pad" id="about">
        <div className="about-copy"><div className="eyebrow"><span/>{t.aboutLabel}</div><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p><div className="values">{t.values.map((v,i)=><div key={v}><BadgeCheck size={18}/>{v}</div>)}</div></div>
        <div className="about-visual"><img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85" alt="Premium car detail"/><div className="about-stamp"><ShieldCheck size={27}/><span>SARTE<br/>STANDARD</span></div></div>
      </section>

      <section className="founder section-pad">
        <div className="founder-image"><img className="founder-portrait" src="/sardor-qulahmadov.webp" alt="Sardor Qulahmadov — Sarte Automotive asoschisi" /></div>
        <div className="founder-copy"><div className="eyebrow light"><span/>{t.founderLabel}</div><h2>{t.founderTitle}</h2><div className="founder-role">{t.founderRole}</div><div className="founder-line"/><p>{t.founderText}</p><blockquote>“{t.founderQuote}”</blockquote><div className="education"><span>EDUCATION</span><strong>DTPI Institute</strong></div></div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-intro"><div className="eyebrow"><span/>{t.contactLabel}</div><h2>{t.contactTitle}</h2><p>{t.contactText}</p>
          <div className="contact-items"><div><Phone/><span><small>{t.phone}</small><strong>{t.phoneValue}</strong></span></div><div><MapPin/><span><small>{t.address}</small><strong>{t.addressValue}</strong></span></div><div><Clock3/><span><small>{t.hours}</small><strong>{t.hoursValue}</strong></span></div></div>
        </div>
        <form className="contact-form" onSubmit={e=>{e.preventDefault();setSent(true);}}>
          {sent ? <div className="success"><div><Check size={28}/></div><h3>{t.sent}</h3><button type="button" onClick={()=>setSent(false)}>{lang==="uz"?"Yana yuborish":"Отправить ещё"}</button></div> : <>
            <label>{t.name}<input required placeholder={lang==="uz"?"Ism familiyangiz":"Имя и фамилия"}/></label>
            <label>{t.number}<input required type="tel" placeholder="+998 __ ___ __ __"/></label>
            <label>{t.choose}<select defaultValue=""><option value="" disabled>{t.choose}</option>{t.serviceNames.map(x=><option key={x}>{x}</option>)}</select></label>
            <label>{t.message}<textarea rows={3} placeholder={lang==="uz"?"Xabaringiz...":"Ваше сообщение..."}/></label>
            <button className="btn-primary submit" type="submit">{t.send}<ArrowRight size={17}/></button>
            <small className="form-note">{lang==="uz"?"Yuborish orqali ma’lumotlaringiz bilan bog‘lanishimizga rozilik bildirasiz.":"Отправляя форму, вы соглашаетесь на обратную связь."}</small>
          </>}
        </form>
      </section>

      <footer className="footer"><div className="footer-top"><a className="brand brand-light" href="#home"><span className="brand-mark">S</span><span>SARTE<small>AUTOMOTIVE</small></span></a><p>{t.footer}</p><div className="socials"><a href="#contact" aria-label="Instagram"><Instagram/></a><a href="#contact" aria-label="Telegram"><MessageCircle/></a></div></div><div className="footer-bottom"><span>© 2026 SARTE AUTOMOTIVE. {t.rights}</span><a href="#home">{lang==="uz"?"Yuqoriga":"Наверх"} ↑</a></div></footer>
    </main>
  );
}