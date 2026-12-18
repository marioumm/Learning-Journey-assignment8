let themeState = document.getElementById("mainHtml");
let portfolio = document.getElementById("portfolio-grid");
let settingsSidebar = document.getElementById("settings-sidebar");
let settingsBtn = document.getElementById("settings-toggle");
let closeSettingsBtn = document.getElementById("close-settings");
let mainBody = document.getElementsByTagName("main");
let purpleColorTheme = document.getElementById("purpleColor");
let pinkColorTheme = document.getElementById("pinkColor");
let greenColorTheme = document.getElementById("greenColor");
let blueColorTheme = document.getElementById("blueColor");
let redColorTheme = document.getElementById("redColor");
let orangeColorTheme = document.getElementById("orangeColor");
let resetTheme = document.getElementById("reset-settings");
let alexandriaFont = document.getElementById("alexandriaFont");
let tajawalFont = document.getElementById("tajawalFont");
let cairoFont = document.getElementById("cairoFont");
let scrollBehavior = document.getElementById("scroll-to-top");
let navLinks = document.querySelectorAll(".nav-links a");
let header = document.getElementById("header")
let carousel = document.getElementById("testimonials-carousel")
let cards = carousel.querySelectorAll(".testimonial-card")
let nextBtn = document.getElementById("next-testimonial")
let prevBtn = document.getElementById("prev-testimonial")
let indicators = document.querySelectorAll(".carousel-indicator")
let indicatorsContainer = indicators[0].parentElement
let currentIndex = 0
let visibleCards = 3
function themeToggle() {
  if (themeState.classList.contains("dark")) {
    themeState.classList.remove("dark");
    themeState.classList.add("light");
  } else {
    themeState.classList.add("dark");
  }
}
function portfolioDisplay() {
  let portfolioContent = `
<div
              class="portfolio-item group relative bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-primary transition-all duration-300"
              data-category="web"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="/imgs/portfolio-1-BqicZ04C.webp"
                  alt="modern e-commerce website design with purple gradient, shopping cart interface, product showcase"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                    >موقع ويب</span
                  >
                  <div class="flex gap-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">متجر إلكتروني متكامل</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  منصة تجارة إلكترونية حديثة مع نظام دفع آمن وإدارة المنتجات
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >React</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Node.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >MongoDB</span
                  >
                </div>
              </div>
            </div>

            <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-secondary transition-all duration-300"
              data-category="app"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="/imgs/portfolio-2-D0_acfF_.webp"
                  alt="mobile task management app interface with colorful cards, todo list, modern UI design"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-medium"
                    >تطبيق</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">تطبيق إدارة المهام</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  تطبيق ويب تفاعلي لإدارة المهام مع ميزات التعاون الجماعي
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Vue.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Firebase</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Tailwind</span
                  >
                </div>
              </div>
            </div>

            <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-accent transition-all duration-300"
              data-category="design"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="/imgs/portfolio-3-uJsBXCgl.webp"
                  alt="modern portfolio website design with minimalist layout, creative typography, pink and purple accents"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium"
                    >تصميم</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="تصميم المشروع على Figma"
                    >
                      <i
                        class="fa-brands fa-figma text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">موقع شخصي إبداعي</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  تصميم موقع شخصي بأسلوب عصري وألوان جريئة
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Figma</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >UI/UX</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Prototype</span
                  >
                </div>
              </div>
            </div>

            <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-primary transition-all duration-300"
              data-category="web"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="/imgs/portfolio-4-Czusdp5K.webp"
                  alt="corporate business website with professional layout, blue and white color scheme, modern design"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                    >موقع ويب</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">موقع شركة استشارية</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  موقع احترافي لشركة استشارات مع نظام حجز المواعيد
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Next.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >TypeScript</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Prisma</span
                  >
                </div>
              </div>
            </div>

            <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-secondary transition-all duration-300"
              data-category="app"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="/imgs/portfolio-5-ChqqtI-W.webp"
                  alt="social media dashboard with analytics charts, user engagement metrics, modern interface design"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-medium"
                    >تطبيق</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">لوحة تحليلات اجتماعية</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  منصة تحليل وإدارة حسابات التواصل الاجتماعي
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >React</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Chart.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >API</span
                  >
                </div>
              </div>
            </div>

            <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-accent transition-all duration-300"
              data-category="ecommerce"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="/imgs/portfolio-6-C9bxzsei.webp"
                  alt="fashion e-commerce website with luxury product display, elegant design, shopping experience"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium"
                    >تجارة</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">متجر أزياء فاخر</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  منصة تسوق راقية للأزياء مع تجربة مستخدم استثنائية
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Next.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Stripe</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Sanity</span
                  >
                </div>
              </div>
            </div>

            <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-primary transition-all duration-300"
              data-category="web"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="/imgs/portfolio-7-BXDNVwGk.webp"
                  alt="restaurant website with food menu, online ordering system, appetizing food photography"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                    >موقع ويب</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">موقع مطعم وتوصيل</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  منصة طلب طعام مع نظام توصيل وتتبع الطلبات
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >React</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Express</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >PostgreSQL</span
                  >
                </div>
              </div>
            </div>

            <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-secondary transition-all duration-300"
              data-category="app"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="/imgs/portfolio-8-BnHB_F_a.webp"
                  alt="fitness tracking app interface with workout plans, progress charts, health metrics dashboard"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-medium"
                    >تطبيق</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">تطبيق لياقة بدنية</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  تطبيق متكامل لتتبع التمارين والتغذية والتقدم
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >React Native</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Redux</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Firebase</span
                  >
                </div>
              </div>
            </div>

            <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-accent transition-all duration-300"
              data-category="design"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="/imgs/portfolio-9-Q6q-wpwU.webp"
                  alt="mobile app ui design mockup with colorful screens, modern interface, user experience showcase"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium"
                    >تصميم</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="تصميم المشروع على Figma"
                    >
                      <i
                        class="fa-brands fa-figma text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">تصميم تطبيق جوال</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  تصميم UI/UX كامل لتطبيق جوال متعدد الوظائف
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Figma</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Adobe XD</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Sketch</span
                  >
                </div>
              </div>
            </div>`;
  portfolio.innerHTML = portfolioContent;
}
function websiteDisplay() {
  let websiteContent = `<div class="portfolio-item group relative bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-primary transition-all duration-300"
    data-category="web">
    <div class="relative h-72 overflow-hidden">
        <img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy"
            decoding="async" src="/imgs/portfolio-1-BqicZ04C.webp"
            alt="modern e-commerce website design with purple gradient, shopping cart interface, product showcase" />
        <div
            class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        </div>
    </div>
    <div class="p-6">
        <div class="flex items-center justify-between mb-3">
            <span class="px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium">موقع ويب</span>
            <div class="flex gap-2">
                <a href="#"
                    class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                    aria-label="معاينة المشروع">
                    <i class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"></i>
                </a>
                <a href="#"
                    class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                    aria-label="كود المشروع على GitHub">
                    <i class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"></i>
                </a>
            </div>
        </div>
        <h3 class="text-2xl font-bold mb-2">متجر إلكتروني متكامل</h3>
        <p class="text-slate-500 dark:text-slate-400 mb-4">
            منصة تجارة إلكترونية حديثة مع نظام دفع آمن وإدارة المنتجات
        </p>
        <div class="flex flex-wrap gap-2">
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">React</span>
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">Node.js</span>
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">MongoDB</span>
        </div>
    </div>
</div>

<div class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-primary transition-all duration-300"
    data-category="web">
    <div class="relative h-72 overflow-hidden">
        <img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy"
            decoding="async" src="/imgs/portfolio-4-Czusdp5K.webp"
            alt="corporate business website with professional layout, blue and white color scheme, modern design" />
        <div
            class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        </div>
    </div>
    <div class="p-6">
        <div class="flex items-center justify-between mb-3">
            <span class="px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium">موقع ويب</span>
            <div class="flex space-x-2">
                <a href="#"
                    class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                    aria-label="معاينة المشروع">
                    <i class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"></i>
                </a>
                <a href="#"
                    class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                    aria-label="كود المشروع على GitHub">
                    <i class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"></i>
                </a>
            </div>
        </div>
        <h3 class="text-2xl font-bold mb-2">موقع شركة استشارية</h3>
        <p class="text-slate-500 dark:text-slate-400 mb-4">
            موقع احترافي لشركة استشارات مع نظام حجز المواعيد
        </p>
        <div class="flex flex-wrap gap-2">
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">Next.js</span>
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">TypeScript</span>
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">Prisma</span>
        </div>
    </div>
</div>

<div class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-primary transition-all duration-300"
    data-category="web">
    <div class="relative h-72 overflow-hidden">
        <img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy"
            decoding="async" src="/imgs/portfolio-7-BXDNVwGk.webp"
            alt="restaurant website with food menu, online ordering system, appetizing food photography" />
        <div
            class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        </div>
    </div>
    <div class="p-6">
        <div class="flex items-center justify-between mb-3">
            <span class="px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium">موقع ويب</span>
            <div class="flex space-x-2">
                <a href="#"
                    class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                    aria-label="معاينة المشروع">
                    <i class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"></i>
                </a>
                <a href="#"
                    class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                    aria-label="كود المشروع على GitHub">
                    <i class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"></i>
                </a>
            </div>
        </div>
        <h3 class="text-2xl font-bold mb-2">موقع مطعم وتوصيل</h3>
        <p class="text-slate-500 dark:text-slate-400 mb-4">
            منصة طلب طعام مع نظام توصيل وتتبع الطلبات
        </p>
        <div class="flex flex-wrap gap-2">
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">React</span>
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">Express</span>
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">PostgreSQL</span>
        </div>
    </div>
</div>
`;
  portfolio.innerHTML = websiteContent;
}
function appDisplay() {
  let appContent = `
<div class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-secondary transition-all duration-300"
    data-category="app">
    <div class="relative h-72 overflow-hidden">
        <img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy"
            decoding="async" src="/imgs/portfolio-2-D0_acfF_.webp"
            alt="mobile task management app interface with colorful cards, todo list, modern UI design" />
        <div
            class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        </div>
    </div>
    <div class="p-6">
        <div class="flex items-center justify-between mb-3">
            <span class="px-4 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-medium">تطبيق</span>
            <div class="flex space-x-2">
                <a href="#"
                    class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                    aria-label="معاينة المشروع">
                    <i class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"></i>
                </a>
                <a href="#"
                    class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                    aria-label="كود المشروع على GitHub">
                    <i class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"></i>
                </a>
            </div>
        </div>
        <h3 class="text-2xl font-bold mb-2">تطبيق إدارة المهام</h3>
        <p class="text-slate-500 dark:text-slate-400 mb-4">
            تطبيق ويب تفاعلي لإدارة المهام مع ميزات التعاون الجماعي
        </p>
        <div class="flex flex-wrap gap-2">
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">Vue.js</span>
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">Firebase</span>
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">Tailwind</span>
        </div>
    </div>
</div>

<div class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-secondary transition-all duration-300"
    data-category="app">
    <div class="relative h-72 overflow-hidden">
        <img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy"
            decoding="async" src="/imgs/portfolio-5-ChqqtI-W.webp"
            alt="social media dashboard with analytics charts, user engagement metrics, modern interface design" />
        <div
            class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        </div>
    </div>
    <div class="p-6">
        <div class="flex items-center justify-between mb-3">
            <span class="px-4 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-medium">تطبيق</span>
            <div class="flex space-x-2">
                <a href="#"
                    class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                    aria-label="معاينة المشروع">
                    <i class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"></i>
                </a>
                <a href="#"
                    class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                    aria-label="كود المشروع على GitHub">
                    <i class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"></i>
                </a>
            </div>
        </div>
        <h3 class="text-2xl font-bold mb-2">لوحة تحليلات اجتماعية</h3>
        <p class="text-slate-500 dark:text-slate-400 mb-4">
            منصة تحليل وإدارة حسابات التواصل الاجتماعي
        </p>
        <div class="flex flex-wrap gap-2">
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">React</span>
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">Chart.js</span>
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">API</span>
        </div>
    </div>
</div>

<div class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-secondary transition-all duration-300"
    data-category="app">
    <div class="relative h-72 overflow-hidden">
        <img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy"
            decoding="async" src="/imgs/portfolio-8-BnHB_F_a.webp"
            alt="fitness tracking app interface with workout plans, progress charts, health metrics dashboard" />
        <div
            class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        </div>
    </div>
    <div class="p-6">
        <div class="flex items-center justify-between mb-3">
            <span class="px-4 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-medium">تطبيق</span>
            <div class="flex space-x-2">
                <a href="#"
                    class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                    aria-label="معاينة المشروع">
                    <i class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"></i>
                </a>
                <a href="#"
                    class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                    aria-label="كود المشروع على GitHub">
                    <i class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"></i>
                </a>
            </div>
        </div>
        <h3 class="text-2xl font-bold mb-2">تطبيق لياقة بدنية</h3>
        <p class="text-slate-500 dark:text-slate-400 mb-4">
            تطبيق متكامل لتتبع التمارين والتغذية والتقدم
        </p>
        <div class="flex flex-wrap gap-2">
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">React Native</span>
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">Redux</span>
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">Firebase</span>
        </div>
    </div>
</div>`;
  portfolio.innerHTML = appContent;
}
function designDisplay() {
  let designContent = `<div class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-accent transition-all duration-300"
    data-category="design">
    <div class="relative h-72 overflow-hidden">
        <img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy"
            decoding="async" src="/imgs/portfolio-9-Q6q-wpwU.webp"
            alt="mobile app ui design mockup with colorful screens, modern interface, user experience showcase" />
        <div
            class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        </div>
    </div>
    <div class="p-6">
        <div class="flex items-center justify-between mb-3">
            <span class="px-4 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium">تصميم</span>
            <div class="flex space-x-2">
                <a href="#"
                    class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                    aria-label="معاينة المشروع">
                    <i class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"></i>
                </a>
                <a href="#"
                    class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                    aria-label="تصميم المشروع على Figma">
                    <i class="fa-brands fa-figma text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"></i>
                </a>
            </div>
        </div>
        <h3 class="text-2xl font-bold mb-2">تصميم تطبيق جوال</h3>
        <p class="text-slate-500 dark:text-slate-400 mb-4">
            تصميم UI/UX كامل لتطبيق جوال متعدد الوظائف
        </p>
        <div class="flex flex-wrap gap-2">
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">Figma</span>
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">Adobe XD</span>
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">Sketch</span>
        </div>
    </div>
</div>

<div class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-accent transition-all duration-300"
    data-category="design">
    <div class="relative h-72 overflow-hidden">
        <img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy"
            decoding="async" src="/imgs/portfolio-3-uJsBXCgl.webp"
            alt="modern portfolio website design with minimalist layout, creative typography, pink and purple accents" />
        <div
            class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        </div>
    </div>
    <div class="p-6">
        <div class="flex items-center justify-between mb-3">
            <span class="px-4 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium">تصميم</span>
            <div class="flex space-x-2">
                <a href="#"
                    class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                    aria-label="معاينة المشروع">
                    <i class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"></i>
                </a>
                <a href="#"
                    class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                    aria-label="تصميم المشروع على Figma">
                    <i class="fa-brands fa-figma text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"></i>
                </a>
            </div>
        </div>
        <h3 class="text-2xl font-bold mb-2">موقع شخصي إبداعي</h3>
        <p class="text-slate-500 dark:text-slate-400 mb-4">
            تصميم موقع شخصي بأسلوب عصري وألوان جريئة
        </p>
        <div class="flex flex-wrap gap-2">
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">Figma</span>
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">UI/UX</span>
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">Prototype</span>
        </div>
    </div>
</div>
`;
  portfolio.innerHTML = designContent;
}
function commerceDisplay() {
  let commerceContent = `
    <div class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-accent transition-all duration-300"
    data-category="ecommerce">
    <div class="relative h-72 overflow-hidden">
        <img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy"
            decoding="async" src="/imgs/portfolio-6-C9bxzsei.webp"
            alt="fashion e-commerce website with luxury product display, elegant design, shopping experience" />
        <div
            class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        </div>
    </div>
    <div class="p-6">
        <div class="flex items-center justify-between mb-3">
            <span class="px-4 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium">تجارة</span>
            <div class="flex space-x-2">
                <a href="#"
                    class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                    aria-label="معاينة المشروع">
                    <i class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"></i>
                </a>
                <a href="#"
                    class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                    aria-label="كود المشروع على GitHub">
                    <i class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"></i>
                </a>
            </div>
        </div>
        <h3 class="text-2xl font-bold mb-2">متجر أزياء فاخر</h3>
        <p class="text-slate-500 dark:text-slate-400 mb-4">
            منصة تسوق راقية للأزياء مع تجربة مستخدم استثنائية
        </p>
        <div class="flex flex-wrap gap-2">
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">Next.js</span>
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">Stripe</span>
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">Sanity</span>
        </div>
    </div>
</div>`;
  portfolio.innerHTML = commerceContent;
}
portfolioDisplay();

settingsBtn.addEventListener("click", function () {
  settingsSidebar.classList.replace("translate-x-full", "translate-x-0");
  settingsBtn.classList.replace("right-0", "right-80");
});
closeSettingsBtn.addEventListener("click", function () {
  settingsSidebar.classList.replace("translate-x-0", "translate-x-full");
  settingsBtn.classList.replace("right-80", "right-0");
});
purpleColorTheme.addEventListener("click", function () {
  document.documentElement.style.setProperty("--color-primary", "#6366f1");
  document.documentElement.style.setProperty("--color-secondary", "#8b5cf6");
  document.documentElement.style.setProperty("--color-accent", "#ec4899");
});
pinkColorTheme.addEventListener("click", function () {
  document.documentElement.style.setProperty("--color-primary", "#ec4899");
  document.documentElement.style.setProperty("--color-secondary", "#f472b6");
  document.documentElement.style.setProperty("--color-accent", "#db2777");
});
greenColorTheme.addEventListener("click", function () {
  document.documentElement.style.setProperty("--color-primary", "#10b981");
  document.documentElement.style.setProperty("--color-secondary", "#34d399");
  document.documentElement.style.setProperty("--color-accent", "#059669");
});
blueColorTheme.addEventListener("click", function () {
  document.documentElement.style.setProperty("--color-primary", "#3b82f6");
  document.documentElement.style.setProperty("--color-secondary", "#60a5fa");
  document.documentElement.style.setProperty("--color-accent", "#2563eb");
});
redColorTheme.addEventListener("click", function () {
  document.documentElement.style.setProperty("--color-primary", "#ef4444");
  document.documentElement.style.setProperty("--color-secondary", "#f87171");
  document.documentElement.style.setProperty("--color-accent", "#dc2626");
});
orangeColorTheme.addEventListener("click", function () {
  document.documentElement.style.setProperty("--color-primary", "#f97316");
  document.documentElement.style.setProperty("--color-secondary", "#fb923c");
  document.documentElement.style.setProperty("--color-accent", "#ea580c");
});
alexandriaFont.addEventListener("click", function () {
  document.body.classList.remove("font-tajawal", "font-cairo");
  document.body.classList.add("font-alexandria");
});
tajawalFont.addEventListener("click", function () {
  document.body.classList.remove("font-alexandria", "font-cairo");
  document.body.classList.add("font-tajawal");
});
cairoFont.addEventListener("click", function () {
  document.body.classList.remove("font-alexandria", "font-tajawal");
  document.body.classList.add("font-cairo");
});
resetTheme.addEventListener("click", function () {
  document.documentElement.style.setProperty("--color-primary", "#6366f1");
  document.documentElement.style.setProperty("--color-secondary", "#8b5cf6");
  document.documentElement.style.setProperty("--color-accent", "#ec4899");
  document.body.classList.remove("font-alexandria", "font-cairo");
  document.body.classList.add("font-tajawal");
});
document.addEventListener("scroll", function () {
  scrollBehavior.classList.remove("opacity-0");
  scrollBehavior.classList.remove("invisible");
  scrollBehavior.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
});
function scrollSpy() {

  let currentSection = ""

  for (let i = 0; i < navLinks.length; i++) {

    let sectionId = navLinks[i].getAttribute("href")
    let section = document.querySelector(sectionId)

    if (section.getBoundingClientRect().top <= header.offsetHeight + 5) {

      currentSection = sectionId

    }
  }

  for (let i = 0; i < navLinks.length; i++) {

    navLinks[i].classList.remove("active")

    if (navLinks[i].getAttribute("href") == currentSection) {

      navLinks[i].classList.add("active")

    }
  }
}

window.addEventListener("scroll", scrollSpy)

scrollSpy()
for (let i = indicators.length; i < cards.length; i++) {

  let newIndicator = indicators[1].cloneNode(true)

  newIndicator.setAttribute("data-index", i)
  newIndicator.setAttribute("aria-label", `التوصية ${i + 1}`)

  indicatorsContainer.appendChild(newIndicator)
}

indicators = indicatorsContainer.querySelectorAll(".carousel-indicator")

function responsiveCarousel() {

  if (window.innerWidth >= 1024) {
    visibleCards = 3
  }

  else if (window.innerWidth >= 640) {
    visibleCards = 2
  }

  else {
    visibleCards = 1
  }

  if (currentIndex > cards.length - visibleCards) {
    currentIndex = cards.length - visibleCards
  }

  moveCarousel()
}

function moveCarousel() {

  let cardWidth = 100 / visibleCards

  carousel.style.transform =
    `translateX(${currentIndex * cardWidth}%)`

  for (let i = 0; i < indicators.length; i++) {

    indicators[i].hidden = i > cards.length - visibleCards

    indicators[i].classList.remove("bg-accent")
    indicators[i].classList.add("bg-slate-400", "dark:bg-slate-600")
    indicators[i].setAttribute("aria-selected", "false")

  }

  indicators[currentIndex].classList.remove(
    "bg-slate-400", "dark:bg-slate-600"
  )

  indicators[currentIndex].classList.add("bg-accent")
  indicators[currentIndex].setAttribute("aria-selected", "true")
}

nextBtn.addEventListener("click", function () {

  currentIndex++

  if (currentIndex > cards.length - visibleCards) {
    currentIndex = 0
  }

  moveCarousel()
})

prevBtn.addEventListener("click", function () {

  currentIndex--

  if (currentIndex < 0) {
    currentIndex = cards.length - visibleCards
  }

  moveCarousel()
})
for (let i = 0; i < indicators.length; i++) {

  indicators[i].addEventListener("click", function () {

    currentIndex = i

    moveCarousel()

  })
}

window.addEventListener("resize", responsiveCarousel)

responsiveCarousel()