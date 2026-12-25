
/**
 * Centralized navigation configuration matching PRD.md §4.1.
 * Keep exact order and wording of PRIMARY_NAV_LINKS.
 *
 * @typedef {{ label: string, href: string, children?: { label: string, href: string }[] }} NavItem
 * @typedef {{ heading: string, links: { label: string, href: string }[] }} FooterSection
 */

/** @type {{ label: string, href: string }[]} */
export const PRODUCT_DROPDOWN_LINKS = [
  { label: "Shop All", href: "/shop-all" },
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Best Sellers", href: "/best-sellers" },
  { label: "Bags & Accessories", href: "/bags-accessories" },
  { label: "Lifestyle", href: "/lifestyle" },
];

/** @type {NavItem[]} */
export const PRIMARY_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products", children: PRODUCT_DROPDOWN_LINKS },
  { label: "Offers/Discount", href: "/offers" },
  { label: "Trending", href: "/trending" },
  { label: "Infant", href: "/infant" },
  { label: "Baby", href: "/baby" },
  { label: "Boys", href: "/boys" },
  { label: "Girls", href: "/girls" },
  { label: "Special Child", href: "/special-child" },
  { label: "Videos", href: "/videos" },
  { label: "About Us.", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** @type {{ label: string, href: string }[]} */
export const SECONDARY_LINKS = [
  { label: "Parents", href: "/parents" },
  { label: "Reviews", href: "/reviews" },
  { label: "Complaints", href: "/complaints" },
  { label: "Returns & Refunds", href: "/returns" },
];

/** @type {{ label: string, href: string }[]} */
export const UTILITY_LINKS = [
  { label: "Parents", href: "/parents" },
  { label: "Reviews", href: "/reviews" },
];

/** @type {FooterSection[]} */
export const FOOTER_SECTIONS = [
  {
    heading: "Shop",
    links: [
      { label: "Shop All", href: "/shop-all" },
      { label: "New Arrivals", href: "/new-arrivals" },
      { label: "Best Sellers", href: "/best-sellers" },
      { label: "Offers/Discount", href: "/offers" },
      { label: "Bags & Accessories", href: "/bags-accessories" },
      { label: "Lifestyle", href: "/lifestyle" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Parents", href: "/parents" },
      { label: "Videos", href: "/videos" },
      { label: "Reviews", href: "/reviews" },
      { label: "About Us.", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Complaints", href: "/complaints" },
      { label: "Returns & Refunds", href: "/returns" },
    ],
  },
];
