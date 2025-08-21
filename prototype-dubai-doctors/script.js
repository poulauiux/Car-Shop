(function(){
  const storeKey = 'ui.lang';
  const ar = {
    langToggle: 'EN',
    'home.location': 'دبي',
    'home.inClinic': 'في العيادة',
    'home.telehealth': 'استشارة فيديو',
    'home.searchCta': 'ابحث',
    'home.specialties': 'التخصصات',
    'home.popular': 'الأكثر رواجًا بالقرب منك',
    'results.title': 'النتائج',
    'results.searchPlaceholder': 'أمراض جلدية في دبي',
    'results.filters': 'فلاتر',
    'filters.title': 'فلاتر',
    'filters.availability': 'التوفر',
    'filters.insurance': 'التأمين',
    'filters.gender': 'الجنس',
    'filters.reset': 'إعادة تعيين',
    'filters.apply': 'عرض النتائج',
    'card.next': 'أقرب موعد اليوم',
    'card.book': 'احجز',
    'profile.title': 'الطبيب',
    'profile.about': 'نبذة',
    'profile.availability': 'المواعيد',
    'profile.reviews': 'التقييمات',
    'profile.feesLabel': 'الرسوم',
    'profile.cancel': 'إلغاء مجاني خلال 24 ساعة',
    'profile.bookClinic': 'احجز في العيادة',
    'profile.bookVideo': 'احجز فيديو',
    'booking.title': 'حجز الموعد',
    'booking.reason': 'سبب الزيارة',
    'booking.type': 'نوع الموعد',
    'booking.inClinic': 'في العيادة',
    'booking.telehealth': 'استشارة فيديو',
    'booking.time': 'التاريخ والوقت',
    'booking.patient': 'بيانات المريض',
    'booking.insurance': 'التأمين',
    'booking.upload': 'رفع البطاقة',
    'booking.consent': 'الموافقة',
    'booking.pdpl': 'أوافق على سياسة الخصوصية PDPL وشروط DHA',
    'booking.confirm': 'تأكيد',
    'confirm.title': 'تم التأكيد',
    'confirm.h1': 'تم تأكيد موعدك',
    'confirm.details': 'الخميس 24 • 15:40 • عيادة مرسى دبي',
    'confirm.viewAppts': 'عرض المواعيد',
    'confirm.home': 'الصفحة الرئيسية',
    'appts.title': 'مواعيدي',
    'appts.upcoming': 'قادم',
    'appts.past': 'سابق',
    'appts.reschedule': 'إعادة الجدولة',
    'appts.cancel': 'إلغاء',
    'appts.receipt': 'عرض الإيصال',
    'nav.home': 'الرئيسية',
    'nav.appointments': 'المواعيد',
    'nav.account': 'الحساب',
    'search.placeholder': 'طبيب، تخصص، أو حالة'
  };

  function setDirAndLang(lang){
    const isAr = lang === 'ar';
    document.documentElement.lang = isAr ? 'ar' : 'en';
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
  }

  function applyI18n(lang){
    const isAr = lang === 'ar';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if(isAr && ar[key]) el.textContent = ar[key];
      if(!isAr && key === 'langToggle') el.textContent = 'AR';
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if(isAr && ar[key]) el.setAttribute('placeholder', ar[key]);
    });
  }

  function initLang(){
    const saved = localStorage.getItem(storeKey) || 'en';
    setDirAndLang(saved);
    applyI18n(saved);
    const toggle = document.getElementById('langToggle');
    if(toggle){
      toggle.addEventListener('click', () => {
        const next = (localStorage.getItem(storeKey) || 'en') === 'en' ? 'ar' : 'en';
        localStorage.setItem(storeKey, next);
        setDirAndLang(next);
        applyI18n(next);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', initLang);
})();

