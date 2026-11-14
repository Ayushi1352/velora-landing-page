import type { IconType } from "react-icons";
import { FaEnvelope, FaFacebookF, FaInstagram, FaMapMarkerAlt, FaPhoneAlt, FaQuoteLeft, FaStar, FaYoutube } from "react-icons/fa";
import {
  LuArrowRight,
  LuCalendarCheck,
  LuCheck,
  LuChefHat,
  LuChevronDown,
  LuChevronLeft,
  LuChevronRight,
  LuClock,
  LuConciergeBell,
  LuHeart,
  LuLeaf,
  LuMenu,
  LuPartyPopper,
  LuPlus,
  LuSparkles,
  LuUtensilsCrossed,
  LuWine,
  LuX,
} from "react-icons/lu";

// Every icon the site can use, by the name templates.json stores. A new icon is added here once.
const icons: Record<string, IconType> = {
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaQuoteLeft,
  FaStar,
  FaYoutube,
  LuArrowRight,
  LuCalendarCheck,
  LuCheck,
  LuChefHat,
  LuChevronDown,
  LuChevronLeft,
  LuChevronRight,
  LuClock,
  LuConciergeBell,
  LuHeart,
  LuLeaf,
  LuMenu,
  LuPartyPopper,
  LuPlus,
  LuSparkles,
  LuUtensilsCrossed,
  LuWine,
  LuX,
};

type Props = {
  name: string;
  className?: string;
  // Line thickness of the outline icons (Lu); the filled Fa icons keep their own shape.
  strokeWidth?: number;
};

export const Icon = ({ name, className, strokeWidth = 1.8 }: Props) => {
  const Component = icons[name] ?? LuUtensilsCrossed;
  return <Component className={className} strokeWidth={name.startsWith("Fa") ? undefined : strokeWidth} aria-hidden="true" />;
};
