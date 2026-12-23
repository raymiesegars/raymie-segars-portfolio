export type GiftTheme = "blue" | "crimson";

export type CouponBrand = "overwatch" | "roblox" | "swad" | "daves";

export type GiftCoupon = {
  id: string;
  brand: CouponBrand;
  amount: string;
  title: string;
  subtitle: string;
  detail: string;
  serial: string;
};

export type GiftConfig = {
  storageKey: string;
  recipient: string;
  eyebrow: string;
  heading: string;
  revealTitle: string;
  revealSubtitle: string;
  theme: GiftTheme;
  coupons: GiftCoupon[];
};

export const yeshiGift: GiftConfig = {
  storageKey: "gift-opened-yeshibluechristmas",
  recipient: "Yeshi",
  eyebrow: "A winter gift, just for you",
  heading: "Merry Christmas, Yeshi",
  revealTitle: "Your gifts are ready",
  revealSubtitle: "Two treats for the games you love. Show this screen to redeem.",
  theme: "blue",
  coupons: [
    {
      id: "yeshi-overwatch",
      brand: "overwatch",
      amount: "$25",
      title: "Overwatch Coins",
      subtitle: "Skin shop credit",
      detail: "Good for $25 of Overwatch Coins to buy skins.",
      serial: "YESHI-OW-2026",
    },
    {
      id: "yeshi-robux",
      brand: "roblox",
      amount: "$25",
      title: "Robux",
      subtitle: "Roblox credit",
      detail: "Good for $25 of Robux to spend in Roblox.",
      serial: "YESHI-RBX-2026",
    },
  ],
};

export const pemaGift: GiftConfig = {
  storageKey: "gift-opened-pemaspicyrice",
  recipient: "Pema",
  eyebrow: "Something delicious is waiting",
  heading: "Merry Christmas, Pema",
  revealTitle: "Dinner is on us",
  revealSubtitle:
    "Seven meal coupons for two favorite spots. Show this screen to redeem.",
  theme: "crimson",
  coupons: [
    ...Array.from({ length: 5 }, (_, index) => ({
      id: `pema-swad-${index + 1}`,
      brand: "swad" as const,
      amount: "$20",
      title: "Swad",
      subtitle: "Indian restaurant",
      detail: "Good for $20 toward a meal at Swad.",
      serial: `PEMA-SWAD-0${index + 1}`,
    })),
    ...Array.from({ length: 2 }, (_, index) => ({
      id: `pema-daves-${index + 1}`,
      brand: "daves" as const,
      amount: "$20",
      title: "Dave's Hot Chicken",
      subtitle: "Hot chicken night",
      detail: "Good for $20 toward a meal at Dave's Hot Chicken.",
      serial: `PEMA-DHC-0${index + 1}`,
    })),
  ],
};
