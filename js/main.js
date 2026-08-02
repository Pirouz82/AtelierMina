(function(){
  "use strict";

  /* ---------------- i18n ---------------- */
  const STR = {
    en:{
      brand:"Atelier Mina", brand_atelier:"Atelier", brand_mina:"Mina", nav_home:"Home", view_full_menu:"View full menu", menu_page_title:"Full Menu", f_image:"Product Image", f_image_rules:"Required: JPG / PNG / WebP · max 800 KB · min 400px · max 1600px (long side)", f_image_err_type:"Only JPG, PNG or WebP is allowed.", f_image_err_size:"Image must be 800 KB or smaller.", f_image_err_dim:"Image must be at least 400px and at most 1600px on the long side.", f_image_err_required:"Please upload a product image.", f_order_image:"Reference image (optional)", f_order_image_rules:"JPG / PNG / WebP · max 800 KB · min 400px · max 1600px — photo of the cake or design you want", nav_about:"Our Story", nav_menu:"Menu",
      nav_custom:"Custom Order", nav_contact:"Contact", nav_order_btn:"Order Now",
      hero_eyebrow:"Handcrafted for your moments",
      hero_title:"Cakes shaped<br>like your best stories",
      hero_lead:"Cream and fondant cakes, plus a full finger-food table, designed one occasion at a time — birthdays, weddings, anniversaries, and everything worth celebrating.",
      hero_cta_primary:"Start an Order", hero_cta_secondary:"View the Menu",
      stat_1:"Celebrations served", stat_2:"Signature collections", stat_3:"Made to order",
      about_eyebrow:"The Atelier",
      about_title:"A pastry chef's craft, plated for every table",
      about_p1:"Every cake begins as a sketch and ends as a memory. I work in cream and fondant, building each tier by hand — from soft, whipped finishes to sculpted sugar-paste details — for birthdays, weddings, anniversaries and the moments in between.",
      about_p2:"Alongside the cakes, I set full finger-food tables: delicate sweets and savory bites styled to match your event, so the whole table tells one story.",
      menu_eyebrow:"Signature Collections", menu_title:"Menu &amp; Gallery",
      tab_all:"All", cat_cream:"Cream Cakes", cat_fondant:"Fondant Cakes", cat_finger:"Finger Food",
      tag_birthday:"Birthday", tag_wedding:"Wedding", tag_anniversary:"Anniversary", tag_other:"Other",
      order_this:"Order This",
      custom_title:"Have something specific in mind?",
      custom_lead:"Tell me the occasion, the flavors, the colors — I'll design a cake and finger-food table built entirely around it.",
      custom_cta:"Request a Custom Order",
      contact_eyebrow:"Get in touch", contact_title:"Let's plan your celebration",
      contact_phone_val:"+98 912 000 0000", contact_city:"Tehran, Iran — orders taken across the city",
      contact_cta:"Place an Order",
      footer_text:"&copy; 2026 Atelier Mina. Made to order, with care.",
      footer_admin:"Admin",
      order_title:"Place Your Order", order_sub:"Fill in the details and I'll confirm availability with you directly.",
      f_item:"Item", f_occasion:"Occasion", f_size:"Size / Servings", f_date:"Date Needed",
      f_name:"Full Name", f_phone:"Phone", f_message:"Notes (flavors, colors, message on cake...)",
      f_submit:"Submit Order", custom_item_label:"Custom design (describe below)",
      order_success:"Thank you! Your order request has been sent. I'll contact you shortly to confirm.",
      admin_login_title:"Admin Sign In", admin_login_sub:"Manage your products and view incoming orders.",
      admin_pw_label:"Password", admin_login_btn:"Sign In", admin_wrong_pw:"Incorrect password.", admin_locked:"Too many attempts. Try again later.", admin_pw_min:"Password must be at least 8 characters.", order_send_note:"After submit, WhatsApp and Email will open with your order details.",
      admin_dash_title:"Studio Dashboard", admin_tab_products:"Products", admin_tab_orders:"Orders", admin_tab_settings:"Settings",
      admin_products_heading:"All Products", admin_add_product:"+ Add Product",
      f_name_en:"Name (English)", f_name_fa:"Name (Persian)", f_desc_en:"Description (English)", f_desc_fa:"Description (Persian)",
      f_category:"Category", f_price:"Starting Price (£)", f_icon:"Icon Style", f_occasions:"Occasions",
      f_save:"Save Product", f_cancel:"Cancel", th_name:"Name", th_category:"Category", th_price:"Price", th_actions:"Actions",
      admin_orders_heading:"Incoming Orders", th_order:"#", th_customer:"Customer", th_item:"Item", th_date:"Needed", th_status:"Status",
      status_new:"New", status_confirmed:"Confirmed", status_ready:"Ready", status_completed:"Completed",
      admin_settings_heading:"Change Admin Password", admin_new_pw:"New Password", pw_saved:"Password updated.",
      no_products:"No products yet — add your first one above.", no_orders:"No orders yet.",
      confirm_delete:"Delete this product?", btn_edit:"Edit", btn_delete:"Delete"
    },
    fa:{
      brand:"آتلیه مینا", brand_atelier:"آتلیه", brand_mina:"مینا", nav_home:"خانه", view_full_menu:"مشاهده منوی کامل", menu_page_title:"منوی کامل", f_image:"عکس محصول", f_image_rules:"الزامی: JPG / PNG / WebP · حداکثر ۸۰۰ کیلوبایت · حداقل ۴۰۰ پیکسل · حداکثر ۱۶۰۰ پیکسل (ضلع بزرگ‌تر)", f_image_err_type:"فقط فرمت‌های JPG، PNG یا WebP مجاز است.", f_image_err_size:"حجم عکس باید حداکثر ۸۰۰ کیلوبایت باشد.", f_image_err_dim:"ابعاد عکس باید حداقل ۴۰۰ و حداکثر ۱۶۰۰ پیکسل در ضلع بزرگ‌تر باشد.", f_image_err_required:"لطفاً عکس محصول را بارگذاری کنید.", f_order_image:"عکس نمونه (اختیاری)", f_order_image_rules:"JPG / PNG / WebP · حداکثر ۸۰۰ کیلوبایت · حداقل ۴۰۰ و حداکثر ۱۶۰۰ پیکسل — عکس کیک یا طرح مورد نظر خود را بارگذاری کنید", nav_about:"درباره ما", nav_menu:"منو",
      nav_custom:"سفارش اختصاصی", nav_contact:"تماس", nav_order_btn:"ثبت سفارش",
      hero_eyebrow:"دست‌ساز برای لحظه‌های خاص شما",
      hero_title:"کیک‌هایی به شکل<br>بهترین خاطرات شما",
      hero_lead:"کیک‌های خامه‌ای و فوندانت، همراه با یک میز کامل فینگرفود، هرکدام مخصوص همان مناسبت طراحی می‌شوند؛ تولد، عروسی، سالگرد و هر جشنی که ارزش جشن گرفتن دارد.",
      hero_cta_primary:"شروع سفارش", hero_cta_secondary:"مشاهده منو",
      stat_1:"جشن برگزار شده", stat_2:"مجموعه اختصاصی", stat_3:"سفارشی و بر اساس درخواست شما",
      about_eyebrow:"آتلیه",
      about_title:"هنر یک آشپز حرفه‌ای، روی هر میز جشن شما",
      about_p1:"هر کیک از یک طرح ساده شروع می‌شود و به یک خاطره ماندگار تبدیل می‌شود. کار من با خامه و فوندانت است؛ از لایه‌های نرم و خامه‌ای گرفته تا جزئیات حکاکی‌شده روی خمیر فوندانت، برای تولد، عروسی، سالگرد و هر مناسبت دیگری.",
      about_p2:"در کنار کیک‌ها، یک میز کامل فینگرفود هم آماده می‌کنم؛ شیرینی‌های ظریف و مزه‌های شور، هماهنگ با تم جشن شما تا کل میز یک داستان واحد را روایت کند.",
      menu_eyebrow:"مجموعه‌های اختصاصی", menu_title:"منو و گالری",
      tab_all:"همه", cat_cream:"کیک خامه‌ای", cat_fondant:"کیک فوندانت", cat_finger:"فینگرفود",
      tag_birthday:"تولد", tag_wedding:"عروسی", tag_anniversary:"سالگرد", tag_other:"سایر",
      order_this:"سفارش این مورد",
      custom_title:"طرح خاصی در ذهن دارید؟",
      custom_lead:"مناسبت، طعم و رنگ‌بندی مورد نظرتان را بگویید تا یک کیک و میز فینگرفود کاملاً اختصاصی برایتان طراحی کنم.",
      custom_cta:"درخواست سفارش اختصاصی",
      contact_eyebrow:"در تماس باشید", contact_title:"بیایید جشن‌تان را برنامه‌ریزی کنیم",
      contact_phone_val:"۰۹۱۲۰۰۰۰۰۰۰", contact_city:"تهران، ایران — سفارش‌گیری در سطح شهر",
      contact_cta:"ثبت سفارش",
      footer_text:"© ۲۰۲۶ آتلیه مینا. با دقت و بر اساس سفارش شما ساخته می‌شود.",
      footer_admin:"مدیریت",
      order_title:"ثبت سفارش شما", order_sub:"جزئیات را وارد کنید تا مستقیماً برای هماهنگی نهایی با شما تماس بگیرم.",
      f_item:"محصول", f_occasion:"مناسبت", f_size:"سایز / تعداد نفرات", f_date:"تاریخ مورد نیاز",
      f_name:"نام و نام خانوادگی", f_phone:"شماره تماس", f_message:"توضیحات (طعم، رنگ، متن روی کیک...)",
      f_submit:"ثبت سفارش", custom_item_label:"طرح اختصاصی (در پایین توضیح دهید)",
      order_success:"سپاسگزارم! درخواست سفارش شما ثبت شد. به‌زودی برای تایید نهایی با شما تماس می‌گیرم.",
      admin_login_title:"ورود مدیر", admin_login_sub:"مدیریت محصولات و مشاهده سفارش‌های دریافتی.",
      admin_pw_label:"رمز عبور", admin_login_btn:"ورود", admin_wrong_pw:"رمز عبور اشتباه است.", admin_locked:"تعداد تلاش بیش از حد. بعداً دوباره امتحان کنید.", admin_pw_min:"رمز عبور باید حداقل ۸ کاراکتر باشد.", order_send_note:"پس از ثبت، واتساپ و ایمیل با جزئیات سفارش باز می‌شوند.",
      admin_dash_title:"پنل مدیریت آتلیه", admin_tab_products:"محصولات", admin_tab_orders:"سفارش‌ها", admin_tab_settings:"تنظیمات",
      admin_products_heading:"همه محصولات", admin_add_product:"+ افزودن محصول",
      f_name_en:"نام (انگلیسی)", f_name_fa:"نام (فارسی)", f_desc_en:"توضیحات (انگلیسی)", f_desc_fa:"توضیحات (فارسی)",
      f_category:"دسته‌بندی", f_price:"قیمت پایه (£)", f_icon:"سبک آیکون", f_occasions:"مناسبت‌ها",
      f_save:"ذخیره محصول", f_cancel:"انصراف", th_name:"نام", th_category:"دسته", th_price:"قیمت", th_actions:"عملیات",
      admin_orders_heading:"سفارش‌های دریافتی", th_order:"#", th_customer:"مشتری", th_item:"محصول", th_date:"تاریخ نیاز", th_status:"وضعیت",
      status_new:"جدید", status_confirmed:"تاییدشده", status_ready:"آماده", status_completed:"تحویل‌شده",
      admin_settings_heading:"تغییر رمز مدیر", admin_new_pw:"رمز جدید", pw_saved:"رمز عبور به‌روزرسانی شد.",
      no_products:"هنوز محصولی ثبت نشده — اولین محصول را از بالا اضافه کنید.", no_orders:"هنوز سفارشی ثبت نشده است.",
      confirm_delete:"این محصول حذف شود؟", btn_edit:"ویرایش", btn_delete:"حذف"
    }
  };

  let lang = "en";

  function t(key){ return (STR[lang][key] !== undefined) ? STR[lang][key] : key; }

  function applyStaticI18n(){
    document.querySelectorAll("[data-i18n]").forEach(function(el){
      const key = el.getAttribute("data-i18n");
      el.innerHTML = t(key);
    });
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === "fa") ? "rtl" : "ltr";
    document.querySelectorAll(".lang-switch span[data-lang]").forEach(function(s){
      s.classList.toggle("active", s.getAttribute("data-lang") === lang);
    });
  }

  document.getElementById("langSwitch").addEventListener("click", function(){
    lang = (lang === "en") ? "fa" : "en";
    applyStaticI18n();
    renderMenu();
    if(!document.getElementById("adminOverlay").classList.contains("hidden")){
      renderAdminProducts(); renderAdminOrders();
    }
    populateOrderItemSelect();
  });

  /* ---------------- Icons ---------------- */
  function icon(key, color){
    color = color || "var(--charcoal)";
    const gold = "var(--gold)";
    const icons = {
      tiered:'<path d="M15 46 Q15 40 34 40 Q53 40 53 46 L53 54 L15 54 Z" stroke="'+color+'" stroke-width="1.4"/><path d="M20 40 Q20 32 34 32 Q48 32 48 40" stroke="'+color+'" stroke-width="1.4"/><path d="M25 32 Q25 26 34 26 Q43 26 43 32" stroke="'+color+'" stroke-width="1.4"/><path d="M15 46 Q34 40 53 46" stroke="'+gold+'" stroke-width="1.5"/><path d="M20 40 Q34 35 48 40" stroke="'+gold+'" stroke-width="1.3"/>',
      drip:'<path d="M15 46 Q15 38 34 38 Q53 38 53 46 L53 55 L15 55 Z" stroke="'+color+'" stroke-width="1.4"/><path d="M15 46 Q34 41 53 46" stroke="'+gold+'" stroke-width="1.5"/><path d="M18 46 q0 6 2 9 M27 45 q0 7 2 10 M40 45 q0 7 2 10 M49 46 q0 6 2 9" stroke="'+gold+'" stroke-width="1.3" stroke-linecap="round"/>',
      floral:'<path d="M15 46 Q15 38 34 38 Q53 38 53 46 L53 55 L15 55 Z" stroke="'+color+'" stroke-width="1.4"/><path d="M15 46 Q34 41 53 46" stroke="'+color+'" stroke-width="1.3"/><circle cx="24" cy="41" r="2.6" stroke="'+gold+'" stroke-width="1.2"/><circle cx="34" cy="39" r="2.6" stroke="'+gold+'" stroke-width="1.2"/><circle cx="44" cy="41" r="2.6" stroke="'+gold+'" stroke-width="1.2"/>',
      gold:'<path d="M15 46 Q15 38 34 38 Q53 38 53 46 L53 55 L15 55 Z" stroke="'+color+'" stroke-width="1.4"/><path d="M15 46 Q34 41 53 46" stroke="'+gold+'" stroke-width="1.4"/><path d="M20 43 l4 4 M30 41 l4 4 M40 41 l4 4 M48 43 l4 4" stroke="'+gold+'" stroke-width="1.2"/>',
      tart:'<path d="M14 44 Q34 52 54 44" stroke="'+color+'" stroke-width="1.4"/><path d="M14 44 Q14 30 34 30 Q54 30 54 44" stroke="'+color+'" stroke-width="1.4"/><circle cx="27" cy="36" r="2.2" stroke="'+gold+'" stroke-width="1.2"/><circle cx="34" cy="33" r="2.2" stroke="'+gold+'" stroke-width="1.2"/><circle cx="41" cy="36" r="2.2" stroke="'+gold+'" stroke-width="1.2"/>',
      macaron:'<ellipse cx="34" cy="30" rx="16" ry="7" stroke="'+color+'" stroke-width="1.4"/><rect x="26" y="35" width="16" height="5" stroke="'+gold+'" stroke-width="1.2"/><ellipse cx="34" cy="47" rx="16" ry="7" stroke="'+color+'" stroke-width="1.4"/>',
      canape:'<rect x="14" y="40" width="40" height="6" rx="1" stroke="'+color+'" stroke-width="1.4"/><path d="M20 40 v-10 M30 40 v-14 M40 40 v-9 M48 40 v-13" stroke="'+color+'" stroke-width="1.3"/><circle cx="20" cy="27" r="2.4" stroke="'+gold+'" stroke-width="1.2"/><circle cx="30" cy="23" r="2.4" stroke="'+gold+'" stroke-width="1.2"/><circle cx="40" cy="28" r="2.4" stroke="'+gold+'" stroke-width="1.2"/><circle cx="48" cy="24" r="2.4" stroke="'+gold+'" stroke-width="1.2"/>'
    };
    return '<svg viewBox="0 0 68 60" fill="none">'+(icons[key]||icons.tiered)+'</svg>';
  }

  /* ---------------- Data ---------------- */
  const seedProducts = [
    {id:"p1", category:"cake-cream", icon:"drip", image:"assets/strawberry-cream-cake.png", price:65,
      en:{name:"Strawberry Cream Cake", desc:"Whipped vanilla cream, fresh strawberries, soft sponge layers."},
      fa:{name:"کیک خامه‌ای توت‌فرنگی", desc:"خامه وانیلی سبک، توت‌فرنگی تازه و لایه‌های نرم اسفنجی."},
      occasion:["birthday","anniversary"]},
    {id:"p2", category:"cake-cream", icon:"floral", image:"assets/rose-pistachio-cake.png", price:70,
      en:{name:"Rose & Pistachio Cream Cake", desc:"Rosewater cream, pistachio crumble, delicate floral piping."},
      fa:{name:"کیک خامه‌ای گلاب و پسته", desc:"خامه گلاب، خرده پسته و گلچینی ظریف روی کیک."},
      occasion:["wedding","anniversary"]},
    {id:"p3", category:"cake-cream", icon:"gold", image:"assets/chocolate-ganache-cake.png", price:75,
      en:{name:"Chocolate Ganache Cake", desc:"Dark ganache drip over layered chocolate sponge."},
      fa:{name:"کیک گاناش شکلاتی", desc:"گاناش تلخ روی لایه‌های نرم اسفنج شکلاتی."},
      occasion:["birthday","other"]},
    {id:"p4", category:"cake-fondant", icon:"tiered", image:"assets/Fondant-Wedding-Cake.png", price:180,
      en:{name:"Elegant Wedding Fondant Cake", desc:"Three-tier fondant with hand-sculpted sugar florals."},
      fa:{name:"کیک فوندانت عروسی", desc:"کیک سه‌طبقه فوندانت با گل‌های شکری دست‌ساز."},
      occasion:["wedding"]},
    {id:"p5", category:"cake-fondant", icon:"floral", image:"assets/Floral-Fondant-Birthday-Cake.png", price:120,
      en:{name:"Floral Fondant Birthday Cake", desc:"Single-tier fondant finished with a garden of piped flowers."},
      fa:{name:"کیک فوندانت گل‌آرایی تولد", desc:"کیک یک‌طبقه فوندانت با تزیین کامل گل‌های قنادی."},
      occasion:["birthday"]},
    {id:"p6", category:"cake-fondant", icon:"gold", image:"assets/Fondant-Anniversary-Cake.png", price:150,
      en:{name:"Gold Leaf Anniversary Cake", desc:"Ivory fondant finished with edible gold leaf detailing."},
      fa:{name:"کیک فوندانت ورقه طلا", desc:"فوندانت شیری با تزیین ورقه طلای خوراکی برای سالگرد."},
      occasion:["anniversary"]},
    {id:"p7", category:"finger-food", icon:"tart", image:"assets/Mini-Fruit-Tarts.png", price:3,
      en:{name:"Mini Fruit Tarts", desc:"Buttery tart shells, pastry cream, seasonal fruit. Priced per piece."},
      fa:{name:"تارت میوه‌ای مینی", desc:"خمیر تارت کره‌ای، کرم پاتیسیر و میوه فصل. قیمت به ازای هر عدد."},
      occasion:["birthday","wedding","anniversary","other"]},
    {id:"p8", category:"finger-food", icon:"macaron", image:"assets/Macaron-Assortment.png", price:2.5,
      en:{name:"Macaron Assortment", desc:"A colorful mix of classic French macarons. Priced per piece."},
      fa:{name:"ماکارون رنگی", desc:"ترکیبی رنگارنگ از ماکارون‌های اصیل فرانسوی. قیمت به ازای هر عدد."},
      occasion:["birthday","wedding","other"]},
    {id:"p9", category:"finger-food", icon:"canape", image:"assets/Savory-Canapé-Platter.png", price:3.5,
      en:{name:"Savory Canapé Platter", desc:"An elegant mix of cheese, herb and smoked bites. Priced per piece."},
      fa:{name:"پلاتر کاناپه شور", desc:"ترکیبی شیک از کاناپه‌های پنیری، گیاهی و دودی. قیمت به ازای هر عدد."},
      occasion:["wedding","anniversary","other"]}
  ];

  let products = [];
  let orders = [];
  let activeCategory = "all";
  /* Business contact — change these to your real numbers */
  const BUSINESS = {
    whatsapp: "447393442057",   // country code + number, no + or spaces
    email: "roozbehan.mina59@gmail.com"
  };

  /* Admin security (client-side hardening — not a substitute for a real backend) */
  const ADMIN_SALT = "atelier-mina-v1-salt";
  const ADMIN_SESSION_KEY = "am_admin_session";
  const ADMIN_LOCK_KEY = "am_admin_lock";
  const ADMIN_MAX_TRIES = 5;
  const ADMIN_LOCK_MS = 5 * 60 * 1000; // 5 minutes
  const ADMIN_SESSION_MS = 30 * 60 * 1000; // 30 minutes
  // Default password: AtelierMina2026!  (hashed at runtime; never stored in plain text after first run)
  const ADMIN_DEFAULT_PLAIN = "AtelierMina2026!";
  let adminPasswordHash = null;

  async function loadData(){
    try{
      const p = await window.storage.get("products", true);
      products = p ? JSON.parse(p.value) : seedProducts;
      // merge image paths from seed for products that lack them
      seedProducts.forEach(function(s){
        if(!s.image) return;
        const match = products.find(function(pr){ return pr.id===s.id; });
        if(match && !match.image) match.image = s.image;
      });
    }catch(e){ products = seedProducts; await saveProducts(); }
    try{
      const o = await window.storage.get("orders", true);
      orders = o ? JSON.parse(o.value) : [];
    }catch(e){ orders = []; }
    try{
      const pw = await window.storage.get("admin-password-hash", true);
      if(pw && pw.value){
        adminPasswordHash = pw.value;
      } else {
        // migrate from legacy plain password if present
        try{
          const legacy = await window.storage.get("admin-password", true);
          if(legacy && legacy.value && legacy.value.length < 80 && legacy.value.indexOf(" ")===-1){
            adminPasswordHash = await hashPassword(legacy.value);
          } else {
            adminPasswordHash = await hashPassword(ADMIN_DEFAULT_PLAIN);
          }
        }catch(e2){
          adminPasswordHash = await hashPassword(ADMIN_DEFAULT_PLAIN);
        }
        await saveAdminPasswordHash();
      }
    }catch(e){
      adminPasswordHash = await hashPassword(ADMIN_DEFAULT_PLAIN);
    }
  }
  async function hashPassword(plain){
    const data = new TextEncoder().encode(ADMIN_SALT + String(plain));
    const buf = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(buf)).map(function(b){ return b.toString(16).padStart(2,"0"); }).join("");
  }
  async function saveProducts(){
    try{ await window.storage.set("products", JSON.stringify(products), true); }catch(e){ showToast("Storage error saving products."); }
  }
  async function saveOrders(){
    try{ await window.storage.set("orders", JSON.stringify(orders), true); }catch(e){ showToast("Storage error saving orders."); }
  }
  async function saveAdminPasswordHash(){
    try{ await window.storage.set("admin-password-hash", adminPasswordHash, true); }catch(e){ showToast("Storage error saving password."); }
  }
  function getLockState(){
    try{ return JSON.parse(sessionStorage.getItem(ADMIN_LOCK_KEY) || "null"); }catch(e){ return null; }
  }
  function setLockState(state){
    if(!state) sessionStorage.removeItem(ADMIN_LOCK_KEY);
    else sessionStorage.setItem(ADMIN_LOCK_KEY, JSON.stringify(state));
  }
  function isAdminLocked(){
    const s = getLockState();
    if(!s || !s.until) return false;
    if(Date.now() >= s.until){ setLockState(null); return false; }
    return true;
  }
  function registerFailedLogin(){
    const s = getLockState() || { tries: 0, until: 0 };
    s.tries = (s.tries || 0) + 1;
    if(s.tries >= ADMIN_MAX_TRIES){
      s.until = Date.now() + ADMIN_LOCK_MS;
      s.tries = 0;
    }
    setLockState(s);
    return s;
  }
  function clearFailedLogins(){ setLockState(null); }
  function createAdminSession(){
    const token = Math.random().toString(36).slice(2) + Date.now().toString(36);
    const payload = { token: token, exp: Date.now() + ADMIN_SESSION_MS };
    sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(payload));
    return payload;
  }
  function clearAdminSession(){ sessionStorage.removeItem(ADMIN_SESSION_KEY); }
  function hasValidAdminSession(){
    try{
      const s = JSON.parse(sessionStorage.getItem(ADMIN_SESSION_KEY) || "null");
      if(!s || !s.exp || Date.now() > s.exp){ clearAdminSession(); return false; }
      return true;
    }catch(e){ clearAdminSession(); return false; }
  }
  function refreshAdminSession(){
    if(hasValidAdminSession()) createAdminSession();
  }
  function buildOrderMessage(order){
    const lines = [
      "New order from Atelier Mina website",
      "Order #: " + order.orderNumber,
      "Name: " + order.name,
      "Phone: " + order.phone,
      "Item: " + order.itemLabel,
      "Occasion: " + order.occasion,
      "Size: " + (order.size || "-"),
      "Date needed: " + (order.neededDate || "-"),
      "Notes: " + (order.message || "-")
    ];
    if(order.image) lines.push("Reference image: attached in site admin / customer will resend if needed");
    return lines.join("\n");
  }
  function openWhatsAppOrder(order){
    const text = encodeURIComponent(buildOrderMessage(order));
    const url = "https://wa.me/" + BUSINESS.whatsapp + "?text=" + text;
    window.open(url, "_blank", "noopener,noreferrer");
  }
  function openEmailOrder(order){
    const subject = encodeURIComponent("Atelier Mina Order " + order.orderNumber);
    const body = encodeURIComponent(buildOrderMessage(order));
    const url = "mailto:" + BUSINESS.email + "?subject=" + subject + "&body=" + body;
    window.location.href = url;
  }

  function showToast(msg){
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(el._t);
    el._t = setTimeout(function(){ el.classList.add("hidden"); }, 3200);
  }

  /* ---------------- Menu rendering ---------------- */
  const categories = ["all","cake-cream","cake-fondant","finger-food"];
  function categoryLabel(cat){
    if(cat==="all") return t("tab_all");
    if(cat==="cake-cream") return t("cat_cream");
    if(cat==="cake-fondant") return t("cat_fondant");
    return t("cat_finger");
  }
  function renderTabs(){
    const wrap = document.getElementById("menuTabs");
    wrap.innerHTML = "";
    categories.forEach(function(cat){
      const b = document.createElement("button");
      b.className = "tab" + (activeCategory===cat ? " active":"");
      b.textContent = categoryLabel(cat);
      b.addEventListener("click", function(){ activeCategory = cat; renderMenu(); });
      wrap.appendChild(b);
    });
  }
  function tagLabel(tag){
    return t("tag_"+tag);
  }
  function renderMenu(){
    const grid = document.getElementById("menuGrid");
    if(!grid) return;
    const limitAttr = grid.getAttribute("data-limit");
    const limit = limitAttr ? parseInt(limitAttr, 10) : 0;
    const showTabs = !limit;
    const tabsWrap = document.getElementById("menuTabs");
    if(showTabs && tabsWrap) renderTabs();
    else if(tabsWrap) tabsWrap.innerHTML = "";

    grid.innerHTML = "";
    let list = products.filter(function(p){ return activeCategory==="all" || p.category===activeCategory; });
    if(limit > 0) list = list.slice(0, limit);
    if(list.length===0){
      grid.innerHTML = '<div class="empty-note" style="grid-column:1/-1;">'+t("no_products")+'</div>';
      return;
    }
    list.forEach(function(p){
      const card = document.createElement("div");
      card.className = "card";
      const data = p[lang];
      const tagsHtml = p.occasion.map(function(o){ return '<span class="tag">'+tagLabel(o)+'</span>'; }).join("");
      const mediaHtml = p.image
        ? '<div class="card-photo"><img src="'+p.image+'" alt="'+data.name+'"></div>'
        : '<div class="card-icon">'+icon(p.icon)+'</div>';
      card.innerHTML =
        mediaHtml+
        '<h3>'+data.name+'</h3>'+
        '<p class="desc">'+data.desc+'</p>'+
        '<div class="card-tags">'+tagsHtml+'</div>'+
        '<div class="card-foot"><span class="price">£'+p.price+'</span>'+
        '<button class="btn btn-sm order-this">'+t("order_this")+'</button></div>';
      card.querySelector(".order-this").addEventListener("click", function(){ openOrderModal(p.id); });
      grid.appendChild(card);
    });
  }

  /* ---------------- Order Modal ---------------- */
  const orderModal = document.getElementById("orderModal");
  function populateOrderItemSelect(preselectId){
    const sel = document.getElementById("orderItem");
    sel.innerHTML = "";
    const customOpt = document.createElement("option");
    customOpt.value = "custom";
    customOpt.textContent = t("custom_item_label");
    sel.appendChild(customOpt);
    products.forEach(function(p){
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = p[lang].name + " — £" + p.price;
      sel.appendChild(opt);
    });
    if(preselectId) sel.value = preselectId;
  }
  function openOrderModal(productId){
    populateOrderItemSelect(productId || "custom");
    orderModal.classList.remove("hidden");
  }
  function bindClick(id, fn){
    const el = document.getElementById(id);
    if(el) el.addEventListener("click", fn);
  }
  bindClick("heroOrderBtn", function(){ openOrderModal(); });
  bindClick("openOrderTop", function(){ openOrderModal(); });
  bindClick("openCustomOrder", function(){ openOrderModal("custom"); });
  bindClick("openOrderContact", function(){ openOrderModal(); });
  bindClick("closeOrder", function(){ orderModal.classList.add("hidden"); });
  if(orderModal) orderModal.addEventListener("click", function(e){ if(e.target===orderModal) orderModal.classList.add("hidden"); });

  document.getElementById("orderForm").addEventListener("submit", async function(e){
    e.preventDefault();
    const itemId = document.getElementById("orderItem").value;
    const itemLabel = (itemId==="custom") ? t("custom_item_label") : (products.find(function(p){return p.id===itemId;})||{})[lang].name;
    const orderImgErr = document.getElementById("orderImageError");
    if(orderImgErr && orderImgErr.textContent){
      showToast(orderImgErr.textContent);
      return;
    }
    const orderImageData = (document.getElementById("orderImageData") && document.getElementById("orderImageData").value) || "";
    const order = {
      id: "o_" + Date.now(),
      orderNumber: "ATL-" + Math.floor(1000 + Math.random()*9000),
      createdAt: new Date().toISOString(),
      itemId: itemId,
      itemLabel: itemLabel,
      occasion: document.getElementById("orderOccasion").value,
      size: document.getElementById("orderSize").value,
      neededDate: document.getElementById("orderDate").value,
      name: document.getElementById("orderName").value,
      phone: document.getElementById("orderPhone").value,
      message: document.getElementById("orderMessage").value,
      image: orderImageData || null,
      status: "new"
    };
    orders.unshift(order);
    await saveOrders();
    document.getElementById("orderForm").reset();
    const oi = document.getElementById("orderImage");
    if(oi) oi.value = "";
    const oid = document.getElementById("orderImageData");
    if(oid) oid.value = "";
    const oip = document.getElementById("orderImagePreview");
    if(oip){ oip.innerHTML = ""; oip.classList.add("hidden"); }
    if(orderImgErr) orderImgErr.textContent = "";
    orderModal.classList.add("hidden");
    showToast(t("order_success") + " (#" + order.orderNumber + ")");
    // Send via WhatsApp + Email
    try { openWhatsAppOrder(order); } catch(e) {}
    setTimeout(function(){ try { openEmailOrder(order); } catch(e) {} }, 600);
    if(!document.getElementById("adminOverlay").classList.contains("hidden")) renderAdminOrders();
  });

  /* ---------------- Admin ---------------- */
  const adminOverlay = document.getElementById("adminOverlay");
  document.getElementById("openAdmin").addEventListener("click", function(){
    adminOverlay.classList.remove("hidden");
    document.getElementById("adminPassword").value = "";
    document.getElementById("adminLoginError").textContent = "";
    if(hasValidAdminSession()){
      document.getElementById("adminLogin").classList.add("hidden");
      document.getElementById("adminDashboard").classList.remove("hidden");
      refreshAdminSession();
      renderAdminProducts();
      renderAdminOrders();
    } else {
      document.getElementById("adminLogin").classList.remove("hidden");
      document.getElementById("adminDashboard").classList.add("hidden");
      if(isAdminLocked()){
        const s = getLockState();
        const mins = Math.ceil((s.until - Date.now()) / 60000);
        document.getElementById("adminLoginError").textContent = t("admin_locked") + " (" + mins + " min)";
      }
    }
  });
  document.getElementById("closeAdmin").addEventListener("click", function(){ adminOverlay.classList.add("hidden"); });
  adminOverlay.addEventListener("click", function(e){ if(e.target===adminOverlay) adminOverlay.classList.add("hidden"); });

  document.getElementById("adminLoginBtn").addEventListener("click", async function(){
    const err = document.getElementById("adminLoginError");
    err.textContent = "";
    if(isAdminLocked()){
      const s = getLockState();
      const mins = Math.ceil((s.until - Date.now()) / 60000);
      err.textContent = t("admin_locked") + " (" + mins + " min)";
      return;
    }
    const val = document.getElementById("adminPassword").value;
    if(!val || val.length < 6){
      err.textContent = t("admin_wrong_pw");
      return;
    }
    const hashed = await hashPassword(val);
    if(hashed === adminPasswordHash){
      clearFailedLogins();
      createAdminSession();
      document.getElementById("adminPassword").value = "";
      document.getElementById("adminLogin").classList.add("hidden");
      document.getElementById("adminDashboard").classList.remove("hidden");
      renderAdminProducts();
      renderAdminOrders();
    } else {
      const s = registerFailedLogin();
      if(isAdminLocked()){
        err.textContent = t("admin_locked");
      } else {
        const left = ADMIN_MAX_TRIES - (s.tries || 0);
        err.textContent = t("admin_wrong_pw") + (left > 0 ? " (" + left + ")" : "");
      }
    }
  });

  document.querySelectorAll(".admin-tab").forEach(function(tabBtn){
    tabBtn.addEventListener("click", function(){
      document.querySelectorAll(".admin-tab").forEach(function(b){ b.classList.remove("active"); });
      tabBtn.classList.add("active");
      const tabName = tabBtn.getAttribute("data-tab");
      ["products","orders","settings"].forEach(function(name){
        document.getElementById("tab"+name.charAt(0).toUpperCase()+name.slice(1)).classList.toggle("hidden", name!==tabName);
      });
    });
  });

  function renderAdminProducts(){
    const wrap = document.getElementById("productsTableWrap");
    if(products.length===0){ wrap.innerHTML = '<div class="empty-note">'+t("no_products")+'</div>'; return; }
    let html = '<table class="admin-table"><thead><tr><th>'+t("th_name")+'</th><th>'+t("th_category")+'</th><th>'+t("th_price")+'</th><th>'+t("th_actions")+'</th></tr></thead><tbody>';
    products.forEach(function(p){
      html += '<tr><td>'+p.en.name+'<br><span dir="rtl" style="color:var(--charcoal-soft);font-size:12px;">'+p.fa.name+'</span></td>'+
        '<td>'+categoryLabel(p.category)+'</td><td>£'+p.price+'</td>'+
        '<td class="row-actions"><button class="icon-btn" data-edit="'+p.id+'">'+t("btn_edit")+'</button> <button class="icon-btn" data-del="'+p.id+'">'+t("btn_delete")+'</button></td></tr>';
    });
    html += "</tbody></table>";
    wrap.innerHTML = html;
    wrap.querySelectorAll("[data-edit]").forEach(function(btn){
      btn.addEventListener("click", function(){ editProduct(btn.getAttribute("data-edit")); });
    });
    wrap.querySelectorAll("[data-del]").forEach(function(btn){
      btn.addEventListener("click", async function(){
        if(confirm(t("confirm_delete"))){
          products = products.filter(function(p){ return p.id !== btn.getAttribute("data-del"); });
          await saveProducts();
          renderAdminProducts();
          renderMenu();
        }
      });
    });
  }

  function statusLabel(s){ return t("status_"+s); }
  function renderAdminOrders(){
    const wrap = document.getElementById("ordersTableWrap");
    if(orders.length===0){ wrap.innerHTML = '<div class="empty-note">'+t("no_orders")+'</div>'; return; }
    let html = '<table class="admin-table"><thead><tr><th>'+t("th_order")+'</th><th>'+t("th_customer")+'</th><th>'+t("th_item")+'</th><th>'+t("th_date")+'</th><th>'+t("th_status")+'</th></tr></thead><tbody>';
    orders.forEach(function(o){
      const refImg = o.image ? '<br><a href="'+o.image+'" target="_blank" rel="noopener"><img src="'+o.image+'" alt="ref" style="width:48px;height:48px;object-fit:cover;border-radius:4px;margin-top:6px;border:1px solid var(--line);"></a>' : '';
      html += '<tr><td>'+o.orderNumber+'</td><td>'+o.name+'<br><span style="color:var(--charcoal-soft);font-size:12px;">'+o.phone+'</span></td>'+
        '<td>'+o.itemLabel+(o.message ? '<br><span style="color:var(--charcoal-soft);font-size:12px;">'+o.message+'</span>' : '')+refImg+'</td>'+
        '<td>'+(o.neededDate||"-")+'</td>'+
        '<td><select class="status-select" data-order="'+o.id+'">'+
          ["new","confirmed","ready","completed"].map(function(s){
            return '<option value="'+s+'" '+(o.status===s?"selected":"")+'>'+statusLabel(s)+'</option>';
          }).join("")+
        '</select></td></tr>';
    });
    html += "</tbody></table>";
    wrap.innerHTML = html;
    wrap.querySelectorAll(".status-select").forEach(function(sel){
      sel.addEventListener("change", async function(){
        const order = orders.find(function(o){ return o.id===sel.getAttribute("data-order"); });
        if(order){ order.status = sel.value; await saveOrders(); }
      });
    });
  }


  /* Image upload rules for web */
  const IMG_MAX_BYTES = 800 * 1024; // 800 KB
  const IMG_MIN_SIDE = 400;
  const IMG_MAX_SIDE = 1600;
  const IMG_TYPES = ["image/jpeg", "image/png", "image/webp"];

  function setImageError(msg){
    const el = document.getElementById("pfImageError");
    if(el) el.textContent = msg || "";
  }
  function setImagePreview(src){
    const box = document.getElementById("pfImagePreview");
    if(!box) return;
    if(src){
      box.innerHTML = '<img src="'+src+'" alt="preview">';
      box.classList.remove("hidden");
    } else {
      box.innerHTML = "";
      box.classList.add("hidden");
    }
  }
  function processProductImage(file){
    return new Promise(function(resolve, reject){
      if(!file){ reject("empty"); return; }
      if(IMG_TYPES.indexOf(file.type) === -1){
        reject(t("f_image_err_type")); return;
      }
      if(file.size > IMG_MAX_BYTES){
        reject(t("f_image_err_size")); return;
      }
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = function(){
        const w = img.naturalWidth, h = img.naturalHeight;
        const longSide = Math.max(w, h);
        const shortSide = Math.min(w, h);
        URL.revokeObjectURL(url);
        if(shortSide < IMG_MIN_SIDE || longSide > IMG_MAX_SIDE){
          reject(t("f_image_err_dim")); return;
        }
        // Resize/compress to web-friendly JPEG data URL (max 1200 long side)
        const maxOut = 1200;
        let outW = w, outH = h;
        if(longSide > maxOut){
          const scale = maxOut / longSide;
          outW = Math.round(w * scale);
          outH = Math.round(h * scale);
        }
        const canvas = document.createElement("canvas");
        canvas.width = outW; canvas.height = outH;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, outW, outH);
        let quality = 0.82;
        let dataUrl = canvas.toDataURL("image/jpeg", quality);
        // Keep under ~700KB in base64 if possible
        while(dataUrl.length > 950000 && quality > 0.55){
          quality -= 0.07;
          dataUrl = canvas.toDataURL("image/jpeg", quality);
        }
        resolve(dataUrl);
      };
      img.onerror = function(){ URL.revokeObjectURL(url); reject(t("f_image_err_type")); };
      img.src = url;
    });
  }

  // bind file input once DOM ready path - after productForm exists

  (function bindOrderImageInput(){
    const input = document.getElementById("orderImage");
    if(!input) return;
    input.addEventListener("change", async function(){
      const errEl = document.getElementById("orderImageError");
      const dataEl = document.getElementById("orderImageData");
      const prev = document.getElementById("orderImagePreview");
      if(errEl) errEl.textContent = "";
      const file = input.files && input.files[0];
      if(!file){
        if(dataEl) dataEl.value = "";
        if(prev){ prev.innerHTML = ""; prev.classList.add("hidden"); }
        return;
      }
      try{
        const dataUrl = await processProductImage(file);
        if(dataEl) dataEl.value = dataUrl;
        if(prev){
          prev.innerHTML = '<img src="'+dataUrl+'" alt="reference">';
          prev.classList.remove("hidden");
        }
      }catch(err){
        if(dataEl) dataEl.value = "";
        if(prev){ prev.innerHTML = ""; prev.classList.add("hidden"); }
        input.value = "";
        if(errEl) errEl.textContent = typeof err === "string" ? err : t("f_image_err_type");
      }
    });
  })();

  (function bindImageInput(){
    const input = document.getElementById("pfImage");
    if(!input) return;
    input.addEventListener("change", async function(){
      setImageError("");
      const file = input.files && input.files[0];
      if(!file){
        document.getElementById("pfImageData").value = "";
        setImagePreview("");
        return;
      }
      try{
        const dataUrl = await processProductImage(file);
        document.getElementById("pfImageData").value = dataUrl;
        setImagePreview(dataUrl);
      }catch(err){
        document.getElementById("pfImageData").value = "";
        setImagePreview("");
        input.value = "";
        setImageError(typeof err === "string" ? err : t("f_image_err_type"));
      }
    });
  })();

  const productForm = document.getElementById("productForm");
  document.getElementById("showAddProduct").addEventListener("click", function(){
    resetProductForm();
    productForm.classList.add("show");
  });
  document.getElementById("cancelProduct").addEventListener("click", function(){
    productForm.classList.remove("show");
  });
  function resetProductForm(){
    document.getElementById("pfId").value = "";
    document.getElementById("pfNameEn").value = "";
    document.getElementById("pfNameFa").value = "";
    document.getElementById("pfDescEn").value = "";
    document.getElementById("pfDescFa").value = "";
    document.getElementById("pfCategory").value = "cake-cream";
    document.getElementById("pfPrice").value = "";
    document.getElementById("pfIcon").value = "tiered";
    document.querySelectorAll(".pfOcc").forEach(function(c){ c.checked = false; });
    const pfImage = document.getElementById("pfImage");
    if(pfImage) pfImage.value = "";
    const pfImageData = document.getElementById("pfImageData");
    if(pfImageData) pfImageData.value = "";
    setImageError("");
    setImagePreview("");
  }
  function editProduct(id){
    const p = products.find(function(pr){ return pr.id===id; });
    if(!p) return;
    document.getElementById("pfId").value = p.id;
    document.getElementById("pfNameEn").value = p.en.name;
    document.getElementById("pfNameFa").value = p.fa.name;
    document.getElementById("pfDescEn").value = p.en.desc;
    document.getElementById("pfDescFa").value = p.fa.desc;
    document.getElementById("pfCategory").value = p.category;
    document.getElementById("pfPrice").value = p.price;
    document.getElementById("pfIcon").value = p.icon;
    document.querySelectorAll(".pfOcc").forEach(function(c){ c.checked = p.occasion.indexOf(c.value)!==-1; });
    const pfImage = document.getElementById("pfImage");
    if(pfImage) pfImage.value = "";
    const pfImageData = document.getElementById("pfImageData");
    if(pfImageData) pfImageData.value = p.image && String(p.image).indexOf("data:")===0 ? p.image : "";
    setImageError("");
    setImagePreview(p.image || "");
    productForm.classList.add("show");
  }
  document.getElementById("saveProduct").addEventListener("click", async function(){
    const id = document.getElementById("pfId").value || ("p_" + Date.now());
    const occasion = Array.prototype.slice.call(document.querySelectorAll(".pfOcc:checked")).map(function(c){ return c.value; });
    const nameEn = document.getElementById("pfNameEn").value.trim();
    const nameFa = document.getElementById("pfNameFa").value.trim();
    if(!nameEn && !nameFa){ showToast("Please add at least a product name."); return; }
    setImageError("");
    const existingIndex = products.findIndex(function(p){ return p.id===id; });
    const existing = existingIndex >= 0 ? products[existingIndex] : null;
    let imageVal = (document.getElementById("pfImageData") && document.getElementById("pfImageData").value) || "";
    if(!imageVal && existing && existing.image) imageVal = existing.image;
    if(!imageVal){
      setImageError(t("f_image_err_required"));
      showToast(t("f_image_err_required"));
      return;
    }
    const newP = {
      id:id,
      category: document.getElementById("pfCategory").value,
      icon: document.getElementById("pfIcon").value,
      image: imageVal,
      price: parseFloat(document.getElementById("pfPrice").value) || 0,
      en:{ name:nameEn||nameFa, desc:document.getElementById("pfDescEn").value.trim() },
      fa:{ name:nameFa||nameEn, desc:document.getElementById("pfDescFa").value.trim() },
      occasion: occasion.length ? occasion : ["other"]
    };
    if(existingIndex>=0) products[existingIndex] = newP; else products.push(newP);
    await saveProducts();
    productForm.classList.remove("show");
    resetProductForm();
    renderAdminProducts();
    renderMenu();
    showToast("Product saved.");
  });

  document.getElementById("saveAdminPw").addEventListener("click", async function(){
    const val = document.getElementById("newAdminPw").value;
    if(val && val.length >= 8){
      adminPasswordHash = await hashPassword(val);
      await saveAdminPasswordHash();
      document.getElementById("newAdminPw").value = "";
      createAdminSession();
      showToast(t("pw_saved"));
    } else {
      showToast(t("admin_pw_min"));
    }
  });

  /* ---------------- Init ---------------- */
  (async function init(){
    await loadData();
    applyStaticI18n();
    renderMenu();
    populateOrderItemSelect();
  })();

})();
