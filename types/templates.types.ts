export interface ThemeFonts {
  primary: string;
  heading: string;
  script: string;
}

export interface ThemeData {
  fonts: ThemeFonts;
}

export interface SiteMetadataData {
  title: string;
  description: string;
  icon: string;
  lang: string;
}

export interface LinkItem {
  id: string;
  label: string;
  url: string;
}

export interface ContactItem {
  id: string;
  icon: string;
  title: string;
  lines: string[];
  url: string;
}

export interface CompanyData {
  name: string;
  logo: string;
  logoLight: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  contactItems: ContactItem[];
}

export interface SocialLink {
  id: string;
  icon: string;
  label: string;
  url: string;
}

export interface FooterData {
  tagline: string;
  description: string;
  quickLinksTitle: string;
  contactTitle: string;
  socialLinks: SocialLink[];
  copyrightText: string;
  motto: string[];
}

export interface HeaderData {
  logoUrl: string;
  homeLabel: string;
  navLinks: LinkItem[];
  buttonText: string;
  buttonUrl: string;
  mainNavLabel: string;
  mobileNavLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
}

export interface IconCard {
  id: string;
  icon: string;
  title: string;
  text: string;
}

export interface HeroData {
  id: string;
  label: string;
  labelIcon: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  buttonText: string;
  buttonUrl: string;
  image: string;
  imageAlt: string;
  features: IconCard[];
  dishes: string[];
}

export interface AboutData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  paragraphs: string[];
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  badge: {
    script: string;
    label: string;
  };
  features: IconCard[];
  why: {
    label: string;
    titleTop: string;
    titleAccent: string;
    description: string;
    image: string;
    imageAlt: string;
    items: IconCard[];
  };
}

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  image: string;
  imageAlt: string;
  items: MenuItem[];
}

export interface MenuData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  tabsLabel: string;
  categories: MenuCategory[];
  courses: {
    id: string;
    title: string;
    image: string;
    imageAlt: string;
  }[];
  cta: {
    text: string;
    buttonText: string;
    buttonUrl: string;
  };
}

export interface Chef {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  imageAlt: string;
}

export interface ChefsData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  chefs: Chef[];
  socialLinks: SocialLink[];
  socialLabel: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
}

export interface GalleryData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  items: GalleryItem[];
  viewerLabel: string;
  openLabel: string;
  closeLabel: string;
  previousLabel: string;
  nextLabel: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
}

export interface TestimonialsData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  badge: {
    value: string;
    label: string;
  };
  rating: number;
  ratingLabel: string;
  previousLabel: string;
  nextLabel: string;
  showLabel: string;
  items: TestimonialItem[];
}

export interface ContactData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  form: {
    label: string;
    title: string;
    description: string;
  };
}

export interface ReservationFormData {
  fields: {
    name: string;
    email: string;
    phone: string;
    guests: string;
    date: string;
    time: string;
    request: string;
  };
  guestOptions: string[];
  timeOptions: string[];
  button: string;
  sending: string;
  successTitle: string;
  success: string;
  closeLabel: string;
}

interface Variants<T> {
  variants: Record<string, T>;
}

export interface TemplateComponent {
  key: string;
  component: string;
}

export interface RestaurantTemplateData {
  common: {
    theme: ThemeData;
    metadata: SiteMetadataData;
    company: CompanyData;
    Footer: FooterData;
  };
  categories: {
    Restaurant: {
      sections: {
        Header?: Variants<HeaderData>;
        Hero?: Variants<HeroData>;
        About?: Variants<AboutData>;
        Menu?: Variants<MenuData>;
        Chefs?: Variants<ChefsData>;
        Gallery?: Variants<GalleryData>;
        Testimonials?: Variants<TestimonialsData>;
        Contact?: Variants<ContactData>;
        ReservationForm?: Variants<ReservationFormData>;
      };
      templateComponents: {
        [template: string]: {
          shared: Record<string, string>;
          pages: Record<string, { components: TemplateComponent[] }>;
        };
      };
    };
  };
}
