import type { ReactElement } from "react";
import { Flame, type LucideIcon } from "lucide-react";

import { BurgerIcon } from "@/components/icons/BurgerIcon";
import { BeerIcon } from "@/components/icons/BeerIcon";
import { FriesIcon } from "@/components/icons/FriesIcon";
import { SundaeIcon } from "@/components/icons/SundaeIcon";
import { BaconIcon, CheeseIcon, JalapenoIcon, OnionIcon, PickleIcon, SauceIcon } from "@/components/icons/AddonIcons";

export type MenuIcon = LucideIcon | ((props: { className?: string; strokeWidth?: number }) => ReactElement);

export type MenuItem = {
  name: string;
  description?: string;
  /** Optional sub-section heading (Beer, Smoothies, Sundae...) */
  group?: string;
  /** Description shown once under the group heading */
  groupDescription?: string;
  /** Brand name shown on the same line as the group heading (ex. Kura Kura) */
  groupSubtitle?: string;
  /** Small handwritten label next to `groupSubtitle` (ex. on tap) */
  groupSubtitleNote?: string;
  /** Single handwritten label on the group subtitle line, above the price columns (ex. small / large) */
  groupPriceNote?: string;
  /** Small handwritten note next to the name (on tap, M / L, 4 pcs / 8 pcs...) */
  note?: string;
  /** Shows the gluten-free badge next to the name */
  glutenFree?: boolean;
  /** Optional icon shown right after the name (flame, chili pepper...) */
  icon?: MenuIcon;
  /** Single price column */
  price?: string;
  /** Multi-column prices, matching `priceColumns` order */
  prices?: string[];
  /** Handwritten labels shown above each price column (ex. small / large) */
  priceLabels?: string[];
  /** Keeps the item in the code but hides it from the site */
  hidden?: boolean;
};

export type MenuExtra = {
  /** Optional: some extras show only a price (ex. "Add vanilla ice cream") */
  name?: string;
  price?: string;
  icon?: MenuIcon;
  /** Optional short description shown under the name (ex. sauces) */
  description?: string;
};

export type MenuCategory = {
  id: string;
  title: string;
  icon: MenuIcon;
  tagline: string;
  /** Handwritten column headers shown top-right above the prices */
  priceColumns?: string[];
  items: MenuItem[];
  /** Navy footer block (add-ons, sauces...) */
  extras?: {
    title: string;
    items: MenuExtra[];
    /** Force a 3-per-row centered layout in the extras block */
    columns?: number;
    /** Group title whose line hosts the compact extras note inline (handwritten style) */
    inlineGroup?: string;
    /** Keeps the block in the code but hides it from the site */
    hidden?: boolean;
  };
  /** Small note displayed at the bottom of the card */
  footnote?: string;
};

/**
 * Single place to edit the menu content.
 * Add / remove items freely — the UI adapts.
 */
const allMenuCategories: MenuCategory[] = [
  {
    id: "burgers",
    title: "Burgers",
    icon: BurgerIcon,
    tagline: "Smash beef, chicken or veggie, all on our Potato Buns.",
    priceColumns: ["Make it", "Double"],
    items: [
      {
        group: "SMASH BURGER",
        name: "Hamburger",
        description: "Wagyu beef patty, onions, pickles, ketchup,  mayo & yellow mustard",
        prices: ["89K", "+40K"],
      },
      {
        group: "SMASH BURGER",
        name: "Cheeseburger",
        description: "Wagyu beef patty, cheddar, onions, pickles & TPBC* sauce",
        prices: ["105K", "+45K"],
      },
      {
        group: "SMASH BURGER",
        name: "The Spicy",
        icon: Flame,
        description: "Wagyu beef patty, cheddar, onions, pickled jalapeños, fresh green Lombok chili, spicy mayo sauce",
        prices: ["115K", "+45K"],
      },
      {
        group: "SMASH BURGER",
        name: "Bacon & Cheese",
        description: "Wagyu beef patty, cheddar, crispy bacon, caramelized onions & smoky sauce",
        prices: ["125K", "+45K"],
      },
      {
        group: "CHICKEN BURGER",
        name: "Crispy Chicken",
        description: "Crispy chicken, lettuce, pickles, ranch sauce",
        price: "89K",
      },
      {
        group: "CHICKEN BURGER",
        name: "Spicy Chicken",
        icon: JalapenoIcon,
        description: "Grilled chicken, cheddar, caramelized onions, pickled jalapeño, lettuce & spicy mayo",
        price: "95K",
      },
      {
        group: "VEGETARIAN BURGER",
        name: "Tempeh Burger",
        description: "Crispy tempeh, lettuce, pickles & ranch sauce",
        price: "79K",
      },
      {
        group: "VEGETARIAN BURGER",
        name: "Spicy Tempeh Burger",
        icon: JalapenoIcon,
        description: "Crispy tempeh, caramelized onions, pickled jalapeño, lettuce & spicy mayo",
        price: "82K",
      },
    ],
    extras: {
      title: "EXTRAS",
      columns: 3,
      items: [
        { name: "Jalapeño", price: "8K", icon: JalapenoIcon },
        { name: "Cheddar", price: "20K", icon: CheeseIcon },
        { name: "Bacon", price: "25K", icon: BaconIcon },
        { name: "Onions", price: "6K", icon: OnionIcon },
        { name: "Pickles", price: "8K", icon: PickleIcon },
      ],
    },
    footnote: "TPBC* : House Sauce\nPrices include tax and service",
  },
  {
    id: "sides",
    title: "SIDES",
    icon: FriesIcon,
    tagline: "Fries, loaded fries and tenders.",
    items: [
      {
        name: "Fries",
        note: "Regular / Large",
        glutenFree: true,
        prices: ["35K", "48K"],
        description: "served with ketchup sauce",
      },
      {
        name: "Chicken Loaded Fries",
        note: "GFO*",
        description: "French fries, crispy chicken tenders, onions, pickles, ranch sauce & cheddar sauce",
        price: "85K",
      },
      {
        name: "Bacon Loaded Fries",
        note: "GFO*",
        description: "French fries, cheddar sauce, crispy bacon, onions, pickles jalapeños & spicy mayo ",
        price: "79K",
      },

      {
        name: "Chicken Tenders",
        glutenFree: true,
        description: "served with your choice of house made sauce we recommend the ranch sauce",
        price: "58K",
      },
      {
        name: "Tempeh Loaded Fries",
        note: "GFO*",
        description: "French fries, crispy tempeh, pickles, onions, cheddar sauce & ranch sauce",
        price: "75K",
      },
      {
        name: "TPBC Tempeh Loaded Fries",
        note: "GFO*",
        description: "French fries, crispy tempeh, onions, pickled jalapeños, cheddar sauce & TPBC sauce",
        price: "69K",
      },
      { name: "Chili Cheese", note: "Coming soon", glutenFree: true, price: "-", hidden: true },
    ],
    extras: {
      title: "HOUSE-MADE SAUCE",
      columns: 3,
      items: [
        { name: "TPBC Sauce", price: "15K", icon: SauceIcon, description: "our secret sauce" },
        { name: "Ranch Sauce", price: "15K", icon: SauceIcon, description: "rich & creamy with fresh herbs" },
        { name: "Smoky Sauce", price: "15K", icon: SauceIcon, description: "our twist on classic BBQ sauce" },
        { name: "Spicy Mayo Sauce", price: "15K", icon: SauceIcon, description: "creamy mayo with a spicy kick" },
        { name: "Cheddar Sauce", price: "15K", icon: SauceIcon, description: "creamy & cheesy" },
      ],
    },
    footnote: "Gluten free\n  GFO*: gluten free option without Cheddar sauce\nPrices include tax and service ",
  },
  {
    id: "drinks",
    title: "DRINKS",
    icon: BeerIcon,
    tagline: "Beers, Santai, fresh drinks, soda and sparkling water.",
    items: [
      {
        group: "BEER",
        groupSubtitle: "Kura Kura",
        groupSubtitleNote: "on tap",
        groupPriceNote: "small / large",
        groupDescription: "Brewed fresh in Bali",
        name: "Lager",
        description: "Pilsner with crisp and dry notes of bread and honey",
        prices: ["57K", "89K"],
      },
      {
        group: "BEER",
        name: "Island Ale",
        description: "Pale Ale with fruity & tropical hop aromas",
        prices: ["68K", "99K"],
      },
      {
        group: "SANTAI",
        name: "Lemon & Lime",
        groupDescription:
          "Sparkling alcoholic water with natural flavours from real fruit juice.\n\u00a0 4.5% ABV · low cal · GF",
        price: "57K",
      },
      {
        group: "SANTAI",
        name: "Passion Fruit & Guava",
        groupDescription:
          "Sparkling alcoholic water with natural flavours from real fruit juice.\n\u00a0 4.5% ABV · low cal · GF",
        price: "57K",
      },
      {
        group: "FRESH DRINKS",
        groupDescription: "No sugar added, sugar on request",
        name: "Iced Tea",
        description: "Homemade iced tea",
        price: "30K",
      },
      {
        group: "FRESH DRINKS",
        name: "Iced Lemon Tea",
        description: "Homemade iced tea with fresh lemon",
        price: "30K",
      },

      { group: "SOFT DRINKS", name: "Coke", price: "25K" },
      { group: "SOFT DRINKS", name: "Coke Zero", price: "25K" },
      { group: "SOFT DRINKS", name: "Sprite", price: "25K" },
      { group: "SOFT DRINKS", name: "Sparkling Water", price: "25K" },
    ],
    footnote: "Prices include tax and service",
  },

  {
    id: "desserts",
    title: "SWEETS",
    icon: SundaeIcon,
    tagline: "Milkshakes, cookies and brownies.",
    items: [
      {
        group: "MILKSHAKES*",
        name: "Vanilla",
        groupDescription: "Made with ice cream and milk",
        price: "59K",
      },
      { group: "MILKSHAKES*", name: "Chocolate", price: "62K" },
      { group: "MILKSHAKES*", name: "Caramel", price: "62K" },
      {
        group: "DESSERTS",
        name: "Cookies",
        description: "3 mini chocolate chip cookies",
        price: "38K",
      },
      { group: "DESSERTS", name: "Brownie", price: "38K" },
      {
        group: "SUNDAE*",
        groupDescription: "Soft vanilla ice cream with your choice of topping",
        name: "Plain",
        description: "",
        price: "38K",
        hidden: true,
      },
      { group: "SUNDAE*", name: "Caramel", description: "", price: "45K", hidden: true },
      { group: "SUNDAE*", name: "Chocolate", description: "", price: "45K", hidden: true },
    ],
    extras: {
      title: "Add soft vanilla \n ice cream*",
      items: [{ price: "+ 20K" }],
      inlineGroup: "DESSERTS",
      hidden: true,
    },
    // Sundae* note: delivery not available for frozen items
    footnote: "*Not available on delivery\nPrices include tax and service",
  },
];

/** Menu shown on the site: items flagged `hidden` stay in the code but are not displayed. */
export const menuCategories: MenuCategory[] = allMenuCategories.map(({ extras, ...category }) => ({
  ...category,
  items: category.items.filter((item) => !item.hidden),
  ...(extras && !extras.hidden ? { extras } : {}),
}));
