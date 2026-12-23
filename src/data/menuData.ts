export type ChapterId = 'beverages' | 'food' | 'more';
export type DietaryTag = 'J' | 'V' | 'R';
export type DietaryFilter = 'ALL' | DietaryTag;

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  kcal?: string;
  tags?: DietaryTag[];
  description?: string;
  note?: string;
  variants?: { label: string; tag?: DietaryTag; priceAdd?: string }[];
  featured?: boolean;
}

export interface MenuAddon {
  label: string;
  price: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  titleTag?: DietaryTag;
  subtitle?: string;
  items: MenuItem[];
  addonsTitle?: string;
  addons?: MenuAddon[];
  footnote?: string;
  fullWidth?: boolean;
}

export interface MenuChapter {
  id: ChapterId;
  number: string;
  label: string;
  verticalLabel: string;
  tagline: string;
  bgColor: string;
  surfaceTint: string;
  textColor: string;
  mutedColor: string;
  dividerColor: string;
  accentColor: string;
  isDark: boolean;
  categories: MenuCategory[];
}

export const MENU_CHAPTERS: MenuChapter[] = [
  {
    id: 'beverages',
    number: '01',
    label: 'Beverages',
    verticalLabel: 'BEVERAGES',
    tagline: 'Hand-whisked ceremonial matcha, 18-hour cold brews & slow manual pours.',
    bgColor: '#EAE0D5',
    surfaceTint: 'rgba(31, 27, 24, 0.04)',
    textColor: '#241F1C',
    mutedColor: '#5D534A',
    dividerColor: 'rgba(36, 31, 28, 0.14)',
    accentColor: '#9E3C2B',
    isDark: false,
    categories: [
      {
        id: 'matcha',
        title: 'Matcha',
        subtitle:
          'Japanese ceremonial grade matcha hand whisked to perfection. Recommended with almond/oat milk.',
        items: [
          {
            id: 'matcha-latte',
            name: 'Matcha Latte',
            price: '₹340',
            description: 'Hand whisked matcha with steamed milk.',
          },
          {
            id: 'iced-matcha-latte',
            name: 'Iced Matcha Latte',
            price: '₹360',
            description: 'Hand whisked matcha with iced milk.',
            featured: true,
          },
          {
            id: 'vanilla-iced-matcha-latte',
            name: 'Vanilla Iced Matcha Latte',
            price: '₹380',
            description: 'Iced matcha latte with the sweetness of vanilla.',
          },
          {
            id: 'strawberry-iced-matcha-latte',
            name: 'Strawberry Iced Matcha Latte',
            price: '₹380',
            description: 'Iced matcha latte with the sweetness of strawberry.',
          },
          {
            id: 'coconut-matcha-cloud',
            name: 'Coconut Matcha Cloud',
            price: '₹400',
            description:
              'Coconut water topped with foam made of coconut milk, matcha and vanilla.',
          },
        ],
      },
      {
        id: 'the-loma-signatures',
        title: 'The Loma Signatures',
        subtitle: 'House originals crafted behind our terracotta bar.',
        items: [
          {
            id: 'vietnamese-phin-coffee',
            name: 'The Vietnamese Phin Coffee',
            price: '₹320',
            note: 'aka Cà Phê Phin',
            description:
              'Original Vietnamese style iced coffee dripped on the rocks with condensed milk.',
            featured: true,
          },
          {
            id: 'whiskey-barrel-cold-brew',
            name: 'Whiskey Barrel Aged Cold Brew',
            price: '₹320',
            description: 'Whiskey barrel aged coffee brewed in cold water for 18 hrs.',
          },
          {
            id: 'cold-brew-whiskey-sour',
            name: 'Cold Brew Whiskey Sour',
            price: '₹350',
            description:
              'Whiskey barrel aged cold brew shaken with orange juice, lime juice and sugar syrup.',
          },
          {
            id: 'cinnamon-honey-cold-brew',
            name: 'Cinnamon Honey Cold Brew',
            price: '₹350',
            description: 'In-house cold brew with cinnamon infused honey and tonic water.',
          },
          {
            id: 'coconut-cloud-cold-brew',
            name: 'Coconut Cloud Cold Brew',
            price: '₹350',
            description: 'Classic cold brew topped with foam made of coconut milk and vanilla.',
            featured: true,
          },
        ],
      },
      {
        id: 'cold-brews',
        title: 'Cold Brews',
        subtitle: 'Batch brewed coffee steeped in cold water for 18 hours.',
        items: [
          {
            id: 'classic-cold-brew',
            name: 'Classic Cold Brew',
            price: '₹280',
            description: 'Classic black in-house cold brew with ice.',
          },
          {
            id: 'cold-brew-tonic',
            name: 'Cold Brew Tonic',
            price: '₹320',
            description: 'In-house cold brew with tonic water.',
          },
          {
            id: 'orange-cold-brew',
            name: 'Orange Cold Brew',
            price: '₹300',
            description: 'In-house cold brew with orange juice.',
          },
          {
            id: 'jaggery-oat-cold-brew',
            name: 'Jaggery Oat Cold Brew',
            price: '₹300',
            description: 'In-house cold brew with oat milk and jaggery syrup.',
          },
          {
            id: 'strawberry-cold-brew',
            name: 'Strawberry Cold Brew',
            price: '₹340',
            description: 'In-house cold brew with strawberry syrup and tonic water.',
          },
        ],
      },
      {
        id: 'manual-brews',
        title: 'Manual Brews',
        subtitle:
          'Freshly brewed black coffee in a slower manual process. Ask the barista for available bean options.',
        items: [
          {
            id: 'french-press',
            name: 'French Press',
            price: '₹240+',
            description: 'Freshly ground beans brewed in a French Press. Tastes bold and distinct.',
          },
          {
            id: 'pour-over',
            name: 'Pour Over',
            price: '₹240+',
            description:
              'Freshly ground beans brewed in a V60 dripper. Tastes light and flavourful.',
          },
          {
            id: 'iced-pour-over',
            name: 'Iced Pour Over',
            price: '₹260+',
            description:
              'Freshly ground beans brewed in a V60 dripper over ice. Tastes light and flavourful.',
          },
        ],
      },
      {
        id: 'hot-chocolates',
        title: 'Hot Chocolates',
        subtitle: 'Made with in-house Belgian chocolate ganache.',
        items: [
          {
            id: 'classic-hot-chocolate',
            name: 'Classic Hot Chocolate',
            price: '₹320',
            description: 'Belgian dark chocolate melted into hot milk.',
          },
          {
            id: 'cinnamon-hot-chocolate',
            name: 'Cinnamon Hot Chocolate',
            price: '₹340',
            description: 'Hot chocolate with cinnamon twist.',
          },
          {
            id: 'salted-caramel-hot-chocolate',
            name: 'Salted Caramel Hot Chocolate',
            price: '₹340',
            description: 'Hot chocolate with the sweetness of salted caramel.',
          },
        ],
      },
      {
        id: 'hot-teas',
        title: 'Hot Teas',
        subtitle: 'Freshly brewed hot teas served in a teapot.',
        items: [
          {
            id: 'english-breakfast-tea',
            name: 'English Breakfast Tea',
            price: '₹240',
            description: 'Freshly brewed blend of bold black tea leaves.',
          },
          {
            id: 'darjeeling-green-tea',
            name: 'Darjeeling Green Tea',
            price: '₹240',
            description: 'Freshly brewed soothing green tea.',
          },
          {
            id: 'jasmine-green',
            name: 'Jasmine Green',
            price: '₹240',
            description: 'Freshly brewed blend of green tea and dried jasmine flowers.',
          },
          {
            id: 'rose-peppermint',
            name: 'Rose Peppermint',
            price: '₹240',
            description: 'Freshly brewed blend of rose petals and peppermint leaves.',
          },
          {
            id: 'chamomile-peppermint-lavender',
            name: 'Chamomile Peppermint Lavender',
            price: '₹240',
            description:
              'Freshly brewed blend of chamomile flowers, peppermint leaves and lavender buds.',
          },
        ],
      },
      {
        id: 'classic-hot-coffee',
        title: 'Classic Hot Coffee',
        subtitle: 'Espresso based hot beverages made with our house blend.',
        items: [
          {
            id: 'espresso',
            name: 'Espresso',
            price: '₹200',
            description: 'A bold and flavourful shot of espresso.',
          },
          {
            id: 'americano',
            name: 'Americano',
            price: '₹200',
            description: 'Espresso with hot water.',
          },
          {
            id: 'cappuccino',
            name: 'Cappuccino',
            price: '₹220',
            description: 'Espresso with frothy steamed milk.',
          },
          {
            id: 'latte',
            name: 'Latte',
            price: '₹240',
            description: 'Espresso with silky steamed milk.',
          },
          {
            id: 'flat-white',
            name: 'Flat White',
            price: '₹220',
            description: 'Espresso with steamed milk.',
          },
          {
            id: 'cortado',
            name: 'Cortado',
            price: '₹220',
            description: 'Espresso with equal part of steamed milk.',
          },
          {
            id: 'macchiato',
            name: 'Macchiato',
            price: '₹220',
            description: 'Espresso topped with milk foam.',
          },
          {
            id: 'bombon',
            name: 'Bombon',
            price: '₹240',
            description: 'Sweet condensed milk layered with espresso and milk foam.',
          },
          {
            id: 'spanish-latte',
            name: 'Spanish Latte',
            price: '₹270',
            description: 'Espresso and sweet condensed milk with silky steamed milk.',
          },
          {
            id: 'mocha',
            name: 'Mocha',
            price: '₹290',
            description: 'Espresso and Belgian dark chocolate with silky steamed milk.',
          },
        ],
      },
      {
        id: 'classic-iced-coffee',
        title: 'Classic Iced Coffee',
        subtitle: 'Espresso based iced beverages made with our house blend.',
        items: [
          {
            id: 'iced-espresso',
            name: 'Iced Espresso',
            price: '₹220',
            description: 'A bold and flavourful shot of espresso on the rocks.',
          },
          {
            id: 'iced-americano',
            name: 'Iced Americano',
            price: '₹220',
            description: 'Espresso with iced water.',
          },
          {
            id: 'aerocano',
            name: 'Aerocano',
            price: '₹240',
            description: 'Espresso and brown sugar steamed with ice.',
          },
          {
            id: 'iced-cappuccino',
            name: 'Iced Cappuccino',
            price: '₹240',
            description: 'Espresso with iced milk and foam.',
          },
          {
            id: 'iced-latte',
            name: 'Iced Latte',
            price: '₹260',
            description: 'Espresso with iced milk.',
          },
          {
            id: 'classic-cold-coffee',
            name: 'Classic Cold Coffee',
            price: '₹280',
            description: 'Classic blended cold coffee with milk and sugar syrup.',
          },
          {
            id: 'iced-bombon',
            name: 'Iced Bombon',
            price: '₹260',
            description: 'Sweet condensed milk layered with espresso and milk foam on ice.',
          },
          {
            id: 'iced-spanish-latte',
            name: 'Iced Spanish Latte',
            price: '₹290',
            description: 'Espresso and sweet condensed milk with iced milk.',
          },
          {
            id: 'iced-mocha',
            name: 'Iced Mocha',
            price: '₹310',
            description: 'Espresso and Belgian dark chocolate with iced milk.',
          },
          {
            id: 'affogato',
            name: 'Affogato',
            price: '₹280',
            description: 'Espresso poured on vanilla ice cream.',
          },
        ],
      },
      {
        id: 'flavoured-hot-coffee',
        title: 'Flavoured Hot Coffee',
        items: [
          {
            id: 'caramel-latte',
            name: 'Caramel Latte',
            price: '₹260',
            description: 'Silky textured latte with the sweetness of caramel.',
          },
          {
            id: 'hazelnut-latte',
            name: 'Hazelnut Latte',
            price: '₹260',
            description: 'Silky textured latte with the sweetness of hazelnut.',
          },
          {
            id: 'cinnamon-latte',
            name: 'Cinnamon Latte',
            price: '₹260',
            description: 'Silky textured latte with a cinnamon twist.',
          },
          {
            id: 'biscoff-latte',
            name: 'Biscoff Latte',
            price: '₹300',
            description: 'Silky textured latte with the goodness of Biscoff.',
          },
          {
            id: 'sea-salt-mocha',
            name: 'Sea Salt Mocha',
            price: '₹300',
            description: 'A rich combination of salted Belgian chocolate with coffee.',
          },
        ],
      },
      {
        id: 'flavoured-iced-coffee',
        title: 'Flavoured Iced Coffee',
        items: [
          {
            id: 'caramel-iced-latte',
            name: 'Caramel Iced Latte',
            price: '₹280',
            description: 'Iced latte with the sweetness of caramel.',
          },
          {
            id: 'vanilla-iced-latte',
            name: 'Vanilla Iced Latte',
            price: '₹280',
            description: 'Iced latte with the sweetness of vanilla.',
          },
          {
            id: 'vietnamese-shaken',
            name: 'Vietnamese Shaken',
            price: '₹300',
            description: 'Espresso and sweet condensed milk shaken with ice.',
          },
        ],
      },
      {
        id: 'frappes',
        title: 'Frappes',
        subtitle: 'Blended coffee beverages topped with whipped cream.',
        items: [
          {
            id: 'salted-caramel-frappe',
            name: 'Salted Caramel Frappe',
            price: '₹330',
            description: 'Creamy cold coffee blended with salted caramel.',
          },
          {
            id: 'mocha-frappe',
            name: 'Mocha Frappe',
            price: '₹350',
            description: 'Creamy cold coffee blended with Belgian chocolate.',
          },
          {
            id: 'sea-salt-mocha-frappe',
            name: 'Sea Salt Mocha Frappe',
            price: '₹350',
            description: 'Creamy cold coffee blended with salted Belgian chocolate.',
          },
          {
            id: 'hazelnut-frappe',
            name: 'Hazelnut Frappe',
            price: '₹330',
            description: 'Creamy cold coffee blended with hazelnut syrup.',
          },
          {
            id: 'biscoff-frappe',
            name: 'Biscoff Frappe',
            price: '₹350',
            description: 'Creamy cold coffee blended with Biscoff spread.',
          },
        ],
        addonsTitle: 'Beverage Add-Ons',
        addons: [
          { label: 'Extra Espresso', price: '₹50' },
          { label: 'Almond Milk', price: '₹50' },
          { label: 'Oat Milk', price: '₹50' },
          { label: 'Hazelnut / Vanilla / Caramel', price: '₹30 each' },
          { label: 'Whipped Cream', price: '₹50' },
          { label: 'Isopure Whey Protein (40gms)', price: '₹100' },
        ],
      },
      {
        id: 'coolers',
        title: 'Coolers',
        items: [
          {
            id: 'lemon-iced-tea',
            name: 'Lemon Iced Tea',
            price: '₹260',
            description: 'Refreshing shaken lemon iced tea.',
          },
          {
            id: 'peach-iced-tea',
            name: 'Peach Iced Tea',
            price: '₹260',
            description: 'Refreshing shaken peach iced tea.',
          },
          {
            id: 'mojito',
            name: 'Mojito',
            price: '₹280',
            description: 'Fresh lemon and mint with fizzy soda.',
          },
          {
            id: 'watermelon-mint-mojito',
            name: 'Watermelon Mint Mojito',
            price: '₹300',
            description: 'Fresh watermelon juice with lemon, mint and soda.',
          },
          {
            id: 'classic-lemonade',
            name: 'Classic Lemonade',
            price: '₹260',
            description: 'Classic drink made with fresh lemons and sugar syrup.',
          },
        ],
      },
      {
        id: 'shakes',
        title: 'Shakes',
        subtitle: 'Thick velvety premium farmfresh milk based shakes.',
        items: [
          {
            id: 'chocolate-shake',
            name: 'Chocolate Shake',
            price: '₹320',
            description: 'Rich milkshake made with in-house Belgian chocolate ganache.',
          },
          {
            id: 'strawberry-shake',
            name: 'Strawberry Shake',
            price: '₹280',
            description: 'A sweet strawberry milkshake.',
          },
          {
            id: 'banana-caramel-shake',
            name: 'Banana Caramel Shake',
            price: '₹280',
            description: 'A heavy banana milkshake with the sweetness of caramel.',
          },
          {
            id: 'oreo-shake',
            name: 'Oreo Shake',
            price: '₹300',
            description: 'A refreshing shake packed with chocolate cookie flavour.',
          },
          {
            id: 'kitkat-shake',
            name: 'Kitkat Shake',
            price: '₹300',
            description: 'Cold, creamy, and packed with classic KitKat crunch.',
          },
          {
            id: 'biscoff-shake',
            name: 'Biscoff Shake',
            price: '₹320',
            description: 'The ultimate smooth shake for cookie butter lovers.',
          },
          {
            id: 'protein-shake',
            name: 'Protein Shake',
            price: '₹350',
            description: 'Powerpacked 30gm protein isolate shake with Oat Milk.',
          },
        ],
      },
      {
        id: 'old-school',
        title: 'Old School',
        subtitle: 'Classic Indian beverages that will never get old.',
        items: [
          {
            id: 'classic-filter-coffee',
            name: 'Classic Filter Coffee',
            price: '₹180',
            description: 'South Indian coffee decoction with hot milk and sugar.',
          },
          {
            id: 'iced-filter-coffee',
            name: 'Iced Filter Coffee',
            price: '₹200',
            description: 'South Indian coffee decoction with iced milk and sugar.',
          },
          {
            id: 'masala-chai',
            name: 'Masala Chai',
            price: '₹180',
            description: 'Classic hot chai with milk, sugar and spices.',
          },
          {
            id: 'elaichi-chai',
            name: 'Elaichi Chai',
            price: '₹180',
            description: 'Classic hot chai with milk, sugar and cardamom.',
          },
          {
            id: 'buttermilk',
            name: 'Buttermilk',
            price: '₹180',
            description: 'Cool buttermilk with spices.',
          },
        ],
      },
    ],
  },
  {
    id: 'food',
    number: '02',
    label: 'Food',
    verticalLabel: 'FOOD',
    tagline: 'Pure-vegetarian daytime plates crafted with thoughtful Jain & Vegan options.',
    bgColor: '#9E3C2B',
    surfaceTint: 'rgba(247, 241, 232, 0.08)',
    textColor: '#F7F1E8',
    mutedColor: 'rgba(247, 241, 232, 0.86)',
    dividerColor: 'rgba(247, 241, 232, 0.24)',
    accentColor: '#F5DFC2',
    isDark: true,
    categories: [
      {
        id: 'smoothie-bowls',
        title: 'Smoothie Bowls',
        titleTag: 'J',
        items: [
          {
            id: 'oats-banana-nuts-chocolate',
            name: 'Oats, Banana, Nuts & Chocolate',
            price: '₹300',
            kcal: '350 kcal',
            tags: ['J'],
            description:
              'Hearty, nourishing bowl with creamy banana, crunchy nuts, oats, and a hint of chocolate.',
          },
          {
            id: 'chia-kiwi-banana',
            name: 'Chia, Kiwi, Banana',
            price: '₹300',
            kcal: '210 kcal',
            tags: ['J'],
            description:
              'Refreshing, nutrient-rich blend with tangy kiwi, sweet banana, honey, and chia seeds.',
          },
          {
            id: 'mixed-berries',
            name: 'Mixed Berries',
            price: '₹300',
            kcal: '350 kcal',
            tags: ['J'],
            description: 'Vibrant, antioxidant-rich bowl with seasonal berries and honey.',
          },
        ],
      },
      {
        id: 'brunch-platter',
        title: 'Brunch Platter',
        subtitle: 'Everything we love about slow mornings on one table.',
        items: [
          {
            id: 'all-day-brunch-platter',
            name: 'All Day Brunch Platter',
            price: '₹600',
            description:
              'Small portion smoothie bowl, paneer bhurjee croissant sandwich, and tea cakes with americano / cappuccino / protein shake.',
          },
        ],
      },
      {
        id: 'soups',
        title: 'Slow Simmered Comforts',
        subtitle: 'Warm, soothing soups prepared fresh.',
        items: [
          {
            id: 'blush-tomato',
            name: 'Blush Tomato',
            price: '₹225',
            kcal: '150 kcal',
            tags: ['J'],
            description: 'Creamy velvety, slow-cooked tomato soup—rich, tangy & comforting.',
          },
          {
            id: 'the-mushroom-cappuccino',
            name: 'The Mushroom Cappuccino',
            price: '₹250',
            kcal: '180 kcal',
            tags: ['R'],
            description: 'Creamy mushroom soup with a light frothy finish—earthy and smooth.',
          },
          {
            id: 'lemon-coriander-infusion',
            name: 'Lemon Coriander Infusion',
            price: '₹225',
            kcal: '80 kcal',
            tags: ['V', 'J'],
            description: 'Light, refreshing broth with citrusy notes and gentle spice.',
          },
        ],
      },
      {
        id: 'exotic-salads',
        title: 'Exotic Salads',
        items: [
          {
            id: 'classic-caesar-salad',
            name: 'Classic Caesar Salad',
            price: '₹300',
            kcal: '250 kcal',
            tags: ['J'],
            description:
              'Crisp lettuce in creamy parmesan dressing with garlic notes, croutons, and bell peppers.',
          },
          {
            id: 'citra-bowl-ensalada',
            name: 'Citra Bowl Ensalada',
            price: '₹330',
            kcal: '250 kcal',
            tags: ['V', 'J'],
            description:
              'Refreshing medley of greens with citrus dressing—light, bright, and revitalizing.',
          },
          {
            id: 'aegean-quinoa-salad',
            name: 'Aegean Quinoa & Vegetable Medley Salad',
            price: '₹350',
            kcal: '190 kcal',
            tags: ['V', 'J'],
            description:
              'Wholesome quinoa paired with fresh vegetables in a mustard-lemon dressing.',
          },
        ],
      },
      {
        id: 'on-breads',
        title: 'On Breads',
        items: [
          {
            id: 'og-cheese-chilli-toast',
            name: 'The OG Cheese Chilli Toast',
            price: '₹250',
            kcal: '330 kcal',
            tags: ['J'],
            description: 'Crispy toast loaded with melted cheese and a spicy chilli kick.',
          },
          {
            id: 'classic-cheese-garlic-bread',
            name: 'Classic Cheese Garlic Bread',
            price: '₹250',
            kcal: '375 kcal',
            description:
              'Soft, buttery bread infused with garlic and loaded with gooey mozzarella.',
          },
          {
            id: 'butter-podi-open-toast',
            name: 'Butter Podi Open Toast',
            price: '₹200',
            kcal: '300 kcal',
            description: 'South Indian-inspired delight with aromatic podi and melted butter.',
          },
          {
            id: 'avocado-sourdough-toast',
            name: 'Avocado Sourdough Toast',
            price: '₹350',
            kcal: '330 / 375 kcal',
            tags: ['R', 'V'],
            description: 'Creamy avocado on toasted bread (vegan option in French loaf).',
            note: 'Spread options: Thecha Avocado Spread (J) · Classic Avocado Feta Cheese (+₹100)',
            featured: true,
          },
        ],
      },
      {
        id: 'between-breads',
        title: 'Between Breads',
        subtitle: 'Multigrain paninis, house burgers & mini slider trays.',
        items: [
          {
            id: 'grilled-pesto-multigrain-panini',
            name: 'Grilled Pesto Multigrain Panini',
            price: '₹280',
            kcal: '300 kcal',
            description: 'Wholesome multigrain panini layered with fresh pesto—herby & crisp.',
          },
          {
            id: 'crusted-cottage-cheese-panini',
            name: 'Crusted Cottage Cheese Multigrain Panini',
            price: '₹280',
            kcal: '380 kcal',
            tags: ['R', 'J'],
            description: 'Crispy-coated paneer tucked in multigrain bread.',
          },
          {
            id: 'fire-roasted-masala-panini',
            name: 'Fire Roasted Masala Multigrain Panini',
            price: '₹280',
            kcal: '390 kcal',
            tags: ['R', 'V'],
            description: 'Spicy Bombay masala twist served with veggies in a panini.',
          },
          {
            id: 'molten-masala-tikki-burger',
            name: 'Molten Masala Tikki Burger',
            price: '₹330',
            kcal: '420 kcal',
            tags: ['R'],
            description: 'Classic aloo pattie burger with in-house spiced tikki, sauces, and fillings.',
          },
          {
            id: 'cottage-cheese-crunch-burger',
            name: 'Cottage Cheese Crunch Burger',
            price: '₹330',
            kcal: '420 kcal',
            tags: ['J'],
            description: 'Crispy paneer pattie with fresh veggies and sauces.',
          },
          {
            id: 'the-loma-signature-burger',
            name: 'The Loma Signature Burger',
            price: '₹350',
            kcal: '380 kcal',
            tags: ['J', 'R'],
            description: 'House-special green pea pattie burger—ultimate crowd favorite.',
          },
          {
            id: 'tiny-treat-tray',
            name: 'Tiny Treat Tray',
            price: '₹350',
            kcal: '420 kcal',
            tags: ['J', 'R'],
            description: 'Indianised mini sliders — beetroot, hara-bhara kebab & falafel patties.',
            featured: true,
          },
        ],
      },
    ],
  },
  {
    id: 'more',
    number: '03',
    label: '&More',
    verticalLabel: '&MORE',
    tagline: 'Shareable tapas, warm bowls, artisan pizzas, pastas & all-day comforts.',
    bgColor: '#2A2A27',
    surfaceTint: 'rgba(247, 241, 232, 0.05)',
    textColor: '#F7F1E8',
    mutedColor: 'rgba(247, 241, 232, 0.72)',
    dividerColor: 'rgba(247, 241, 232, 0.14)',
    accentColor: '#C29B6B',
    isDark: true,
    categories: [
      {
        id: 'tapas',
        title: 'Tapas',
        subtitle: 'Wraps, small plates & platters made to pass around the table.',
        fullWidth: true,
        items: [
          {
            id: 'paneer-tikka-kathi-roll',
            name: 'Paneer Tikka Kathi Roll',
            price: '₹300',
            kcal: '250 kcal',
            tags: ['J'],
            description: 'Smoky paneer tikka wrapped in a soft roll.',
            note: 'Wholewheat Wrap +₹50',
          },
          {
            id: 'hummus-falafel-shawarma',
            name: 'Hummus Falafel Shawarma',
            price: '₹325',
            kcal: '320 kcal',
            tags: ['J', 'R'],
            description: 'Crispy falafel with creamy hummus wrapped in soft bread.',
            note: 'Wholewheat Wrap +₹50',
          },
          {
            id: 'garlic-mushroom-wrap',
            name: 'Garlic Mushroom Wrap',
            price: '₹350',
            kcal: '330 kcal',
            tags: ['R'],
            description: 'Garlicky mushrooms with a hint of truffle.',
            note: 'Wholewheat Wrap +₹50',
          },
          {
            id: 'paneer-popcorn',
            name: 'Paneer Popcorn',
            price: '₹300',
            kcal: '400 kcal',
            tags: ['J'],
            description: 'Crispy and tangy fried cottage cheese bites.',
          },
          {
            id: 'jalapeno-cheese-blast',
            name: 'Jalapeno Cheese Blast',
            price: '₹300',
            kcal: '400 kcal',
            tags: ['J'],
            description: 'Golden fried jalapeño and two-cheese bites with continental herbs.',
          },
          {
            id: 'khari-bruschetta',
            name: 'Khari Bruschetta',
            price: '₹280',
            kcal: '360 kcal',
            tags: ['J', 'V'],
            description:
              'Flaky khari layered with tomatoes, basil, and olives in cheesy garlic setting.',
            featured: true,
          },
          {
            id: 'guacamole-platter',
            name: 'Guacamole Platter',
            price: '₹400',
            kcal: '300 kcal',
            tags: ['V'],
            description: 'Freshly crushed avocado with nachos, toasties, and crisp veggie sticks.',
          },
          {
            id: 'hummus-falafel-platter',
            name: 'Hummus Falafel Platter',
            price: '₹400',
            kcal: '300 kcal',
            tags: ['V'],
            description: 'Fresh creamy hummus with falafel, toasties, and crisp veggie sticks.',
          },
          {
            id: 'mexican-cottage-cheese-roll',
            name: 'Mexican Cottage Cheese Roll',
            price: '₹380',
            kcal: '250 kcal',
            description: 'Exotic vegetables and seasoned cheese rolled into a soft wrap.',
          },
          {
            id: 'aubergine-medallions',
            name: 'Aubergine Medallions',
            price: '₹300',
            kcal: '320 kcal',
            description: 'Crisp aubergine tikki topped with a delicate, cheese-laced finish.',
          },
          {
            id: 'crispy-kurdai-masala',
            name: 'Crispy Kurdai Masala',
            price: '₹300',
            kcal: '280 kcal',
            description:
              'Light, crunchy kurdai tossed in sweet-spicy honey mustard glaze with fresh veggies.',
          },
        ],
      },
      {
        id: 'bowls',
        title: 'Bowls',
        items: [
          {
            id: 'pad-thai-noodle-bowl',
            name: 'Pad Thai Noodle Bowl',
            price: '₹375',
            kcal: '350 kcal',
            tags: ['V'],
            description:
              'Flat rice noodles tossed with exotic vegetables, peanuts, and Thai herbs.',
          },
          {
            id: 'mexican-rice-bowl',
            name: 'Mexican Rice Bowl',
            price: '₹425',
            kcal: '350 kcal',
            tags: ['R', 'V'],
            description:
              'Herbed rice with bell peppers, corn, beans, and paneer in bold Mexican sauce.',
          },
          {
            id: 'peri-peri-rice-bowl',
            name: 'Peri Peri Rice Bowl',
            price: '₹425',
            kcal: '350 kcal',
            tags: ['J', 'V'],
            description: 'Peri peri rice topped with cottage cheese in a creamy, spiced sauce.',
          },
          {
            id: 'spinach-luxe-bowl',
            name: 'Spinach Luxe Bowl with Soft Cottage Cheese',
            price: '₹375',
            kcal: '300 kcal',
            tags: ['R'],
            description: 'Grilled peri peri paneer paired with a rich, velvety spinach soupy gravy.',
          },
        ],
      },
      {
        id: 'pizza',
        title: 'Pizza',
        subtitle: 'Served in 8" / 10" hand-stretched bases.',
        items: [
          {
            id: 'classic-margherita',
            name: 'Classic Margherita',
            price: '₹375 / ₹575',
            kcal: '500 / 750 kcal',
            tags: ['J'],
            description: 'Rich tomato base with melty mozzarella.',
          },
          {
            id: 'smoked-cottage-cheese',
            name: 'Smoked Cottage Cheese',
            price: '₹470 / ₹670',
            kcal: '500 / 750 kcal',
            tags: ['J'],
            description: 'Smoked paneer cubes, onions & capsicum with aromatic Indian spices.',
          },
          {
            id: 'veggie-harvest',
            name: 'Veggie Harvest',
            price: '₹470 / ₹670',
            kcal: '500 / 750 kcal',
            tags: ['J'],
            description: 'Broccoli, mushrooms, corn, bell peppers, and red onions.',
          },
          {
            id: 'the-green-garden',
            name: 'The Green Garden',
            price: '₹470 / ₹670',
            kcal: '500 / 750 kcal',
            tags: ['R'],
            description: 'Silky garlic-spinach base with broccoli florets and soft paneer cubes.',
          },
        ],
        addonsTitle: 'Pizza Add-Ons (₹50 each)',
        addons: [
          { label: 'Olives', price: '₹50' },
          { label: 'Sundried Tomatoes', price: '₹50' },
          { label: 'Jalapenos', price: '₹50' },
          { label: 'Feta Cheese', price: '₹50' },
        ],
      },
      {
        id: 'pasta',
        title: 'Pasta',
        subtitle: 'All pasta plates served warm at ₹425.',
        items: [
          {
            id: 'classic-alfredo',
            name: 'Classic Alfredo',
            price: '₹425',
            kcal: '450 kcal',
            tags: ['J'],
            description: 'Tender pasta in a rich, buttery white sauce with exotic vegetables.',
          },
          {
            id: 'desi-garlic-chilli-spaghetti',
            name: 'Desi Garlic Chilli Spaghetti',
            price: '₹425',
            kcal: '350 kcal',
            tags: ['V', 'R'],
            description: 'Spaghetti sautéed in EVOO, toasted garlic, and fiery chillies.',
          },
          {
            id: 'red-masala-magic',
            name: 'Red Masala Magic',
            price: '₹425',
            kcal: '450 kcal',
            tags: ['J', 'R'],
            description: 'Macaroni in tangy tomato sauce with traditional Indian spices.',
          },
          {
            id: 'pink-sauce',
            name: 'Pink Sauce',
            price: '₹425',
            kcal: '450 kcal',
            tags: ['J'],
            description:
              'Choice of pasta in a blend of creamy alfredo and tangy tomato with seasonal veggies.',
          },
          {
            id: 'creamy-peri-peri-penne',
            name: 'Creamy Peri Peri Penne',
            price: '₹425',
            kcal: '450 kcal',
            tags: ['J'],
            description: 'Al dente penne folded into lush Alfredo with zesty peri-peri spice blend.',
          },
        ],
      },
      {
        id: 'all-day-comforts',
        title: 'All Day Comforts',
        subtitle: 'No Calorie Conscience.',
        items: [
          {
            id: 'maggi-bowls',
            name: 'Maggi Bowls',
            price: '₹145',
            tags: ['V'],
            description: 'Classic comfort bowls built your way.',
            variants: [
              { label: 'Classic Butter', tag: 'V' },
              { label: 'Cheesy Volcano', priceAdd: '+₹40' },
              { label: 'Desi Tadka', tag: 'V', priceAdd: '+₹40' },
              { label: 'Veggie Loaded', priceAdd: '+₹40' },
            ],
          },
          {
            id: 'fries',
            name: 'Fries',
            price: '₹160',
            description: 'Crisp golden fries tossed fresh to order.',
            variants: [
              { label: 'Classic Salted' },
              { label: 'Peri Peri', priceAdd: '+₹20' },
              { label: 'The OG Thecha', priceAdd: '+₹20' },
              { label: 'Two Cheese Garlic', priceAdd: '+₹50' },
            ],
          },
        ],
      },
      {
        id: 'healthy-comforts',
        title: 'Healthy Comforts',
        items: [
          {
            id: 'sauteed-veggies',
            name: 'Sauteed Veggies',
            price: '₹300',
            description: 'Seasonal vegetables lightly tossed to order.',
            note: 'Add Cottage Cheese +₹40',
          },
        ],
        footnote:
          'Desserts — Let us tempt you. Premium indulgence showcased daily at the front desk.',
      },
    ],
  },
];
