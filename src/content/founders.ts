import sergeyPhoto from "@/assets/founders/sergey-khomyakov.webp";
import inessaPhoto from "@/assets/founders/inessa-saukh.webp";

/**
 * Native Code founders, shown on the homepage (short text) and on /about (full text).
 *
 * PHOTOS: square head-and-shoulders crops (480x480 WebP) of the photos the client supplied on
 * 1 December 2026, in src/assets/founders/. A founder without `photo` shows their initials
 * instead. Set `photoPosition` only if a new photo's face needs re-centring.
 */
export type Founder = {
  nameRu: string;
  nameEn: string;
  initialsRu: string;
  initialsEn: string;
  roleRu: string;
  roleEn: string;
  /** Homepage card: one string per paragraph. */
  shortRu: string[];
  shortEn: string[];
  /** /about card: one string per paragraph. */
  fullRu: string[];
  fullEn: string[];
  photo?: string;
  /** CSS object-position for the photo, e.g. "50% 30%". */
  photoPosition?: string;
};

export const founders: Founder[] = [
  {
    nameRu: "Сергей Хомяков",
    nameEn: "Sergey Khomyakov",
    initialsRu: "СХ",
    initialsEn: "SK",
    photo: sergeyPhoto,
    roleRu: "Сооснователь Native Code",
    roleEn: "Co-founder of Native Code",
    shortRu: [
      "Предприниматель с многолетним опытом в туризме и работе с международными клиентами в Австрии. Управляющий директор Melur Destination Management GmbH, компании-оператора Ski4U, и совладелец AXIOM Management Solutions.",
      "В Native Code отвечает за концепцию проекта, организацию поездки, деловую программу и партнёрства.",
    ],
    shortEn: [
      "An entrepreneur with many years of experience in tourism and in working with international clients in Austria. Managing Director of Melur Destination Management GmbH, the company that operates Ski4U, and co-owner of AXIOM Management Solutions.",
      "At Native Code he is responsible for the project concept, organising the trip, the business programme and partnerships.",
    ],
    fullRu: [
      "Предприниматель с многолетним опытом в туризме, работе с международными клиентами и иммиграционном консалтинге в Австрии. Управляющий директор и собственник Melur Destination Management GmbH, компании-оператора Ski4U, и совладелец AXIOM Management Solutions. Живет и работает в Австрии 26 лет.",
      "В Native Code отвечает за концепцию проекта, организацию логистики, деловую программу и партнёрства. Об Австрии и про Австрию знает все и даже больше!",
    ],
    fullEn: [
      "An entrepreneur with many years of experience in tourism, working with international clients and immigration consulting in Austria. Managing Director and owner of Melur Destination Management GmbH, the company that operates Ski4U, and co-owner of AXIOM Management Solutions. He has lived and worked in Austria for 26 years.",
      "At Native Code he is responsible for the project concept, logistics, the business programme and partnerships. He knows everything about Austria, and then some!",
    ],
  },
  {
    nameRu: "Инесса Саух",
    nameEn: "Inessa Saukh",
    initialsRu: "ИС",
    initialsEn: "IS",
    photo: inessaPhoto,
    roleRu: "Сооснователь Native Code",
    roleEn: "Co-founder of Native Code",
    shortRu: [
      "Предпринимательница с многолетним опытом в туризме и организации международных мероприятий. Организатор международной регаты Open Greece Cup, работает с девелоперским проектом OPEN GREECE в Греции.",
      "В Native Code отвечает за участников, комьюнити и формат общения внутри поездки.",
    ],
    shortEn: [
      "An entrepreneur with many years of experience in tourism and in organising international events. Organiser of the international Open Greece Cup regatta, she works with the OPEN GREECE development project in Greece.",
      "At Native Code she is responsible for the participants, the community and the way people connect during the trip.",
    ],
    fullRu: [
      "Предприниматель, основатель девелоперской компании Open Greece, специализирующейся на строительстве премиальной жилой недвижимости в Греции. Более 30 лет опыта в организации авторских путешествий и международных мероприятий.",
      "Основатель международной парусной регаты Open Greece Cup, которая уже 10 лет объединяет русскоязычных участников со всего мира.",
      "В Native Code отвечает за развитие сообщества, формирование деловой программы, привлечение спикеров и партнёров.",
    ],
    fullEn: [
      "An entrepreneur and the founder of Open Greece, a development company specialising in premium residential property in Greece. More than 30 years of experience organising bespoke journeys and international events.",
      "Founder of the Open Greece Cup international sailing regatta, which for 10 years has brought together Russian-speaking participants from around the world.",
      "At Native Code she is responsible for growing the community, shaping the business programme and bringing in speakers and partners.",
    ],
  },
];
