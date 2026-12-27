export const site = {
  name: 'Rose Mehal Marquee',
  locality: 'Gujar Khan',
  region: 'Punjab, Pakistan',
  tagline: 'Where every celebration is written in rose, gold and forever.',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Gujar%20Khan%2C%20Punjab%2C%20Pakistan&z=13&output=embed',
  mapLink:
    'https://www.google.com/maps/search/?api=1&query=Gujar+Khan%2C+Punjab%2C+Pakistan',
  phone: '+92 331 5926965',
  phoneHref: 'tel:+923315926965',
  email: 'rosemehalmarquee@gmail.com',
  whatsappLink: 'https://wa.me/923315926965',
} as const

export const navLinks = [
  { label: 'The Mehal', href: '#mehal' },
  { label: 'Celebrations', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Dawat', href: '#dawat' },
  { label: 'Guest Book', href: '#guestbook' },
  { label: 'Visit', href: '#visit' },
] as const

export const brandFooterLinks = [
  { label: 'Reserve a date', href: '/account' },
  { label: 'Sign in', href: '/sign-in' },
  { label: 'Create account', href: '/sign-up' },
] as const

export type EventItem = {
  slug: string
  title: string
  kicker: string
  description: string
  image: string
  alt: string
  span: string
  focus?: string
}

export const events: EventItem[] = [
  {
    slug: 'walima',
    title: 'Walima & Reception',
    kicker: 'The farewell dinner',
    description:
      'A graceful evening of stage, candlelight and dawat — the celebration your guests carry home.',
    image: '/media/images/walima-stage.jpg',
    alt: 'Cream and blush walima stage framed by a floral arch and crystal chandeliers',
    span: 'lg:col-span-7',
  },
  {
    slug: 'baraat',
    title: 'Baraat & Sehra Bandi',
    kicker: 'The grand arrival',
    description:
      'The groom’s entrance through a lit gateway, rose petals along the red carpet and dhol to lead the way.',
    image: '/media/images/entrance.jpg',
    alt: 'Illuminated Mughal-style gateway with a red carpet and lanterns at dusk',
    span: 'lg:col-span-5',
    focus: 'object-center',
  },
  {
    slug: 'mehndi',
    title: 'Mehndi Night',
    kicker: 'Marigolds & music',
    description:
      'Marigold garlands, floor cushions, dholki and fairy lights for the most colourful night of the wedding.',
    image: '/media/images/mehndi.jpg',
    alt: 'Mehndi canopy dressed with marigold garlands, lanterns and low seating',
    span: 'lg:col-span-5',
  },
  {
    slug: 'nikah',
    title: 'Nikah',
    kicker: 'The blessed beginning',
    description:
      'An intimate ceremony before a rose-draped stage, with seating arranged for both families.',
    image: '/media/images/stage-rose.jpg',
    alt: 'Rose-draped stage with golden thrones and crystal chandeliers',
    span: 'lg:col-span-7',
  },
  {
    slug: 'aqeeqa',
    title: 'Aqeeqa & Milad',
    kicker: 'Sweet beginnings',
    description:
      'A blessed dawat for new arrivals — niyaz and dua followed by mithai, kheer and chai for every guest.',
    image: '/media/images/mithai.jpg',
    alt: 'Traditional desserts including gajar ka halwa, kheer, gulab jamun and zarda',
    span: 'lg:col-span-7',
  },
  {
    slug: 'family-events',
    title: 'Birthdays & Family Dinners',
    kicker: 'Every happy occasion',
    description:
      'Birthdays, engagements, dholki nights and family dinners, dressed in candlelight and roses.',
    image: '/media/images/hall-detail.jpg',
    alt: 'Candlelit dining table with gold chargers, crystal glasses and a rose centrepiece',
    span: 'lg:col-span-5',
  },
]

export type FilmItem = {
  src: string
  poster: string
  title: string
  caption: string
}

export const films: FilmItem[] = [
  {
    src: '/media/video/reel-table.mp4',
    poster: '/media/images/hall-detail.jpg',
    title: 'Candlelit tables',
    caption: 'Rose, gold & crystal',
  },
  {
    src: '/media/video/reel-chandelier.mp4',
    poster: '/media/images/chandelier-ceiling.jpg',
    title: 'Chandeliers above',
    caption: 'The mehfil in full glow',
  },
  {
    src: '/media/video/reel-jewel.mp4',
    poster: '/media/images/bridal-jewel.jpg',
    title: 'Heirloom details',
    caption: 'Bridal gold & red',
  },
]

export type GalleryItem = {
  src: string
  title: string
  category: string
  alt: string
  aspect: string
}

export const galleryCategories = [
  'All',
  'Stage & Décor',
  'Bridal',
  'Mehndi',
  'Dining',
  'Venue',
] as const

export const gallery: GalleryItem[] = [
  {
    src: '/media/images/stage-rose.jpg',
    title: 'The rose stage',
    category: 'Stage & Décor',
    alt: 'Rose-draped stage with golden thrones and crystal chandeliers',
    aspect: 'aspect-[3/4]',
  },
  {
    src: '/media/images/walima-stage.jpg',
    title: 'Walima in bloom',
    category: 'Stage & Décor',
    alt: 'Walima stage with a floral arch, sofa and chandeliers over round tables',
    aspect: 'aspect-[16/10]',
  },
  {
    src: '/media/images/entrance.jpg',
    title: 'The gateway at dusk',
    category: 'Venue',
    alt: 'Illuminated entrance gateway with a red carpet and string lights at dusk',
    aspect: 'aspect-[16/10]',
  },
  {
    src: '/media/images/bridal.jpg',
    title: 'Bridal, in gold & red',
    category: 'Bridal',
    alt: 'Bride in a red and gold embroidered outfit with gold jewellery',
    aspect: 'aspect-[3/4]',
  },
  {
    src: '/media/images/mehndi.jpg',
    title: 'Marigold mehfil',
    category: 'Mehndi',
    alt: 'Mehndi setup with marigold garlands, lanterns and colourful cushions',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/media/images/dawat.jpg',
    title: 'The dawat spread',
    category: 'Dining',
    alt: 'Pakistani feast with chicken biryani, qorma, karahi, naan and fresh salad',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/media/images/mithai.jpg',
    title: 'Mithai & more',
    category: 'Dining',
    alt: 'Gajar ka halwa, kheer, gulab jamun and zarda on brass platters',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/media/images/hall-detail.jpg',
    title: 'Candlelit tables',
    category: 'Dining',
    alt: 'Close view of a candlelit table with gold chargers and a rose centrepiece',
    aspect: 'aspect-[3/4]',
  },
]

export type MenuCategory = {
  id: string
  label: string
  blurb: string
  items: { name: string; note: string }[]
}

export const menu: MenuCategory[] = [
  {
    id: 'qorma-karahi',
    label: 'Qorma & Karahi',
    blurb: 'Slow-cooked gravies and sizzling karahis — the heart of every dawat.',
    items: [
      { name: 'Chicken Qorma', note: 'Browned onion, yoghurt and garam masala' },
      { name: 'Beef Qorma', note: 'Shahi-style gravy finished with kewra' },
      { name: 'Mutton Karahi', note: 'Tomato, green chilli and julienned ginger' },
      { name: 'Chicken Karahi', note: 'Cast-iron karahi with fresh coriander' },
      { name: 'Daal Makhani', note: 'Black urad simmered overnight with butter' },
    ],
  },
  {
    id: 'biryani-tandoor',
    label: 'Biryani & Tandoor',
    blurb: 'Aromatic rice and breads straight from the tandoor.',
    items: [
      { name: 'Chicken Biryani', note: 'Sella rice, saffron, aloo bukhara and fried onion' },
      { name: 'Mutton Pulao', note: 'Yakhni pulao with tender mutton shanks' },
      { name: 'Zeera Rice', note: 'Basmati tempered with cumin and whole spices' },
      { name: 'Roghni Naan', note: 'Sesame-topped, soft and buttery' },
      { name: 'Tandoori Naan', note: 'Baked fresh in the clay tandoor' },
      { name: 'Sheermal', note: 'Saffron-scented sweet flatbread' },
    ],
  },
  {
    id: 'mithai',
    label: 'Mithai & Desserts',
    blurb: 'The sweet ending every mehmaan waits for.',
    items: [
      { name: 'Gajar ka Halwa', note: 'Winter carrots, khoya, pistachio and silver leaf' },
      { name: 'Kheer', note: 'Slow-cooked rice kheer with cardamom and almonds' },
      { name: 'Gulab Jamun', note: 'Warm khoya dumplings in rose syrup' },
      { name: 'Rasmalai', note: 'Saffron milk with soft chenna patties' },
      { name: 'Zarda', note: 'Sweet saffron rice with dry fruit' },
      { name: 'Kulfi Falooda', note: 'Pistachio kulfi with rose falooda and vermicelli' },
    ],
  },
  {
    id: 'chai-sides',
    label: 'Chai & Sides',
    blurb: 'The finishing touches that keep the mehfil going.',
    items: [
      { name: 'Kashmiri Chai', note: 'Pink chai topped with crushed pistachio' },
      { name: 'Doodh Patti', note: 'Slow-brewed milk tea for the late hours' },
      { name: 'Mint Raita', note: 'Cooling yoghurt with roasted cumin' },
      { name: 'Green Salad', note: 'Cucumber, tomato, onion and lemon' },
      { name: 'Shahi Achar', note: 'House-made mixed pickle' },
    ],
  },
]

export type Testimonial = {
  quote: string
  name: string
  event: string
  initials: string
}

// NOTE: no testimonials are published yet — real guest reviews should be entered
// here (or via the admin dashboard) once available. Do not fill with invented names/quotes.
export const testimonials: Testimonial[] = []

export const bookingEventTypes = [
  'Walima & Reception',
  'Baraat & Sehra Bandi',
  'Mehndi Night',
  'Nikah',
  'Aqeeqa & Milad',
  'Birthdays & Family Dinners',
  'Other celebration',
] as const

export type BookingEventType = (typeof bookingEventTypes)[number]
