const translations = {
  en: {
    logo: "Youssef",
    about_me: "About Me",
    projects: "Projects",
    contact: "Contact",
    spangreeting: "Hello, I'm Youssef",
    spanwork: "Web Developper",
    contentcreator: "And I am A New Content Creator",
    home_btn: "My Works",
    basicinfo: "Basic Info",
    basicinfocontent: "Hello , My name is Youssef , I'm 14 years old and I'm from Tunisia . My passions include programming and gaming - I love exploring new ideas and building creative projects .",
    skills: "Skills",
    html: 'HTML <i class="fa-solid fa-check"></i>',
    css: 'Css <i class="fa-solid fa-check">',
    js: 'Js <i class="fa-solid fa-spinner">',
    achievements: 'Achievements',
    achievementscontent1: 'This Website <i class="fa-solid fa-sitemap"></i>',
    achievementscontent2: 'Web Developper',
    soon: 'Soon ...',
    email: 'Email',
    socialmedia: 'Social Media',
    youtube: 'Youtube <i class="fa-brands fa-youtube"></i>',
    instagram: 'Instagram <i class="fa-brands fa-instagram"></i>',
  },
  ar: {
    logo: "يوسف",
    about_me: "عنّي",
    projects: "مشاريعي",
    contact: "تواصل معي",
    spangreeting: "هلا انا يوسف",
    spanwork: "مبرمج ويب",
    contentcreator: "و صانع محتوى جديد",
    home_btn: "أعمالي",
    basicinfo: "معلومات عامه",
    basicinfocontent: "مرحبًا ، اسمي يوسف ، عمري 14 سنة وأنا من تونس . من بين اهتماماتي البرمجة والألعاب – أحب استكشاف الأفكار الجديدة وبناء مشاريع مفيده .",
    skills: "مهاراتي",
    html: '<i class="fa-solid fa-check"></i> HTML ',
    css: '<i class="fa-solid fa-check"></i> Css',
    js: '<i class="fa-solid fa-spinner"></i> Js',
    achievements: "الانجازات",
    achievementscontent1: 'هذا الموقع  <i class="fa-solid fa-sitemap"></i> ',
    achievementscontent2: 'قناة اليوتيوب  <i class="fa-brands fa-youtube"></i> ',
    soon: 'قريبا ...',
    email: 'ايميل',
    socialmedia: 'حساباتي',
    youtube: 'يوتيوب <i class="fa-brands fa-youtube"></i>',
    instagram: 'انستغرام <i class="fa-brands fa-instagram"></i>',
  }
};

document.getElementById('lang-toggle').addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'ar' : 'en';

  // حفظ اللغة في localStorage
  localStorage.setItem('preferredLang', currentLang);

  // باقي الكود لتغيير النصوص والاتجاه
  document.getElementById('lang-toggle').textContent = currentLang === 'en' ? 'AR' : 'EN';
  document.querySelectorAll('[data-lang]').forEach(el => {
    const key = el.getAttribute('data-lang');
    el.innerHTML = translations[currentLang][key];
  });
  document.body.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('arabic', currentLang === 'ar');
});

document.addEventListener("DOMContentLoaded", function () {
  // قراءة اللغة من localStorage
  const savedLang = localStorage.getItem('preferredLang');
  currentLang = savedLang ? savedLang : 'en';

  // تطبيق اللغة مباشرة
  document.getElementById('lang-toggle').textContent = currentLang === 'en' ? 'AR' : 'EN';
  document.querySelectorAll('[data-lang]').forEach(el => {
    const key = el.getAttribute('data-lang');
    el.innerHTML = translations[currentLang][key];
  });
  document.body.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('arabic', currentLang === 'ar');
});