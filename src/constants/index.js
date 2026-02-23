import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  threejs,
  spacefarm,
  sita,
  verys,
  tgfarm,
  viksi,
  webfarm,
  xo,
  creepy,
  mint,
  mind,
  dany,
  aio,
  viva,
  grill,
  odessa,
  rent,
  mindpay,
  smartbud,
  tes,
  pacific
} from "../assets/";

const projects = [
  {
    name: "SpaceFarm",
    description:
      "Лендінг для проєкту SpaceFarm з анімованою візуалізацією та посиланнями на ресурси екосистеми.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
      {
        name: "framer-motion",
        color: "green-text-gradient",
      },
    ],
    image: spacefarm,
    source_code_link: "https://www.crypto-farm.space/",
  },
  {
    name: "Sita Shop",
    description:
      "Платформа електронної комерції для меблів на замовлення, побудована на OpenCart. Включає динамічні списки товарів, фільтри, кошик та локалізовану підтримку.",
    tags: [
      {
        name: "opencart",
        color: "blue-text-gradient",
      },
    ],
    image: sita,
    source_code_link: "https://sita.furniture/",
  },
  {
    name: "Verys Courses",
    description:
      "Платформа для онлайн-освіти. Надає можливість оплати через монобанк та криптовалюту.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: verys,
    source_code_link: "https://vveryss.com/",
  },
  {
    name: "SpaceFarm Miniapp",
    description:
      "Telegram Web3 Mini App для екосистеми SpaceFarm. Дозволяє користувачам грати, отримувати винагороди та взаємодіяти з токеном SpaceFarm безпосередньо в Telegram.",
    tags: [
      {
        name: "telegram",
        color: "pink-text-gradient",
      },
      {
        name: "miniapp",
        color: "blue-text-gradient",
      },
      {
        name: "tgbot",
        color: "green-text-gradient",
      },
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "scss",
        color: "green-text-gradient",
      },
      {
        name: "REST",
        color: "orange-text-gradient",
      },
    ],
    image: tgfarm,
    source_code_link: "https://t.me/Space_Farm_bot",
  },
  {
    name: "MindPay",
    description:
      "Лендінг для міжнародного онлайн банкінгу",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: mindpay,
    source_code_link: "https://www.mindpay.finance/",
  },
  {
    name: "TES",
    description:
      "Лендінг для проєкту TES з анімованою візуалізацією",
    tags: [
      {
        name: "wordpress",
        color: "blue-text-gradient",
      },
    ],
    image: tes,
    source_code_link: "https://teseng.com.ua/",
  },
  {
    name: "SmartBud",
    description:
      "Лендінг для проєкту SmartBud з анімованою візуалізацією",
    tags: [
      {
        name: "wordpress",
        color: "blue-text-gradient",
      },
    ],
    image: smartbud,
    source_code_link: "https://smartbud.net.ua/",
  },
  {
    name: "Pacific",
    description:
      "Лендінг для проєкту Pacific на США з анімованою візуалізацією. З дизайном під ключ.",
    tags: [
      {
        name: "wordpress",
        color: "blue-text-gradient",
      },
    ],
    image: pacific,
    source_code_link: "https://grill-cleaning.com/",
  },
    {
      name: "Urban Grill",
      description:
        "Лендінг для проєкту Urban Grill з анімованою візуалізацією",
      tags: [
        {
          name: "wordpress",
          color: "blue-text-gradient",
        },
      
      ],
      image: grill,
      source_code_link: "https://urban-grill.cz/",
    },
    {
      name: "Odessa",
      description:
        "Лендінг для проєкту Odessa з анімованою візуалізацією",
      tags: [
        {
          name: "wordpress",
          color: "blue-text-gradient",
        },
      ],
      image: odessa,
      source_code_link: "https://odessa.com.ua/",
    },
    {
      name: "Rentorra",
      description:
        "Сервіс для пошуку квартир в Польщі",
      tags: [
        {
          name: "wordpress",
          color: "blue-text-gradient",
        },
      ],
      image: rent,
      source_code_link: "https://www.rentorra.pl/",
    },

  // {
  //   name: "Viksi",
  //   description:
  //     "An interactive store with a sleek design and custom admin panel integration.",
  //   tags: [
  //     {
  //       name: "react",
  //       color: "blue-text-gradient",
  //     },
  //     {
  //       name: "scss",
  //       color: "green-text-gradient",
  //     },
  //     {
  //       name: "NESTJS",
  //       color: "orange-text-gradient",
  //     },
  //   ],
  //   image: viksi,
  //   source_code_link: "https://viksi666.ru/",
  // },
  {
    name: "Space Farm Web",
    description:
      "Децентралізована симуляція фермерства, побудована як SPA. Користувачі взаємодіють з різними планетарними середовищами, покращують об'єкти та заробляють винагороди. Має адаптивний інтерфейс, анімації та механіку токена SCFA.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "scss",
        color: "green-text-gradient",
      },
      {
        name: "framer-motion",
        color: "pink-text-gradient",
      },
    ],
    image: webfarm,
    source_code_link: "https://app.spacefarm.ink/auth",
  },
  {
    name: "XOclub",
    description:
      "Лендінг для проєкту Cottege Town з анімованою візуалізацією та посиланнями на ресурси екосистеми.",
    tags: [
      {
        name: "wordpress",
        color: "blue-text-gradient",
      },
    ],
    image: xo,
    source_code_link: "https://xoclub.com.ua/",
  },
  {
    name: "Creepy Miniapp",
    description:
      "Telegram Mini App з жахливою тематикою для інтерактивних покупок тютюну. Бонуси, промо, рулетка та фінанси.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "scss",
        color: "green-text-gradient",
      },
      {
        name: "telegram",
        color: "pink-text-gradient",
      },
      {
        name: "miniapp",
        color: "blue-text-gradient",
      },
      {
        name: "tgbot",
        color: "green-text-gradient",
      },
    ],
    image: creepy,
    source_code_link: "https://t.me/creepyland_bot",
  },
  {
    name: "Mint Shop",
    description:
      "Платформа електронної комерції для шовкового одягу на замовлення, побудована на WordPress та WooCommerce. Включає динамічні списки товарів, фільтри, кошик тощо.",
    tags: [
      {
        name: "wordpress",
        color: "blue-text-gradient",
      },
    ],
    image: mint,
    source_code_link: "https://mint.ua/",
  },
  {
    name: "StrongMind LMS",
    description:
      "Система управління навчанням для онлайн-занять з ролями користувачів (викладач, студент, адміністратор), інтерактивними курсами та відстеженням прогресу.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "scss",
        color: "green-text-gradient",
      },
      {
        name: "antd",
        color: "pink-text-gradient",
      },
      {
        name: "REST",
        color: "orange-text-gradient",
      },
    ],
    image: mind,
    source_code_link: "https://strongmind.academy/",
  },
  {
    name: "Dany Cars",
    description:
      "Веб-сайт автосалону зі списками автомобілів, фільтрами та функціями відгуків клієнтів.",
    tags: [
      {
        name: "wordpress",
        color: "blue-text-gradient",
      },
    ],
    image: dany,
    source_code_link: "https://avtopodborwro.com/",
  },
  {
    name: "AIO Vitamins",
    description:
      "Інтернет-магазин здоров'я та вітамінів, побудований на WordPress з WooCommerce та SEO-оптимізацією.",
    tags: [
      {
        name: "wordpress",
        color: "blue-text-gradient",
      },
    ],
    image: aio,
    source_code_link: "https://www.aio-vitamins.com/",
  },
  {
    name: "Viva Cars",
    description:
      "Простий лендінг для послуг з ремонту автомобілів, побудований на чистому HTML/CSS",
    tags: [
      {
        name: "html",
        color: "blue-text-gradient",
      },
      {
        name: "css",
        color: "green-text-gradient",
      },
    ],
    image: viva,
    source_code_link: "https://www.vivacars.in.ua/",
  },
];


export const navLinks = [
  {
    id: "about",
    title: "Про нас",
  },
  {
    id: "experience",
    title: "Досвід",
  },
  {
    id: "/portfolio",
    title: "Портфоліо",
    isRoute: true,
    isHighlighted: true,
  },
];

const services = [
  {
    title: "Веб-розробка",
    icon: web,
  },
  {
    title: "Мобільні додатки",
    icon: mobile,
  },
  {
    title: "Backend послуги",
    icon: backend,
  },
  {
    title: "UI/UX дизайн",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "Frontend розробка",
    company_name: "Crown Agency",
    icon: starbucks,
    iconBg: "#383E56",
    date: "2020 - До сьогодні",
    points: [
      "Розробка сучасних веб-застосунків з використанням React.js, Next.js та інших передових frontend технологій.",
      "Створення адаптивних та зручних інтерфейсів, які бездоганно працюють на всіх пристроях.",
      "Впровадження передових UI/UX дизайнів з анімаціями та інтерактивними елементами.",
      "Оптимізація продуктивності та забезпечення швидкого завантаження для кращого користувацького досвіду.",
    ],
  },
  {
    title: "Розробка мобільних додатків",
    company_name: "Crown Agency",
    icon: tesla,
    iconBg: "#E6DEDD",
    date: "2021 - До сьогодні",
    points: [
      "Створення крос-платформенних мобільних додатків з використанням React Native та Flutter.",
      "Розробка нативних мобільних додатків для платформ iOS та Android.",
      "Інтеграція API та сторонніх сервісів для розширеної функціональності.",
      "Забезпечення плавної роботи та інтуїтивного користувацького досвіду на мобільних пристроях.",
    ],
  },
  {
    title: "E-commerce рішення",
    company_name: "Crown Agency",
    icon: shopify,
    iconBg: "#383E56",
    date: "2022 - До сьогодні",
    points: [
      "Створення індивідуальних платформ електронної комерції з розширеними функціями та інтеграціями.",
      "Розробка інтернет-магазинів з кошиками, платіжними шлюзами та управлінням інвентарем.",
      "Впровадження SEO-оптимізації та маркетингових інструментів для кращої видимості.",
      "Надання постійної підтримки та обслуговування веб-сайтів електронної комерції.",
    ],
  },
  {
    title: "Full Stack розробка",
    company_name: "Crown Agency",
    icon: meta,
    iconBg: "#E6DEDD",
    date: "2023 - До сьогодні",
    points: [
      "Створення повних веб-рішень від frontend до backend інфраструктури.",
      "Розробка RESTful API та GraphQL endpoints для безшовної інтеграції даних.",
      "Впровадження безпечних систем аутентифікації та авторизації.",
      "Створення масштабованих архітектур, які ростуть разом з бізнес-потребами.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "Crown Agency створили чудовий веб-сайт для нашого бізнесу. Команда була професійною, відзивчастою та надала саме те, що нам потрібно. Дуже рекомендую!",
    name: "Sarah Johnson",
    designation: "CEO",
    company: "TechStart Inc",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "Співпраця з Crown Agency була задоволенням. Вони зрозуміли наше бачення та перетворили його на красивий та функціональний веб-сайт. Наша онлайн-присутність ніколи не була кращою.",
    name: "Michael Chen",
    designation: "Маркетинговий директор",
    company: "Digital Solutions",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "Crown Agency перевершили наші очікування. Вони надали сучасний, швидкий та зручний веб-сайт, який значно збільшив нашу онлайн-активність. Відмінна робота!",
    name: "Emily Rodriguez",
    designation: "Засновник",
    company: "Creative Studio",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];


export { services, technologies, experiences, testimonials, projects };
