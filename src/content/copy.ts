import { SITE } from "./site";

export type Locale = "he" | "en";

export function getCopy(locale: Locale) {
  const isHe = locale === "he";
  return {
    locale,
    dir: isHe ? ("rtl" as const) : ("ltr" as const),
    meta: {
      title: isHe
        ? `${SITE.brand} · ספרי תורה מהודרים · ${SITE.contactName}`
        : `${SITE.brandEn} · Mehudar Sifrei Torah · ${SITE.contactNameEn}`,
      description: isHe
        ? `${SITE.brand} בראשות סופר הסת״ם המומחה ${SITE.contactName}. ספרי תורה ספרדים ותימנים, כשרים ומהודרים · ${SITE.yearsExperience} שנות ניסיון · אלעד`
        : `${SITE.brandEn}, led by expert sofer stam ${SITE.contactNameEn}. Sephardic and Yemenite Sifrei Torah, kosher and mehudar · ${SITE.yearsExperience} years of experience · Elad`,
    },
    nav: {
      about: isHe ? "אודות" : "About",
      services: isHe ? "שירותים" : "Services",
      testimonials: isHe ? "המלצות" : "Testimonials",
      faq: isHe ? "שאלות" : "FAQ",
      contact: isHe ? "צור קשר" : "Contact",
      ctaCall: isHe ? "התקשרו עכשיו" : "Call now",
      openMenu: isHe ? "פתח תפריט" : "Open menu",
      closeMenu: isHe ? "סגור תפריט" : "Close menu",
      switchLabel: isHe ? "EN" : "עב",
      switchHref: isHe ? "/en" : "/",
    },
    hero: {
      eyebrow: isHe ? `${SITE.brand} · אלעד` : `${SITE.brandEn} · Elad`,
      verse: isHe ? "וְעַתָּה כִּתְבוּ לָכֶם אֶת הַשִּׁירָה הַזֹּאת" : "“Now therefore write this song for you”",
      verseSource: isHe ? "דברים ל״א, י״ט" : "Deuteronomy 31:19",
      h1: isHe ? "כתיבת ספרי תורה מהודרים" : "Writing mehudar Sifrei Torah",
      h1Line2: isHe ? "ע״י סופר ירא שמיים" : "by a G-d-fearing sofer",
      h1YearsSuffix: isHe ? "" : "",
      h2: isHe
        ? `ס״ת ספרדים & תימנים · ${SITE.yearsExperience} שנות ניסיון ועשייה מבורכת`
        : `Sephardic & Yemenite Sifrei Torah · ${SITE.yearsExperience} years of blessed work`,
      ctaPrimary: isHe ? "לתיאום שיחה" : "Schedule a call",
      ctaCall: isHe ? "התקשרו עכשיו" : "Call now",
      ctaSecondary: isHe
        ? "וואטסאפ להרב יגאל"
        : "WhatsApp Rabbi Yigal",
      micro: isHe
        ? "שיחה · ואז פגישה באלעד אם מתאים"
        : "A call · then a meeting in Elad if it fits",
      valueLine: isHe
        ? "קלף ודיו מהסוג המהודר ביותר, עם תעודת כשרות"
        : "Klaf and ink of the most mehudar kind, with a kashrut certificate",
      simulation: isHe ? "צילום להמחשה" : "Illustrative photo",
    },
    trust: isHe
      ? `תפילין · מזוזות · מגילות · ספרי תורה · פיטום הקטורת · משמרת סת״ם · יד רפאל · ${SITE.yearsExperience} שנה`
      : `Tefillin · mezuzot · megillot · Sifrei Torah · Pitum HaKetoret · Mishmeret Stam · Yad Rafael · ${SITE.yearsExperience} years`,
    about: {
      h2: isHe ? "שמי יגאל עמרני" : "My name is Yigal Amarani",
      body: isHe
        ? `בעלים של מכון הסת״ם מקור חכמה, אברך כולל בשעות הלילה ועוסק בתחום הסת״ם במשך היום. ב״ה כבר ${SITE.yearsExperience} שנים של עשייה מבורכת. בנוסף, הריני בעל תעודה של סופר ממכון משמרת סת״ם בראשות הרב קליין בבני ברק, וכן תעודה של סופר ומגיה מוסמך ממכון יד רפאל של הרב מועלם.`
        : `Owner of the Makor Chochma stam institute, a kollel avrech at night and working in stam by day, thank G-d, ${SITE.yearsExperience} years of blessed work. I hold a sofer certificate from Mishmeret Stam, headed by Rabbi Klein in Bnei Brak, and a certified sofer and magiah certificate from Yad Rafael under Rabbi Moalem.`,
      line: isHe
        ? "אני מזמין אתכם לפגישת ייעוץ שבה אכיר אתכם ואת משפחתכם, ואתן לכם את הכלים והידע הנחוצים: למה חובה לשים לב כאשר קונים ס״ת ואיזה דגשים צריך לקחת בחשבון. כך נוכל יחד להתאים לכם את הס״ת המהודר ביותר, בדיוק בשבילכם."
        : "I invite you to a consultation where I will get to know you and your family, and give you the tools and knowledge you need: what to watch for when buying a Sefer Torah and which points to consider. Together we will match the most mehudar Sefer Torah, exactly for you.",
      yearsLabel: isHe ? "שנות כתיבה" : "years of writing",
      certPending: isHe ? "" : "",
    },
    whyUs: {
      eyebrow: isHe ? "מה מייחד את ספרי התורה" : "What sets these Sifrei Torah apart",
      h2: isHe
        ? "הייחודיות של ספרי התורה שלי"
        : "What makes my Sifrei Torah distinct",
      lead: isHe
        ? "מומחה בכתיבת ספרי תורה בכל הגדלים, מקטנים ועד גדולים: 42 ס״מ (שורה 7 מ״מ), 50 ס״מ (שורה 8.5 מ״מ) ו־56 ס״מ (שורה 10 מ״מ)."
        : "Expert in writing Sifrei Torah in every size, small to large: 42 cm (7 mm line), 50 cm (8.5 mm line) and 56 cm (10 mm line).",
      themLabel: isHe ? "מה חשוב לבדוק" : "What to check",
      usLabel: isHe ? "בספרי התורה שלי" : "In my Sifrei Torah",
      rows: isHe
        ? [
            { them: "מועד המסירה", us: "הס״ת מוכן בזמן שנקבע, וללא עיכובים" },
            { them: "חומרי הגלם", us: "מהקלף ועד הדיו, מהסוג המהודר ביותר, עם תעודת כשרות" },
            { them: "הסופר", us: "בעל ניסיון רב, עם המלצות רבות מפי רבנים רבים" },
            { them: "הכתב", us: "כתיבה יפה, ייחודית ומדויקת" },
          ]
        : [
            { them: "Delivery date", us: "Ready on the agreed date, without delays" },
            { them: "Raw materials", us: "From klaf to ink, the most mehudar kind, with a kashrut certificate" },
            { them: "The sofer", us: "Long experience, with many recommendations from many rabbis" },
            { them: "The script", us: "Beautiful, distinctive and precise writing" },
          ],
      proof: isHe
        ? "✓ עשרות המלצות חמות מלקוחות מרוצים"
        : "✓ Dozens of warm recommendations from satisfied clients",
      cta: isHe ? "התקשרו עכשיו" : "Call now",
      ctaSecondary: isHe ? "השאירו פרטים" : "Leave your details",
    },
    statement: isHe
      ? `סופר הסת״ם המומחה ${SITE.contactName} מזמין אתכם לזכות במצוות ספר תורה, כשר וייחודי, למהדרין מן המהדרין.`
      : `Expert sofer stam ${SITE.contactNameEn} invites you to merit the mitzvah of a Sefer Torah, kosher and distinctive, mehudar of the mehudar.`,
    quote: isHe
      ? "אני דואג שספרי התורה שלי יהיו ברמה הגבוהה, האיכותית והמהודרת ביותר, על פי כל הדעות."
      : "I make sure my Sifrei Torah are of the highest, finest and most mehudar standard, according to all opinions.",
    craft: {
      h2: isHe ? "מן השיחה עד הסת״ם ביד" : "From the call to stam in hand",
      lead: isHe
        ? "ארבעה שלבים, כפי שהם נעשים בסדנה."
        : "Four stages, as they are done in the atelier.",
      cta: isHe ? "השאירו פרטים" : "Leave your details",
      steps: isHe
        ? [
            { n: "01", title: "שיחת ייעוץ", body: "מבהירים יחד מה נדרש: תפילין, מזוזות, מגילה, ספר תורה או פיטום הקטורת." },
            { n: "02", title: "כתיבה על הקלף", body: "כתיבת יד בדיו על קלף, לא הדפסה. הסופר שדיברתם איתו הוא שכותב." },
            { n: "03", title: "הגהה ובדיקות", body: "הגהה בידי סופר ומגיה מוסמך, ופירוט על ההידור לפני שיוצא אליכם." },
            { n: "04", title: "פגישה באלעד", body: "סוגרים פנים אל פנים בסדנה, וממשיכים משם." },
          ]
        : [
            { n: "01", title: "Consult call", body: "Together we clarify what is needed: tefillin, mezuzot, megillah, Sefer Torah or Pitum HaKetoret." },
            { n: "02", title: "Writing on the klaf", body: "Handwriting in ink on parchment, never print. The sofer you spoke with is the one who writes." },
            { n: "03", title: "Proofing and checks", body: "Proofing by a certified sofer and magiah, with hidur explained before it leaves to you." },
            { n: "04", title: "Meeting in Elad", body: "We close face to face at the atelier, and continue from there." },
          ],
    },
    services: {
      h2: isHe ? "מה נכתב ומסופק אצלנו" : "What is written and supplied here",
      lead: isHe
        ? "בחרו תחום אחד: תפילין, מזוזות, מגילות, ספרי תורה, פיטום או שיחת ייעוץ. הבחירה נשמרת לטופס ולואטסאפ."
        : "Choose one area: tefillin, mezuzot, megillot, Sifrei Torah, Pitum or a consult call. Your choice carries to the form and WhatsApp.",
      selected: isHe ? "נבחר" : "Selected",
      hint: isHe
        ? "נשמר לטופס ולואטסאפ. אפשר לשנות לפני השליחה."
        : "Saved for the form and WhatsApp. You may change it before sending.",
    },
    testimonials: {
      h2: isHe
        ? "עשרות לקוחות מספרים"
        : "Dozens of clients tell their story",
      moreTitle: isHe ? "עוד המלצות" : "More recommendations",
      prev: isHe ? "הקודם" : "Previous",
      next: isHe ? "הבא" : "Next",
      swipeHint: isHe ? "החליקו לעוד המלצות" : "Swipe for more recommendations",
    },
    faq: {
      h2: isHe ? "שאלות לפני שבוחרים סת״ם" : "Questions before choosing stam",
      sidePhotoCaption: isHe ? "כתיבת יד על קלף" : "Handwriting on parchment",
      sideTrustTitle: isHe ? "לפני השיחה" : "Before the call",
      sideTrust: isHe
        ? [
            "תפילין · מזוזות · מגילות · ספרי תורה · פיטום",
            `כתיבת ${SITE.contactName} · משמרת סת״ם ויד רפאל`,
            "שיחת ייעוץ, ואז פגישה באלעד אם מתאים",
          ]
        : [
            "Tefillin · mezuzot · megillot · Sifrei Torah · Pitum",
            `Written by ${SITE.contactNameEn} · Mishmeret Stam & Yad Rafael`,
            "Consult call, then a meeting in Elad if it fits",
          ],
      sideNextTitle: isHe ? "רוצים מענה מהיר?" : "Prefer a quick reply?",
      sideNextLead: isHe
        ? "כתבו בוואטסאפ או השאירו פרטים, ונחזור לתיאום שיחה."
        : "Write on WhatsApp or leave details, and we will return to schedule a call.",
      sideCtaForm: isHe ? "להשארת פרטים" : "Leave details",
      sideCtaWa: isHe ? "וואטסאפ" : "WhatsApp",
      sideMetaHours: isHe ? SITE.hoursHe : SITE.hoursEn,
      sideMetaPlace: isHe ? "אלעד · בתיאום" : "Elad · by appointment",
      items: isHe
        ? [
            {
              q: "מה אפשר להזמין אצלכם?",
              a: "תפילין, מזוזות, מגילות, ספרי תורה ופיטום הקטורת. בשיחה מבהירים מה מתאים, ואם נדרש, נפגשים באלעד.",
            },
            {
              q: "מי כותב את הסת״ם?",
              a: `${SITE.contactName}, סופר סת״ם עם ${SITE.yearsExperience} שנות כתיבה, מוסמך משמרת סת״ם ומכון יד רפאל, ומכשיר סופרים. בשיחה תשמעו בדיוק מה נכתב ומה נבדק.`,
            },
            {
              q: "באילו גדלים נכתבים ספרי התורה?",
              a: "בכל הגדלים, מקטנים ועד גדולים: 42 ס״מ (שורה 7 מ״מ), 50 ס״מ (שורה 8.5 מ״מ) ו־56 ס״מ (שורה 10 מ״מ).",
            },
            {
              q: "אתם כותבים גם ספר תורה תימני?",
              a: "כן. זכיתי לביקור בביתו של הרב הגאון הרב עזריה בסיס זצוק״ל, שהדריך אותי אישית איזה נוסח ראוי לכתיבת ספר תורה תימני לפי כל הדעות, שיתאים גם לשיטת הרא״ש והרמב״ם. ב״ה יש לי ניסיון גדול בכל הנוסחים, כולל שינויי האותיות הלפופות ושאר האותיות לפי מסורת יהדות תימן.",
            },
            {
              q: "למה אין מחירים באתר?",
              a: "זו עסקה לפי הידור וצורך. קודם מבינים בשיחת ייעוץ מה מתאים, אחר כך נפגשים באלעד וסוגרים שם, בלי לחץ אונליין.",
            },
            {
              q: "איך מתקדמים בפועל?",
              a: "משאירים פרטים או כותבים בוואטסאפ, עוברים לשיחת ייעוץ, ואם מתאים קובעים פגישה בסדנה באלעד.",
            },
            {
              q: "יש משלוחים?",
              a: "כן, בתיאום, במיוחד לפיטום הקטורת ולפריטים שסוכמו בשיחה.",
            },
            {
              q: "מתי אפשר להגיע?",
              a: `בתיאום מראש, בין ${SITE.hoursHe.replace(" בתיאום מראש", "")}. ${SITE.addressHe}.`,
            },
          ]
        : [
            {
              q: "What may be ordered?",
              a: "Tefillin, mezuzot, megillot, Sifrei Torah and Pitum HaKetoret. On the call we clarify what fits, and if needed we meet in Elad.",
            },
            {
              q: "Who writes the stam?",
              a: `${SITE.contactNameEn}, a sofer with ${SITE.yearsExperience} years of writing, certified by Mishmeret Stam and Yad Rafael, who also trains sofrim. On the call you will hear exactly what is written and what is checked.`,
            },
            {
              q: "Which sizes are Sifrei Torah written in?",
              a: "Every size, small to large: 42 cm (7 mm line), 50 cm (8.5 mm line) and 56 cm (10 mm line).",
            },
            {
              q: "Do you write Yemenite Sifrei Torah?",
              a: "Yes. I merited a visit to the home of HaRav HaGaon Rabbi Azariah Basis zt\"l, who personally guided me on the proper nusach for a Yemenite Sefer Torah according to all opinions, matching the Rosh and the Rambam. Thank G-d I have wide experience in every nusach, including the lefufot letters and others per Yemenite tradition.",
            },
            {
              q: "Why are there no prices on the site?",
              a: "This is an order by hidur and need. First we clarify on a consult call what fits, then we meet in Elad and close there, without online pressure.",
            },
            {
              q: "How does the process work?",
              a: "Leave details or write on WhatsApp, hold a consult call, and if it fits we schedule a meeting at the atelier in Elad.",
            },
            {
              q: "Is delivery available?",
              a: "Yes, by arrangement, especially Pitum HaKetoret and items agreed on the call.",
            },
            {
              q: "When may I visit?",
              a: `By appointment, ${SITE.hoursEn}. ${SITE.addressEn}.`,
            },
          ],
    },
    form: {
      h2: isHe ? "השאירו פרטים ונחזור אליכם בהקדם" : "Leave your details and we will get back to you soon",
      lead: isHe
        ? "השאירו שם וטלפון. נחזור לתיאום שיחה על תפילין, מזוזות, מגילה, ספר תורה או פיטום, ואם מתאים גם לפגישה באלעד."
        : "Leave your name and phone. We will return to schedule a call about tefillin, mezuzot, megillah, Sefer Torah or Pitum, and a meeting in Elad if it fits.",
      name: isHe ? "שם מלא" : "Full name",
      phone: isHe ? "טלפון נייד" : "Mobile phone",
      email: isHe ? "אימייל (אופציונלי)" : "Email (optional)",
      errorEmail: isHe ? "בדקו את כתובת המייל." : "Check the email address.",
      interest: isHe ? "במה להתמקד? (אופציונלי)" : "Focus area (optional)",
      submit: isHe ? "חזור אליי" : "Call me back",
      submitting: isHe ? "שולחים…" : "Sending…",
      successTitle: isHe ? "מצוין! קיבלתי את הפרטים." : "Excellent! I have your details.",
      success: isHe
        ? "אצור קשר בהקדם ואתן מענה מקצועי לכל שאלה."
        : "I will be in touch soon with a professional answer to every question.",
      successSteps: isHe
        ? [
            "שיחת ייעוץ קצרה",
            "אם מתאים, קובעים פגישה בסדנה באלעד",
            "הפרטים נסגרים בפגישה מול הסופר",
          ]
        : [
            "A short consult call",
            "If it fits, we schedule a meeting at the atelier in Elad",
            "Details are finalized in the meeting with the sofer",
          ],
      successCall: isHe ? "התקשרו עכשיו" : "Call now",
      successWa: isHe ? "וואטסאפ עכשיו" : "WhatsApp now",
      successHome: isHe ? "חזרה לדף הבית" : "Back to home",
      errorPhone: isHe
        ? "בדקו את מספר הנייד (10 ספרות, מתחיל ב־05)."
        : "Check the mobile number (Israeli format).",
      errorGeneric: isHe
        ? "לא הצלחנו לשלוח. נסו שוב או כתבו בוואטסאפ."
        : "Couldn’t send. Try again or message on WhatsApp.",
      errorBot: isHe
        ? "אימות האבטחה נכשל. רעננו את העמוד ונסו שוב."
        : "Security check failed. Refresh and try again.",
      errorOrigin: isHe
        ? "שגיאת אבטחת מקור. רעננו את העמוד (Ctrl+Shift+R) ונסו שוב."
        : "Origin security error. Hard-refresh and try again.",
      errorTurnstile: isHe
        ? "סמנו את וי של Cloudflare מעל הכפתור, ואז שלחו."
        : "Check the Cloudflare box above the button, then send.",
      errorTurnstileConfig: isHe
        ? "תקלת אימות זמנית. רעננו את העמוד ונסו שוב."
        : "Temporary verification issue. Refresh the page and try again.",
      errorRate: isHe
        ? "נשלחו יותר מדי פניות. נסו שוב בעוד כמה דקות."
        : "Too many requests. Try again in a few minutes.",
      privacy: isHe
        ? "השליחה מהווה הסכמה ליצירת קשר חוזר לתיאום שיחת ייעוץ (טלפון / וואטסאפ), לפי"
        : "Submitting means you agree we may contact you to schedule a consultation (phone / WhatsApp), per our",
      privacyLink: isHe ? "מדיניות הפרטיות" : "Privacy Policy",
      privacyMarketing: isHe
        ? "לא נשלח דיוור פרסומי המוני בלי הסכמה נפרדת."
        : "We will not send bulk marketing without separate consent.",
      maps: isHe ? "פתיחה בגוגל מפות" : "Open in Google Maps",
      turnstileMissing: isHe
        ? "טופס פעיל במצב פיתוח ללא Turnstile"
        : "Form running in dev without Turnstile",
    },
    sticky: {
      cta: isHe ? "תיאום שיחה" : "Book a call",
      call: isHe ? "התקשרו" : "Call",
      wa: isHe ? "וואטסאפ" : "WhatsApp",
    },
    portfolio: {
      h2: isHe ? "מן הסדנה, בכתיבת הסופר" : "From the atelier, written by the sofer",
      lead: isHe
        ? "תפילין, מזוזות, מגילות וספרי תורה בכתיבת יד על קלף, כפי שיוצאים מתחת יד הסופר."
        : "Tefillin, mezuzot, megillot and Sifrei Torah handwritten on klaf, as they leave the sofer’s hand.",
      items: isHe
        ? [
            { title: "תפילין", blurb: "פרשיות בכתיבת יד, רש״י או ר״ת, ההידור נקבע בשיחה" },
            { title: "מזוזות", blurb: "קלף שנכתב ונבדק, לבית, למשרד ולשמחות" },
            { title: "מגילות", blurb: "מגילת אסתר בכתיבת יד על קלף" },
            { title: "ספר תורה ספרדי", blurb: "בתיק כסף, לקהילה ולמשפחה, בתיאום" },
          ]
        : [
            { title: "Tefillin", blurb: "Handwritten parashiyot, Rashi or R\"T, hidur set on the call" },
            { title: "Mezuzot", blurb: "Klaf written and checked, for home, office, and celebrations" },
            { title: "Megillot", blurb: "Megillat Esther handwritten on parchment" },
            { title: "Sephardic Sefer Torah", blurb: "In a silver tik, for community and family, by arrangement" },
          ],
    },
    navPages: {
      home: isHe ? "ראשי" : "Home",
      about: isHe ? "אודות" : "About",
      services: isHe ? "שירותים" : "Services",
      portfolio: isHe ? "תיק עבודות" : "Portfolio",
      recommendations: isHe ? "המלצות" : "Recommendations",
      faq: isHe ? "שאלות" : "FAQ",
      contact: isHe ? "צור קשר" : "Contact",
    },
    waPrefillGeneral: isHe
      ? "שלום הרב יגאל, פניתי דרך אתר מכון מקור חכמה ואשמח לשיחת ייעוץ על סת״ם."
      : "Hello Rabbi Yigal, I reached you through the Makor Chochma site and would appreciate a consult call about stam.",
    footer: {
      miniH2: isHe ? "צרו קשר" : "Contact us",
      miniLead: isHe
        ? "בואו לבקר בסדנה באלעד, בתיאום מראש, או התקשרו ונתאם שיחת ייעוץ."
        : "Come visit the atelier in Elad by appointment, or call and we will schedule a consultation.",
      miniCtaCall: isHe ? "התקשרו עכשיו" : "Call now",
      miniCtaConsult: isHe ? "השאירו פרטים" : "Leave your details",
      navTitle: isHe ? "ניווט" : "Navigate",
      contactTitle: isHe ? "יצירת קשר" : "Contact",
      legalTitle: isHe ? "מידע משפטי" : "Legal",
      offlineDeal: isHe
        ? "ההזמנה נסגרת בשיחה ובפגישה מול הסופר, לא דרך האתר."
        : "The order is finalized on the call and in the meeting with the sofer, not through the site.",
      accessibility: isHe ? "נגישות" : "Accessibility",
      privacy: isHe ? "פרטיות" : "Privacy",
      terms: isHe ? "תנאי שימוש" : "Terms of use",
      shipping: isHe ? "משלוחים" : "Shipping",
      returns: isHe ? "החזרות" : "Returns",
      maps: isHe ? "פתיחה במפות" : "Open in Maps",
      rights: isHe
        ? `© 2026 ${SITE.brand}`
        : `© 2026 ${SITE.brandEn}`,
    },
    a11y: {
      title: isHe ? "הצהרת נגישות" : "Accessibility statement",
      body: isHe
        ? [
            `${SITE.brand} פועל ליישום הנגישות בהתאם לתקן ישראלי ת״י 5568 ברמת AA ככל הניתן באתר זה.`,
            `אחראי נגישות: ${SITE.contactName}. ליצירת קשר בנושא נגישות: ${SITE.phoneDisplay} או ${SITE.email}.`,
            "אם נתקלתם בבעיית נגישות, כתבו או התקשרו ונטפל בהקדם.",
            "האתר תומך בניווט מקלדת, מבנה כותרות, ניגודיות גבוהה יחסית, וכיבוד העדפת הפחתת תנועה בדפדפן.",
          ]
        : [
            `${SITE.brandEn} aims to meet Israeli Standard SI 5568 (WCAG-aligned) Level AA where reasonably possible.`,
            `Accessibility contact: ${SITE.contactNameEn}, ${SITE.phoneDisplay} or ${SITE.email}.`,
            "If you find an accessibility barrier, please contact us and we will address it promptly.",
            "The site supports keyboard navigation, heading structure, strong contrast, and prefers-reduced-motion.",
          ],
    },
    privacy: {
      title: isHe ? "מדיניות הפרטיות" : "Privacy Policy",
      body: isHe
        ? [
            "אנחנו אוספים שם מלא, מספר טלפון ובחירת תחום עניין כששולחים את טופס יצירת הקשר, כדי לחזור אליכם לתיאום שיחת ייעוץ ופגישה (טלפון / וואטסאפ).",
            `המידע נשלח אל ${SITE.email} ונשמר אצל מפעיל האתר לטיפול בפניות. הוא לא נמכר לצדדים שלישיים.`,
            "לא נשלח דיוור פרסומי המוני על בסיס הטופס בלי הסכמה נפרדת ומפורשת.",
            "שירותי תשתית (אירוח, שליחת מייל ואנטי־בוט) עשויים לעבד נתונים טכניים לפי מדיניות הספק.",
            "כלי אנליטיקס (GA4 / Clarity) נטענים רק אחרי שתאשרו מדידה בבאנר ההסכמה. אפשר לסרב.",
            `למחיקת פרטים או לשאלות: ${SITE.email} או ${SITE.phoneDisplay}.`,
            "האתר מיועד ליצירת קשר בלבד. אין רכישה דרכו.",
          ]
        : [
            "We collect your full name, phone number, and interest topic when you submit the contact form, so we can call you back for a consultation and meeting (phone / WhatsApp).",
            `Data is emailed to ${SITE.email} and retained by the site operator to handle inquiries. It is not sold to third parties.`,
            "We will not send bulk marketing from this form without separate, explicit consent.",
            "Infrastructure providers (hosting, email, bot protection) may process technical data under their policies.",
            "Analytics (GA4 / Clarity) load only after you accept measurement in the consent banner. You may decline.",
            `To request deletion or ask questions: ${SITE.email} or ${SITE.phoneDisplay}.`,
            "This site is for contact only. There is no purchase through it.",
          ],
    },

    terms: {
      title: isHe ? "תנאי שימוש" : "Terms of use",
      body: isHe
        ? [
            `האתר של ${SITE.brand} מיועד למידע וליצירת קשר, לתיאום שיחת ייעוץ ופגישה עם ${SITE.contactName}.`,
            "האתר מיועד למידע וליצירת קשר בלבד. הזמנה נסגרת בשיחה ובפגישה פנים אל פנים באלעד.",
            "תמונות המסומנות «הדמיה» הן להמחשה בלבד, ואינן מציגות מוצר ספציפי שנמסר ללקוח.",
            `השימוש באתר כפוף לדין הישראלי. לשאלות: ${SITE.phoneDisplay} או ${SITE.email}.`,
          ]
        : [
            `The ${SITE.brandEn} site is for information and contacting us to schedule a consultation and meeting with ${SITE.contactNameEn}.`,
            "This site is for information and contact only. Orders are finalized on a call and in an in-person meeting in Elad.",
            "Images labeled as illustrative are for atmosphere only and do not depict a specific delivered item.",
            `Use of this site is governed by Israeli law. Contact: ${SITE.phoneDisplay} or ${SITE.email}.`,
          ],
    },

    shipping: {
      title: isHe ? "מדיניות המשלוחים" : "Shipping policy",
      body: isHe
        ? [
            "אין רכישה או תשלום דרך האתר. אם נדרש משלוח, הוא נקבע רק אחרי שיחת ייעוץ וסגירת פרטים מול הסופר.",
            "אפשרויות נפוצות: איסוף עצמי באלעד (רח׳ רבי יוסי בן קיסמא 43, קומת חניה) או שליחות בתיאום מראש לפי אזור וסוג הפריט (תפילין, מזוזות, מגילה, ספר תורה, פיטום הקטורת).",
            "זמני אספקה ומחיר משלוח אינם מוצגים באתר. הם חלק מההצעה בשיחה, לפי הידור, זמינות וכמות.",
            `לתיאום: ${SITE.phoneDisplay} או ${SITE.email}.`,
          ]
        : [
            "There is no purchase or payment on this site. If delivery is needed, it is arranged only after a consultation call and agreement with the sofer.",
            "Common options: pickup in Elad (43 Rabbi Yossi Ben Kisma St., parking floor) or arranged courier by region and item type (tefillin, mezuzot, megillah, Sefer Torah, Pitum HaKetoret).",
            "Delivery times and shipping fees are not listed online. They are part of the call offer, based on hidur, availability, and quantity.",
            `To arrange: ${SITE.phoneDisplay} or ${SITE.email}.`,
          ],
    },

    returns: {
      title: isHe ? "מדיניות ההחזרות" : "Returns policy",
      body: isHe
        ? [
            "האתר אינו חנות מקוונת, ואין ביטול עסקה דרך האתר. העסקה נסגרת בשיחה ובפגישה פנים אל פנים.",
            "פריטי סת״ם (קלף, תפילין, מזוזות, מגילות ועוד) הם מוצרים אישיים או דתיים. תנאי ביטול, החלפה או תיקון נקבעים מול הסופר לפי מה שסוכם בהזמנה ולפי הדין החל בישראל.",
            "אם התגלתה תקלה בכתיבה או בהתאמה למה שסוכם, פנו אלינו מיד לטיפול ולתיקון.",
            `יצירת קשר: ${SITE.contactName} · ${SITE.phoneDisplay} · ${SITE.email}.`,
          ]
        : [
            "This site is not an online store, and cancellations are not processed through the website. Deals are closed on a call and in an in-person meeting.",
            "Stam items (klaf, tefillin, mezuzot, megillot, etc.) are personal or religious goods. Cancel, exchange, or repair terms are set with the sofer as agreed in the order and under applicable Israeli law.",
            "If a writing or fit issue appears versus what was agreed, contact us promptly for repair or resolution.",
            `Contact: ${SITE.contactNameEn} · ${SITE.phoneDisplay} · ${SITE.email}.`,
          ],
    },
  };
}

export type Copy = ReturnType<typeof getCopy>;
