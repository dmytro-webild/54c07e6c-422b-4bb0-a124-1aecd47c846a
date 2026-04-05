"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="largeSmall"
        background="fluid"
        cardStyle="gradient-bordered"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Reviews",
          id: "reviews",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Hamburgasme"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="Hamburgasme 🍔🔥"
      description="أفضل burgers في Ariana! Buns pur beurre, Viande fraîche, Goût unique."
      buttons={[
        {
          text: "اطلب توّا",
          href: "#contact",
        },
        {
          text: "Call Now",
          href: "tel:21013464",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/hipster-with-stylish-haircut-beard-sits-table-roadside-cafe-drinks-soda-hot-day_613910-19633.jpg?_wi=1",
          imageAlt: "Juicy Gourmet Burger",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-fried-meat-with-fried-zucchini-grape-branch-statue-head-round-plate_176474-3089.jpg?_wi=1",
          imageAlt: "Restaurant Atmosphere",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-burger-ingredients-wooden-table_23-2148235013.jpg?_wi=1",
          imageAlt: "Fresh Ingredients",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-homemade-sandwich-fork-ketchup-fries-black-board-gray-isolated-surface_179666-42491.jpg?_wi=1",
          imageAlt: "Burger and Fries Meal",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-big-tasty-burger-staying-plate_651396-1064.jpg?_wi=1",
          imageAlt: "Close up burger shot",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/selective-focus-shot-tasty-sandwich-with-potatoes-wooden-table-with-sauces-cutlery_181624-56416.jpg",
          imageAlt: "Flame grilled patty",
        },
      ]}
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Hamburgasme",
          price: "27.000 TND",
          imageSrc: "http://img.b2bpic.net/free-photo/three-mini-burgers-served-with-french-fries-tomato-mayonnaise_140725-5082.jpg",
        },
        {
          id: "p2",
          name: "Mushroom Burger",
          price: "23.500 TND",
          imageSrc: "http://img.b2bpic.net/free-photo/homemade-baked-stuffed-champignon-mushrooms-with-fresh-dill-cheese_114579-8505.jpg",
        },
        {
          id: "p3",
          name: "Formidable Chicken",
          price: "24.500 TND",
          imageSrc: "http://img.b2bpic.net/free-photo/sandwich-with-chicken-burger-tomatoes-cheese-lettuce_2829-16300.jpg",
        },
        {
          id: "p4",
          name: "Classic Burger",
          price: "19.000 TND",
          imageSrc: "http://img.b2bpic.net/free-photo/juicy-smash-burger-cutting-board-crispy-golden-edges_123827-36174.jpg",
        },
        {
          id: "p5",
          name: "Heart Attack",
          price: "41.500 TND",
          imageSrc: "http://img.b2bpic.net/free-photo/burgers-with-usa-flag-assortment_23-2149897366.jpg",
        },
        {
          id: "p6",
          name: "Lucifer Burger",
          price: "20.000 TND",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-meat-burger-with-cheese-tomatoes-salad-dark-background_140725-89527.jpg",
        },
      ]}
      title="🍔 Menu"
      description="Discover our signature premium, chicken, and classic burgers."
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardThirteen
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Hatem M.",
          handle: "@hatem_m",
          testimonial: "Burger bnina barcha 🔥 n3awed nji kol jem3a",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/hipster-with-stylish-haircut-beard-sits-table-roadside-cafe-drinks-soda-hot-day_613910-19633.jpg?_wi=2",
          imageAlt: "gourmet burger close up delicious",
        },
        {
          id: "t2",
          name: "Amira S.",
          handle: "@amira_s",
          testimonial: "Service rapide w qualité top 💯",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-fried-meat-with-fried-zucchini-grape-branch-statue-head-round-plate_176474-3089.jpg?_wi=2",
          imageAlt: "burger restaurant interior vibrant",
        },
        {
          id: "t3",
          name: "Slim K.",
          handle: "@slim_k",
          testimonial: "A7sen burger fi Ariana 🍔🔥",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-burger-ingredients-wooden-table_23-2148235013.jpg?_wi=2",
          imageAlt: "fresh burger ingredients table",
        },
        {
          id: "t4",
          name: "Nour B.",
          handle: "@nour_b",
          testimonial: "Frites w sauces haja o5ra 😍",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-homemade-sandwich-fork-ketchup-fries-black-board-gray-isolated-surface_179666-42491.jpg?_wi=2",
          imageAlt: "fries and burger combo plate",
        },
        {
          id: "t5",
          name: "Riadh D.",
          handle: "@riadh_d",
          testimonial: "تجربة لا تنسى، البرجر رائع واللحم طازج جداً.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-big-tasty-burger-staying-plate_651396-1064.jpg?_wi=2",
          imageAlt: "gourmet burger close up detail",
        },
      ]}
      showRating={true}
      title="❤️ آراء الحرفاء"
      description="ماذا يقول حرفاؤنا عن برجر هامبرغاسم."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      title="FAQs"
      sideTitle="أسئلة متكررة"
      sideDescription="إليك الإجابات على أكثر الأسئلة شيوعاً حول مطعم هامبرغاسم."
      faqsAnimation="slide-up"
      faqs={[
        {
          id: "f1",
          title: "أين يقع المطعم؟",
          content: "نحن نتواجد في Av. Mustapha Hjeij, Ariana.",
        },
        {
          id: "f2",
          title: "هل يتوفر التوصيل؟",
          content: "نعم، نوفر خدمة التوصيل السريع إلى مختلف مناطق أريانة.",
        },
        {
          id: "f3",
          title: "ما هي أوقات العمل؟",
          content: "نحن نستقبلكم من الساعة 11:00 صباحاً حتى 11:00 ليلاً.",
        },
        {
          id: "f4",
          title: "هل اللحم طازج؟",
          content: "نحن نحرص على استخدام لحوم طازجة يومياً وبجودة عالية.",
        },
        {
          id: "f5",
          title: "هل تتوفر خيارات نباتية؟",
          content: "نحن نعمل حالياً على تطوير قائمة خيارات نباتية متنوعة.",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      text="جاهز للطلب؟ اتصل بنا الآن أو تواصل عبر الواتساب!\n📍 Av. Mustapha Hjeij, Ariana\n📞 21 013 464"
      buttons={[
        {
          text: "Call Now",
          href: "tel:21013464",
        },
        {
          text: "WhatsApp",
          href: "https://wa.me/21013464",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/hipster-with-stylish-haircut-beard-sits-table-roadside-cafe-drinks-soda-hot-day_613910-19633.jpg?_wi=3"
      logoText="Hamburgasme"
      columns={[
        {
          title: "القائمة",
          items: [
            {
              label: "Premium Burgers",
              href: "#menu",
            },
            {
              label: "Chicken Burgers",
              href: "#menu",
            },
            {
              label: "Specials",
              href: "#menu",
            },
          ],
        },
        {
          title: "روابط",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "Reviews",
              href: "#reviews",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
      copyrightText="© 2025 Hamburgasme Ariana"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
