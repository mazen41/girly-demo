"use client";
import { useEffect, useMemo, useState } from "react";

const WA = "201227326970";
const PRODUCTS = [
  { id: 1, img: "/img/gift-roses.jpg", cat: "sets", price: 649, old: 799, tag: { ar: "الأكثر طلباً", en: "Best seller" },
    name: { ar: "بوكس هدية «I Will Always Choose You»", en: "“I Will Always Choose You” Gift Box" },
    sub: { ar: "سلسلة + خاتمين في علبة ورد", en: "Necklace + 2 rings in a rose box" },
    desc: { ar: "طقم الهدية الأشهر عندنا: سلسلة بتعليقة محفورة وخاتمين، في علبة جيرلي الوردي مع كارت إهداء. جاهز يوصل للي بتحبيها على طول.", en: "Our signature gift set: engraved-tag necklace and two rings in the pink Girly box with a gift card, ready to give." } },
  { id: 2, img: "/img/swan-set.jpg", cat: "sets", price: 549, old: 680, tag: { ar: "طقم كامل", en: "Full set" },
    name: { ar: "طقم البجعة الذهبي", en: "Golden Swan Set" },
    sub: { ar: "سلسلة + انسيال بجعة بفصوص", en: "Swan necklace + bracelet, crystal" },
    desc: { ar: "البجعة اللي بقت علامة جيرلي: سلسلة وانسيال متناسقين بفصوص بتلمع، استانلس ما بيغيرش لونه.", en: "The swan that became Girly's signature: matching necklace and bracelet with sparkling stones, tarnish-free stainless." } },
  { id: 3, img: "/img/swan2.jpg", cat: "necklaces", price: 329, tag: { ar: "جديد", en: "New" },
    name: { ar: "سلسلة البجعة الفضي", en: "Silver Swan Necklace" },
    sub: { ar: "تعليقة بجعة بفصوص وردي", en: "Pink-crystal swan pendant" },
    desc: { ar: "تعليقة بجعة رقيقة بفصوص وردي على كارت جيرلي الأصلي. خفيفة وتنفع كل يوم.", en: "A delicate swan pendant with pink crystals on the original Girly card. Light enough for every day." } },
  { id: 4, img: "/img/heart.jpg", cat: "necklaces", price: 379,
    name: { ar: "سلسلة طبقات كريستال", en: "Layered Crystal Necklace" },
    sub: { ar: "٣ طبقات ذهبي بفصوص", en: "3 gold layers with crystals" },
    desc: { ar: "ثلاث طبقات جاهزة في قطعة واحدة، بتدي لوك كامل من غير ما تلخبطي السلاسل في بعض.", en: "Three ready layers in one piece — a complete look with zero tangling." } },
  { id: 5, img: "/img/necklaces.jpg", cat: "necklaces", price: 349,
    name: { ar: "سلسلة ملونة طويلة", en: "Colorful Long Lariat" },
    sub: { ar: "فصوص ملونة على سلسلة ذهبي", en: "Colored stones on gold chain" },
    desc: { ar: "سلسلة طويلة بفصوص ملونة بتليق على الأبيض والكارديجان، من كوليكشن السلاسل عندنا.", en: "A long lariat with colored stones that loves white tops and cardigans, from our necklace collection." } },
  { id: 6, img: "/img/bow-bracelets.jpg", cat: "bracelets", price: 249, tag: { ar: "فيونكة 🎀", en: "Bow 🎀" },
    name: { ar: "انسيال الفيونكة الفضي", en: "Silver Bow Bracelet" },
    sub: { ar: "فيونكة وورد بفصوص", en: "Bow & flower charms" },
    desc: { ar: "انسيال رقيق بفيونكة وورد صغير، بيتصور على صينية جيرلي الوردي زي ما بتشوفيه بالظبط.", en: "A dainty bracelet with bow and tiny flower charms, photographed on the pink Girly tray exactly as you see it." } },
  { id: 7, img: "/img/vine-bracelets.jpg", cat: "bracelets", price: 269,
    name: { ar: "انسيال الفروع الزرقا", en: "Blue Vine Bracelet" },
    sub: { ar: "على كارت جيرلي الأصلي", en: "On the original Girly card" },
    desc: { ar: "فروع متشابكة بفصوص زرقا غامقة، شغل هاند ميد على كارت «Girly Jewelry FOR GIRLS» بتوقيع حبيبة رمضان.", en: "Intertwined vines with deep-blue stones, handmade on the “Girly Jewelry FOR GIRLS” card signed by Habiba Ramadan." } },
  { id: 8, img: "/img/cuffs.jpg", cat: "bracelets", price: 299,
    name: { ar: "اسورة وردة مفتوحة", en: "Open Flower Cuff" },
    sub: { ar: "وردة وردي بفصوص، مقاس حر", en: "Pink crystal flower, free size" },
    desc: { ar: "اسورة مفتوحة بوردة وردي بتلمع، بتتظبط على أي مقاس إيد.", en: "An open cuff with a sparkling pink flower that adjusts to any wrist." } },
  { id: 9, img: "/img/oval-ring.jpg", cat: "rings", price: 229, tag: { ar: "لمعة قوية", en: "High sparkle" },
    name: { ar: "خاتم أوفال كريستال", en: "Oval Crystal Ring" },
    sub: { ar: "حجر كبير بإطار ذهبي", en: "Statement stone, gold frame" },
    desc: { ar: "خاتم بحجر أوفال كبير بيلمع في الشمس، للمناسبات والصور. استانلس ما بيصديش.", en: "A big oval stone that catches the sun — for occasions and photos. Stainless, never rusts." } },
  { id: 10, img: "/img/available-now.jpg", cat: "rings", price: 199,
    name: { ar: "خاتم ذهبي بفصوص", en: "Gold Pavé Band Ring" },
    sub: { ar: "متاح دلوقتي — كمية محدودة", en: "Available now — limited" },
    desc: { ar: "خاتم ذهبي عريض بخط فصوص في النص، شيك وبيتلبس لوحده أو مع خواتم تانية.", en: "A wide gold band with a pavé line through the middle — chic alone or stacked." } },
  { id: 11, img: "/img/taken-by-us.jpg", cat: "hand", price: 289, tag: { ar: "تصويرنا 📸", en: "Our photo 📸" },
    name: { ar: "هاند تشين + خواتم", en: "Hand Chain + Rings" },
    sub: { ar: "سلسلة إيد بتعليقة وخواتم رقيقة", en: "Hand chain with charm & dainty rings" },
    desc: { ar: "لوك الإيد الكامل: هاند تشين بتعليقة صغيرة وخواتم رقيقة متناسقة، متصور عندنا على الطبيعة.", en: "The full hand look: a charm hand chain with matching dainty rings, photographed by us in real life." } },
  { id: 12, img: "/img/new-sets.jpg", cat: "sets", price: 749, old: 899, tag: { ar: "ساعة + انسيال", en: "Watch + bracelet" },
    name: { ar: "طقم ساعة وانسيال ذهبي", en: "Gold Watch & Bracelet Set" },
    sub: { ar: "من كوليكشن الأطقم الجديدة", en: "From the new sets collection" },
    desc: { ar: "ساعة ذهبي كلاسيك مع انسيال متناسق، طقم كامل يليق هدية أو دلعي نفسك بيه.", en: "A classic gold watch with a matching bracelet — a complete set to gift or treat yourself with." } },
];
const CATS = [
  { id: "all", ar: "الكل ✨", en: "All ✨" },
  { id: "necklaces", ar: "سلاسل", en: "Necklaces" },
  { id: "bracelets", ar: "انسيالات واساور", en: "Bracelets" },
  { id: "rings", ar: "خواتم", en: "Rings" },
  { id: "hand", ar: "هاند تشين", en: "Hand chains" },
  { id: "sets", ar: "أطقم وهدايا 🎁", en: "Sets & gifts 🎁" },
];
const GOVS = ["القاهرة","الجيزة","الإسكندرية","الدقهلية","الشرقية","القليوبية","الغربية","المنوفية","البحيرة","كفر الشيخ","دمياط","بورسعيد","الإسماعيلية","السويس","الفيوم","بني سويف","المنيا","أسيوط","سوهاج","قنا","الأقصر","أسوان","البحر الأحمر","الوادي الجديد","مطروح","شمال سيناء","جنوب سيناء"];
const T = {
  ar: { dir: "rtl", ship: "شحن لكل محافظات مصر 🇪🇬", orderNow: "اطلبي أونلاين في دقيقة — من غير انتظار رد الرسائل",
    shop: "التشكيلة", gift: "الهدايا", story: "حكايتنا", search: "دوري على قطعة…", egp: "ج.م",
    heroEyebrow: "استانلس ما بيغيرش لونه ✨ تصويرنا على الطبيعة",
    heroTitleA: "قطع صغيرة", heroTitleB: "تخليكي", heroScript: "Girly",
    heroLead: "سلاسل وانسيالات وخواتم وأطقم هدايا من جيرلي جولري — اختاري قطعتك، ادفعي كاش أو فوري أو إنستاباي، وتوصلك لباب البيت في أي محافظة.",
    heroCta: "تصفحي التشكيلة 🎀", heroCta2: "أطقم الهدايا 🎁",
    trust: ["🚚 شحن لكل مصر", "💵 كاش / فوري / إنستاباي", "✨ استانلس ضد الصدأ"],
    marquee: ["شحن لكل المحافظات", "استانلس ما بيصديش", "علبة هدية جاهزة", "دفع كاش أو فوري أو إنستاباي", "تصويرنا على الطبيعة 📸"],
    shopScript: "Shop the collection", shopTitle: "اختاري قطعتك", shopSub: "كل صورة متصورة عندنا على الطبيعة — اللي بتشوفيه هو اللي بيوصلك",
    add: "أضيفي للسلة", added: "اتضافت للسلة 🎀", noRes: "مفيش قطع مطابقة… جربي كلمة تانية",
    giftScript: "I will always choose you", giftTitle: "هدية جاهزة من غير ما تفكري",
    giftText: "بوكس جيرلي الوردي: سلسلة وخاتمين وكارت إهداء، وهنكتب اسم اللي بتحبيها على الكارت. اطلبيه أونلاين ويوصلها لحد باب البيت.",
    giftCta: "اطلبي البوكس دلوقتي",
    perks: [["🚚","شحن لكل مصر","بنوصل لكل المحافظات، والتوصيل بيتحسب على حسب محافظتك عند إتمام الطلب."],
      ["✨","استانلس أصلي","قطع استانلس ما بتغيرش لونها ولا بتصدي مع الاستخدام اليومي."],
      ["💖","فيدباك البنات","آلاف البنات طلبوا مننا وشاركونا صورهم — شوفي هايلايت الفيدباك على إنستجرام."],
      ["🎁","تغليف هدايا","كل قطعة بتوصل في علبة أو كارت جيرلي الوردي، جاهزة للإهداء."]],
    storyScript: "By Habiba Ramadan", storyTitle: "حكاية جيرلي",
    storyText: "جيرلي بدأت من حبيبة رمضان، بنت بتحب الإكسسوارات الرقيقة وتصور كل قطعة بنفسها على الطبيعة — عشان كده مكتوب عندنا دايماً: غير مسموح بأخد صورنا، لأنها تعبنا وشغلنا. النهاردة إحنا 19 ألف بنت على إنستجرام، ولسه كل أوردر بيتحضر بحب ويتغلف في علبتنا الوردي.",
    stats: [["19.7K","بنت بتتابعنا"],["418+","قطعة اتصورت عندنا"],["27","محافظة بنوصلها"]],
    cart: "سلة التسوق 🎀", emptyCart: "سلتك فاضية لسه", emptyCartSub: "اختاري قطعة تعجبك وأضيفيها هنا",
    subtotal: "المجموع الفرعي", shipping: "الشحن", total: "الإجمالي", checkout: "إتمام الطلب ←",
    cont: "كملي تسوق", freeShip: "شحن مجاني للطلبات فوق ١٠٠٠ ج.م 🎉",
    coTitle: "إتمام الطلب", coSub: "املئي بياناتك وهنأكد طلبك برقم طلب فوراً",
    contact: "بيانات التواصل", fullname: "الاسم بالكامل", email: "البريد الإلكتروني", phone: "رقم الموبايل (واتساب)",
    addressT: "عنوان التوصيل", gov: "المحافظة", city: "المدينة / المركز", area: "المنطقة / الحي", street: "الشارع ورقم العمارة والشقة", notes: "ملاحظات (اختياري) — اسم على كارت الهدية مثلاً",
    payT: "طريقة الدفع", cod: "الدفع عند الاستلام", codD: "ادفعي كاش لما الأوردر يوصلك لباب البيت.",
    instapay: "إنستاباي InstaPay", instapayD: "حوّلي على رقم الواتساب بتاعنا وابعتي اسكرين شوت للتأكيد.",
    fawry: "فوري Fawry", fawryD: "هنبعتلك كود فوري تدفعي بيه من أي منفذ فوري قريب منك.",
    card: "كارت بنكي", cardD: "فيزا / ماستركارد — دفع آمن أونلاين (تجريبي في النسخة دي).",
    cardNo: "رقم الكارت", cardExp: "تاريخ الانتهاء", cardCvv: "CVV",
    summary: "ملخص الطلب", place: "تأكيد الطلب 🎀", placing: "جاري تأكيد طلبك…",
    policy: "سياسة جيرلي: لا يوجد استرجاع أو استبدال بعد تأكيد الطلب، فاتأكدي من اختيارك قبل التأكيد 💖",
    req: "الحقل ده مطلوب", badEmail: "اكتبي بريد إلكتروني صحيح", badPhone: "اكتبي رقم موبايل مصري صحيح (11 رقم يبدأ بـ 01)",
    confTitle: "طلبك اتأكد يا قمر 🎀", confText: "شكراً لطلبك من جيرلي جولري! هنجهز قطعتك في علبتنا الوردي ونتواصل معاكي على واتساب للتأكيد قبل الشحن. احتفظي برقم طلبك:",
    confWa: "أكدي طلبك على واتساب (اختياري)", backHome: "ارجعي للتشكيلة",
    payLabel: "طريقة الدفع", deliverTo: "التوصيل إلى",
    footerAbout: "إكسسوارات استانلس رقيقة بأيدي حبيبة رمضان — سلاسل وانسيالات وخواتم وأطقم هدايا، بشحن لكل مصر.",
    footerShop: "تسوقي", footerHelp: "مساعدة", footerContact: "تواصلي معانا",
    helpLinks: ["الشحن والتوصيل","سياسة الاسترجاع والاستبدال","الدفع بفوري وإنستاباي","الأسئلة الشائعة"],
    rights: "© 2026 Girly Jewelry — كل الصور تصويرنا على الطبيعة 📸",
    home: "الرئيسية", fav: "المفضلة", cartW: "السلة", waW: "واتساب",
    color: "اللون", gold: "ذهبي", silver: "فضي", qty: "الكمية", addCart: "أضيفي للسلة",
    demo: "نسخة تجريبية للعرض — الأسعار تقديرية",
  },
  en: { dir: "ltr", ship: "Shipping all over Egypt 🇪🇬", orderNow: "Order online in a minute — no waiting for DM replies",
    shop: "Collection", gift: "Gifts", story: "Our story", search: "Search a piece…", egp: "EGP",
    heroEyebrow: "Tarnish-free stainless ✨ photographed by us, in real life",
    heroTitleA: "Little pieces", heroTitleB: "that make you feel", heroScript: "Girly",
    heroLead: "Necklaces, bracelets, rings and gift sets from Girly Jewelry — pick your piece, pay cash, Fawry or InstaPay, and get it delivered anywhere in Egypt.",
    heroCta: "Shop the collection 🎀", heroCta2: "Gift sets 🎁",
    trust: ["🚚 All over Egypt", "💵 Cash / Fawry / InstaPay", "✨ Anti-rust stainless"],
    marquee: ["Shipping to every governorate", "Stainless that never rusts", "Gift box ready", "Cash, Fawry or InstaPay", "Our own real photos 📸"],
    shopScript: "Shop the collection", shopTitle: "Pick your piece", shopSub: "Every photo is ours, taken in real life — what you see is what arrives",
    add: "Add to cart", added: "Added to cart 🎀", noRes: "No matching pieces… try another word",
    giftScript: "I will always choose you", giftTitle: "A ready gift, zero overthinking",
    giftText: "The pink Girly box: necklace, two rings and a gift card — we'll write her name on the card. Order online and it arrives at her door.",
    giftCta: "Order the box now",
    perks: [["🚚","All over Egypt","We deliver to every governorate; shipping is calculated by your governorate at checkout."],
      ["✨","Real stainless","Stainless pieces that don't change color or rust with daily wear."],
      ["💖","Girls' feedback","Thousands of girls ordered and shared their photos — see the feedback highlights on Instagram."],
      ["🎁","Gift packaging","Every piece arrives in the pink Girly box or card, ready to gift."]],
    storyScript: "By Habiba Ramadan", storyTitle: "The Girly story",
    storyText: "Girly started with Habiba Ramadan, a girl who loves dainty accessories and photographs every piece herself in real life — that's why our bio says our photos may not be taken: they're our work. Today we're 19K girls on Instagram, and every order is still packed with love in our pink box.",
    stats: [["19.7K","girls follow us"],["418+","pieces photographed"],["27","governorates served"]],
    cart: "Your cart 🎀", emptyCart: "Your cart is empty", emptyCartSub: "Pick a piece you love and add it here",
    subtotal: "Subtotal", shipping: "Shipping", total: "Total", checkout: "Checkout →",
    cont: "Continue shopping", freeShip: "Free shipping on orders over 1,000 EGP 🎉",
    coTitle: "Checkout", coSub: "Fill in your details and get an instant order number",
    contact: "Contact details", fullname: "Full name", email: "Email address", phone: "Mobile number (WhatsApp)",
    addressT: "Delivery address", gov: "Governorate", city: "City / district", area: "Area / neighborhood", street: "Street, building & apartment", notes: "Notes (optional) — a name for the gift card, for example",
    payT: "Payment method", cod: "Cash on delivery", codD: "Pay cash when your order arrives at your door.",
    instapay: "InstaPay", instapayD: "Transfer to our WhatsApp number and send a screenshot to confirm.",
    fawry: "Fawry", fawryD: "We'll send you a Fawry code to pay at any nearby Fawry outlet.",
    card: "Bank card", cardD: "Visa / Mastercard — secure online payment (demo in this version).",
    cardNo: "Card number", cardExp: "Expiry", cardCvv: "CVV",
    summary: "Order summary", place: "Place order 🎀", placing: "Confirming your order…",
    policy: "Girly policy: no refund or exchange after order confirmation, so please double-check your pick 💖",
    req: "This field is required", badEmail: "Enter a valid email address", badPhone: "Enter a valid Egyptian mobile (11 digits starting 01)",
    confTitle: "Your order is confirmed 🎀", confText: "Thank you for ordering from Girly Jewelry! We'll pack your piece in our pink box and message you on WhatsApp to confirm before shipping. Keep your order number:",
    confWa: "Confirm on WhatsApp (optional)", backHome: "Back to the collection",
    payLabel: "Payment", deliverTo: "Deliver to",
    footerAbout: "Dainty stainless accessories by Habiba Ramadan — necklaces, bracelets, rings and gift sets, shipped all over Egypt.",
    footerShop: "Shop", footerHelp: "Help", footerContact: "Contact us",
    helpLinks: ["Shipping & delivery","Refund & exchange policy","Paying with Fawry & InstaPay","FAQ"],
    rights: "© 2026 Girly Jewelry — all photos are our own, taken in real life 📸",
    home: "Home", fav: "Wishlist", cartW: "Cart", waW: "WhatsApp",
    color: "Color", gold: "Gold", silver: "Silver", qty: "Quantity", addCart: "Add to cart",
    demo: "Demo version — prices are estimates",
  },
};

export default function Page() {
  const [lang, setLang] = useState("ar");
  const t = T[lang];
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const [cart, setCart] = useState([]); // {id, qty, color}
  const [fav, setFav] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [quick, setQuick] = useState(null);
  const [view, setView] = useState("home"); // home | checkout | confirm
  const [toast, setToast] = useState("");
  const [order, setOrder] = useState(null);
  const [placing, setPlacing] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", gov: "القاهرة", city: "", area: "", street: "", notes: "", pay: "cod", cardNo: "", cardExp: "", cardCvv: "" });
  const [errs, setErrs] = useState({});

  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = t.dir; }, [lang, t.dir]);
  useEffect(() => { if (!toast) return; const id = setTimeout(() => setToast(""), 2400); return () => clearTimeout(id); }, [toast]);

  const items = useMemo(() => PRODUCTS.filter(p =>
    (cat === "all" || p.cat === cat) &&
    (p.name.ar + p.name.en + p.sub.ar + p.sub.en).toLowerCase().includes(q.trim().toLowerCase())), [cat, q]);
  const cartDetailed = cart.map(c => ({ ...c, p: PRODUCTS.find(x => x.id === c.id) }));
  const count = cart.reduce((s, c) => s + c.qty, 0);
  const subtotal = cartDetailed.reduce((s, c) => s + c.p.price * c.qty, 0);
  const shipFee = subtotal === 0 || subtotal >= 1000 ? 0 : (["القاهرة", "الجيزة"].includes(form.gov) ? 60 : 85);
  const total = subtotal + shipFee;
  const money = n => n.toLocaleString("en-US") + " " + t.egp;

  const add = (id, color = "gold", qty = 1) => {
    setCart(prev => {
      const i = prev.findIndex(c => c.id === id && c.color === color);
      if (i >= 0) { const n = [...prev]; n[i] = { ...n[i], qty: n[i].qty + qty }; return n; }
      return [...prev, { id, color, qty }];
    });
    setToast(t.added);
  };
  const setQty = (idx, d) => setCart(prev => prev.map((c, i) => i === idx ? { ...c, qty: Math.max(0, c.qty + d) } : c).filter(c => c.qty > 0));
  const toggleFav = id => setFav(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  const go = v => { setView(v); setShowCart(false); window.scrollTo({ top: 0 }); };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = t.req;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t.badEmail;
    if (!/^01[0125]\d{8}$/.test(form.phone.replace(/\s/g, ""))) e.phone = t.badPhone;
    if (!form.city.trim()) e.city = t.req;
    if (!form.area.trim()) e.area = t.req;
    if (!form.street.trim()) e.street = t.req;
    if (form.pay === "card") {
      if (form.cardNo.replace(/\s/g, "").length < 16) e.cardNo = t.req;
      if (!/^\d{2}\/\d{2}$/.test(form.cardExp)) e.cardExp = "MM/YY";
      if (form.cardCvv.length < 3) e.cardCvv = t.req;
    }
    setErrs(e);
    return Object.keys(e).length === 0;
  };
  const place = () => {
    if (cart.length === 0) return;
    if (!validate()) {
      setTimeout(() => document.querySelector(".field .err")
        ?.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
      return;
    }
    setPlacing(true);
    setTimeout(() => {
      const no = "GJ-" + Math.floor(100000 + Math.random() * 900000);
      setOrder({ no, total, pay: form.pay, gov: form.gov, city: form.city, items: cartDetailed });
      setCart([]); setPlacing(false); go("confirm");
    }, 1100);
  };
  const payName = k => ({ cod: t.cod, instapay: t.instapay, fawry: t.fawry, card: t.card })[k];
  const F = (key, label, props = {}) => (
    <div className="field">
      <label>{label} *</label>
      <input value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} {...props} />
      {errs[key] && <div className="err">{errs[key]}</div>}
    </div>
  );

  return (
    <div className={"view-" + view}>
      <div className="ribbon">{t.ship} · <b>{t.orderNow}</b> · {t.demo}</div>
      <header>
        <div className="wrap hbar">
          <nav className="hnav">
            <a href="#shop" onClick={() => go("home")}>{t.shop}</a>
            <a href="#gift" onClick={() => go("home")}>{t.gift}</a>
            <a href="#story" onClick={() => go("home")}>{t.story}</a>
          </nav>
          <a className="logo" href="#" onClick={e => { e.preventDefault(); go("home"); }}>
            <span className="script">Girly Jewelry</span><small>FOR GIRLS 🎀</small>
          </a>
          <div className="hicons">
            <button className="langbtn" onClick={() => setLang(lang === "ar" ? "en" : "ar")}>{lang === "ar" ? "EN" : "عربي"}</button>
            <button className="iconbtn" aria-label={t.fav}>🤍{fav.length > 0 && <span className="badge">{fav.length}</span>}</button>
            <button className="iconbtn" aria-label={t.cartW} onClick={() => setShowCart(true)}>🛍️{count > 0 && <span className="badge">{count}</span>}</button>
          </div>
        </div>
      </header>

      {view === "home" && (<>
        <div className="hero">
          <span className="spark" style={{ top: "12%", insetInlineStart: "6%" }}>✦</span>
          <span className="spark" style={{ top: "70%", insetInlineStart: "44%", animationDelay: ".8s" }}>✦</span>
          <span className="spark" style={{ top: "22%", insetInlineEnd: "5%", animationDelay: "1.4s" }}>✦</span>
          <div className="wrap hero-in">
            <div>
              <span className="eyebrow">🎀 {t.heroEyebrow}</span>
              <h1>{t.heroTitleA}<br />{t.heroTitleB} <span className="script">{t.heroScript}</span></h1>
              <p className="lead">{t.heroLead}</p>
              <div className="cta-row">
                <a className="btn" href="#shop">{t.heroCta}</a>
                <a className="btn ghost" href="#gift">{t.heroCta2}</a>
              </div>
              <div className="trust">{t.trust.map(x => <span key={x}>{x}</span>)}</div>
            </div>
            <div className="hero-art">
              <img className="arch" src="/img/gift-roses.jpg" alt="Girly Jewelry gift box" />
              <img className="arch-sm a" src="/img/oval-ring.jpg" alt="Oval crystal ring" />
              <img className="arch-sm b" src="/img/cuffs.jpg" alt="Flower cuff bracelet" />
              <div className="spin-badge">
                <svg viewBox="0 0 100 100"><defs><path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
                  <circle cx="50" cy="50" r="49" fill="#fff" stroke="#f6c6d6" />
                  <text fontSize="10.5" fontWeight="700" fill="#b03060" letterSpacing="2"><textPath href="#circ">GIRLY JEWELRY • FOR GIRLS • EST. EGYPT •</textPath></text></svg>
                <div className="core">🎀</div>
              </div>
            </div>
          </div>
        </div>

        <div className="marquee"><div className="mtrack">
          {[...t.marquee, ...t.marquee, ...t.marquee, ...t.marquee].map((m, i) => <span key={i}>✦ {m}</span>)}
        </div></div>

        <section id="shop"><div className="wrap">
          <div className="sec-head">
            <div className="script">{t.shopScript}</div>
            <h2>{t.shopTitle}</h2><p>{t.shopSub}</p>
          </div>
          <div className="searchbar"><span>🔍</span>
            <input placeholder={t.search} value={q} onChange={e => setQ(e.target.value)} /></div>
          <div className="pills">
            {CATS.map(c => <button key={c.id} className={"pill" + (cat === c.id ? " on" : "")} onClick={() => setCat(c.id)}>{c[lang]}</button>)}
          </div>
          {items.length === 0 ? <div className="empty"><div className="big">🎀</div>{t.noRes}</div> :
          <div className="grid">
            {items.map(p => (
              <article className="card" key={p.id}>
                <div className="ph" onClick={() => setQuick(p)}>
                  <img src={p.img} alt={p.name[lang]} loading="lazy" />
                  {p.tag && <span className="tag">{p.tag[lang]}</span>}
                  <button className={"heart" + (fav.includes(p.id) ? " on" : "")}
                    onClick={e => { e.stopPropagation(); toggleFav(p.id); }} aria-label="fav">{fav.includes(p.id) ? "💖" : "🤍"}</button>
                </div>
                <div className="body">
                  <h3>{p.name[lang]}</h3><div className="sub">{p.sub[lang]}</div>
                  <div className="price-row">
                    <div className="price">{money(p.price)}{p.old && <small> <s>{money(p.old)}</s></small>}</div>
                    <button className="add" onClick={() => add(p.id)}>{t.add}</button>
                  </div>
                </div>
              </article>
            ))}
          </div>}

          <div className="gift" id="gift">
            <img src="/img/swan-set.jpg" alt="Golden swan set in Girly box" />
            <div className="txt">
              <div className="script">{t.giftScript}</div>
              <h2>{t.giftTitle}</h2><p>{t.giftText}</p>
              <button className="btn" onClick={() => add(1)}>{t.giftCta} — {money(649)}</button>
            </div>
          </div>
        </div></section>

        <section><div className="wrap">
          <div className="perks">
            {t.perks.map(([ic, h, p]) => (
              <div className="perk" key={h}><div className="ic">{ic}</div><h3>{h}</h3><p>{p}</p></div>
            ))}
          </div>
        </div></section>

        <section id="story"><div className="wrap story">
          <img src="/img/taken-by-us.jpg" alt="Girly Jewelry hand chain, our own photo" />
          <div>
            <div className="script">{t.storyScript}</div>
            <h2>{t.storyTitle}</h2><p>{t.storyText}</p>
            <div className="stats">
              {t.stats.map(([n, s]) => <div key={s}><b>{n}</b><span>{s}</span></div>)}
            </div>
            <div className="cta-row">
              <a className="btn ghost" href="https://www.instagram.com/girly_jewelryy/" target="_blank" rel="noreferrer">Instagram @girly_jewelryy</a>
              <a className="btn ghost" href="https://www.tiktok.com/@girly.jewelry_" target="_blank" rel="noreferrer">TikTok @girly.jewelry_</a>
            </div>
          </div>
        </div></section>
      </>)}

      {view === "checkout" && (
        <div className="wrap checkout">
          <div className="sec-head"><div className="script">Checkout</div><h2>{t.coTitle}</h2><p>{t.coSub}</p></div>
          <div className="co-grid">
            <div>
              <div className="panel"><h3>💌 {t.contact}</h3>
                <div className="frow">{F("name", t.fullname, { autoComplete: "name" })}{F("phone", t.phone, { inputMode: "tel", placeholder: "01xxxxxxxxx" })}</div>
                {F("email", t.email, { type: "email", placeholder: "you@email.com" })}
              </div>
              <div className="panel"><h3>📍 {t.addressT}</h3>
                <div className="frow">
                  <div className="field"><label>{t.gov} *</label>
                    <select value={form.gov} onChange={e => setForm({ ...form, gov: e.target.value })}>
                      {GOVS.map(g => <option key={g}>{g}</option>)}
                    </select></div>
                  {F("city", t.city)}
                </div>
                <div className="frow">{F("area", t.area)}{F("street", t.street)}</div>
                <div className="field"><label>{t.notes}</label>
                  <textarea rows="2" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} /></div>
              </div>
              <div className="panel"><h3>💳 {t.payT}</h3>
                {[["cod", "💵 " + t.cod, t.codD], ["instapay", "📱 " + t.instapay, t.instapayD],
                  ["fawry", "🧾 " + t.fawry, t.fawryD], ["card", "💳 " + t.card, t.cardD]].map(([k, h, d]) => (
                  <div key={k} className={"payopt" + (form.pay === k ? " on" : "")} onClick={() => setForm({ ...form, pay: k })}>
                    <div className="radio" /><div><b>{h}</b><p>{d}</p></div>
                  </div>
                ))}
                {form.pay === "card" && (<>
                  {F("cardNo", t.cardNo, { inputMode: "numeric", placeholder: "4242 4242 4242 4242" })}
                  <div className="frow frow-2">{F("cardExp", t.cardExp, { placeholder: "MM/YY" })}{F("cardCvv", t.cardCvv, { inputMode: "numeric", placeholder: "123" })}</div>
                </>)}
                <div className="note">{t.policy}</div>
              </div>
            </div>
            <div className="panel summary"><h3>🛍️ {t.summary}</h3>
              {cartDetailed.map((c, i) => (
                <div className="sitem" key={i}><img src={c.p.img} alt="" />
                  <div><h4>{c.p.name[lang]}</h4><span>{c.color === "gold" ? t.gold : t.silver} × {c.qty}</span></div>
                  <b style={{ marginInlineStart: "auto" }}>{money(c.p.price * c.qty)}</b></div>
              ))}
              <div className="totrow"><span>{t.subtotal}</span><span>{money(subtotal)}</span></div>
              <div className="totrow"><span>{t.shipping} ({form.gov})</span><span>{shipFee === 0 ? "🎉 0" : money(shipFee)}</span></div>
              {subtotal < 1000 && <div className="note">{t.freeShip}</div>}
              <div className="totrow grand"><span>{t.total}</span><span>{money(total)}</span></div>
              <button className="btn fullbtn" disabled={placing || cart.length === 0} onClick={place}>
                {placing ? t.placing : t.place}</button>
              <button className="btn ghost fullbtn" onClick={() => go("home")}>{t.cont}</button>
            </div>
          </div>
          <div className="co-bar">
            <div className="co-bar-total"><span>{t.total}</span><b>{money(total)}</b></div>
            <button className="btn" disabled={placing || cart.length === 0} onClick={place}>
              {placing ? t.placing : t.place}</button>
          </div>
        </div>
      )}

      {view === "confirm" && order && (
        <div className="wrap confirm">
          <div className="ring">🎀</div>
          <h2>{t.confTitle}</h2>
          <div className="orderno">{order.no}</div>
          <p>{t.confText}</p>
          <div className="panel" style={{ textAlign: "start", marginTop: 26 }}>
            {order.items.map((c, i) => (
              <div className="sitem" key={i}><img src={c.p.img} alt="" />
                <div><h4>{c.p.name[lang]}</h4><span>× {c.qty}</span></div>
                <b style={{ marginInlineStart: "auto" }}>{money(c.p.price * c.qty)}</b></div>
            ))}
            <div className="totrow grand"><span>{t.total}</span><span>{money(order.total)}</span></div>
            <div className="totrow"><span>{t.payLabel}</span><span>{payName(order.pay)}</span></div>
            <div className="totrow"><span>{t.deliverTo}</span><span>{order.gov} — {order.city}</span></div>
          </div>
          <a className="wa" target="_blank" rel="noreferrer"
             href={`https://wa.me/${WA}?text=${encodeURIComponent((lang === "ar" ? "أهلاً جيرلي 🎀 أنا طلبت من الموقع ورقم طلبي " : "Hi Girly 🎀 I ordered on the website, my order number is ") + order.no)}`}>
            💬 {t.confWa}</a>
          <div><button className="btn ghost" style={{ marginTop: 18 }} onClick={() => go("home")}>{t.backHome}</button></div>
        </div>
      )}

      <footer><div className="wrap">
        <div className="fgrid">
          <div><div className="script">Girly Jewelry</div><p>{t.footerAbout}</p></div>
          <div><h4>{t.footerShop}</h4>
            {CATS.slice(1).map(c => <a key={c.id} href="#shop" onClick={() => { go("home"); setCat(c.id); }}>{c[lang]}</a>)}
          </div>
          <div><h4>{t.footerContact}</h4>
            <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">WhatsApp: 01227326970</a>
            <a href="https://www.instagram.com/girly_jewelryy/" target="_blank" rel="noreferrer">Instagram: @girly_jewelryy</a>
            <a href="https://www.tiktok.com/@girly.jewelry_" target="_blank" rel="noreferrer">TikTok: @girly.jewelry_</a>
            {t.helpLinks.map(h => <a key={h} href="#" onClick={e => e.preventDefault()}>{h}</a>)}
          </div>
        </div>
        <div className="fbot">{t.rights} · {t.demo}</div>
      </div></footer>

      <nav className="mbar"><div className="mbar-in">
        <button onClick={() => go("home")}><span className="mi">🏠</span>{t.home}</button>
        <button onClick={() => { go("home"); document.getElementById("shop")?.scrollIntoView(); }}><span className="mi">🎀</span>{t.shop}</button>
        <button onClick={() => setShowCart(true)}><span className="mi">🛍️</span>{t.cartW}{count > 0 && <span className="badge">{count}</span>}</button>
        <button onClick={() => window.open(`https://wa.me/${WA}`, "_blank")}><span className="mi">💬</span>{t.waW}</button>
      </div></nav>

      {showCart && (
        <div className="overlay" onClick={() => setShowCart(false)}>
          <div className="drawer" onClick={e => e.stopPropagation()}>
            <div className="dhead"><h3>{t.cart}</h3><button className="x" onClick={() => setShowCart(false)}>✕</button></div>
            {cartDetailed.length === 0 ? (
              <div className="empty"><div className="big">🛍️</div><b>{t.emptyCart}</b><p>{t.emptyCartSub}</p></div>
            ) : (<>
              {cartDetailed.map((c, i) => (
                <div className="citem" key={i}><img src={c.p.img} alt="" />
                  <div><h4>{c.p.name[lang]}</h4>
                    <span style={{ fontSize: 13, color: "#9a7282" }}>{c.color === "gold" ? t.gold : t.silver} · {money(c.p.price)}</span>
                    <div className="qty"><button onClick={() => setQty(i, -1)}>−</button><b>{c.qty}</b><button onClick={() => setQty(i, 1)}>+</button></div>
                  </div>
                  <button className="rm" onClick={() => setQty(i, -c.qty)}>🗑</button>
                </div>
              ))}
              <div className="totrow"><span>{t.subtotal}</span><span>{money(subtotal)}</span></div>
              <div className="totrow"><span>{t.shipping}</span><span>{shipFee === 0 ? "🎉 0" : money(shipFee)}</span></div>
              <div className="totrow grand"><span>{t.total}</span><span>{money(total)}</span></div>
              <button className="btn fullbtn" onClick={() => go("checkout")}>{t.checkout}</button>
              <button className="btn ghost fullbtn" onClick={() => setShowCart(false)}>{t.cont}</button>
            </>)}
          </div>
        </div>
      )}

      {quick && <QuickView p={quick} t={t} lang={lang} money={money} close={() => setQuick(null)}
        add={(color, qty) => { add(quick.id, color, qty); setQuick(null); setShowCart(true); }} />}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

function QuickView({ p, t, lang, money, close, add }) {
  const [color, setColor] = useState("gold");
  const [qty, setQty] = useState(1);
  return (
    <div className="overlay" onClick={close}>
      <div className="qv" onClick={e => e.stopPropagation()}>
        <button className="x" onClick={close}>✕</button>
        <img className="main" src={p.img} alt={p.name[lang]} />
        <div className="txt">
          <h3>{p.name[lang]}</h3>
          <div className="price" style={{ fontSize: 24, marginTop: 8 }}>{money(p.price)}
            {p.old && <small> <s>{money(p.old)}</s></small>}</div>
          <p className="desc">{p.desc[lang]}</p>
          <b style={{ color: "var(--deep)", fontSize: 14 }}>{t.color}</b>
          <div className="optrow">
            <button className={"opt" + (color === "gold" ? " on" : "")} onClick={() => setColor("gold")}>✨ {t.gold}</button>
            <button className={"opt" + (color === "silver" ? " on" : "")} onClick={() => setColor("silver")}>🤍 {t.silver}</button>
          </div>
          <b style={{ color: "var(--deep)", fontSize: 14 }}>{t.qty}</b>
          <div className="qty" style={{ margin: "10px 0 18px" }}>
            <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button><b>{qty}</b>
            <button onClick={() => setQty(qty + 1)}>+</button>
          </div>
          <button className="btn fullbtn" onClick={() => add(color, qty)}>{t.addCart} — {money(p.price * qty)}</button>
          <div className="note">{t.policy}</div>
        </div>
      </div>
    </div>
  );
}
