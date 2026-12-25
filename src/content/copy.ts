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
      h1Line2: isHe ? "ע״י סופר ירא שמים" : "by a G-d-fearing sofer",
      h1YearsSuffix: isHe ? "" : "",
      h2: isHe
        ? `ס״ת ספרדים & תימנים · ${SITE.yearsExperience} שנות ניסיון ועשיה מבורכת`
        : `Sephardic & Yemenite Sifrei Torah · ${SITE.yearsExperience} years of blessed work`,
      ctaPrimary: isHe ? "לתיאום שיחה" : "Schedule a call",
      ctaCall: isHe ? "התקשרו עכשיו" : "Call now",
      ctaSecondary: isHe
        ? "וואטסאפ להרב יגאל"
        : "WhatsApp Rabbi Yigal",
      valueLine: isHe
        ? "קלף ודיו מהסוג המהודר ביותר, עם תעודת כשרות"
        : "Klaf and ink of the most mehudar kind, with a kashrut certificate",
      simulation: isHe ? "צילום להמחשה" : "Illustrative photo",
    },
    trust: isHe
      ? `ספרי תורה · תפילין · מזוזות · מגילות · פיטום הקטורת · משמרת סת״ם · יד רפאל · ${SITE.yearsExperience} שנה`
      : `Sifrei Torah · tefillin · mezuzot · megillot · Pitum HaKetoret · Mishmeret Stam · Yad Rafael · ${SITE.yearsExperience} years`,
    about: {
      h2: isHe ? "שמי יגאל עמרני" : "My name is Yigal Amarani",
      body: isHe
        ? `בעלים של מכון הסת״ם מקור חכמה, אברך כולל בשעות הלילה ועוסק בתחום הסת״ם במשך היום. ב״ה כבר ${SITE.yearsExperience} שנים של עשיה מבורכת. בנוסף, הריני בעל תעודה של סופר ממכון משמרת סת״ם בראשות הרב קליין בבני ברק, וכן תעודה של סופר ומגיה מוסמך ממכון יד רפאל של הרב מועלם.`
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
        ? "מומחה בכתיבת ספרי תורה בכל הגדלים, מקטנים ועד גדולים: ממידה 36 ס״מ עד 60 ס״מ."
        : "Expert in writing Sifrei Torah in every size, small to large: from 36 cm to 60 cm.",
      themLabel: isHe ? "מה חשוב לבדוק" : "What to check",
      usLabel: isHe ? "בספרי התורה שלי" : "In my Sifrei Torah",
      rows: isHe
        ? [
            { them: "הסופר", us: "סופר ירא שמים בתכלית, מקפיד בטבילה כל יום, בעל ניסיון רב" },
            { them: "הכתב", us: "כתיבה יפה, ייחודית ומדויקת" },
            { them: "חומרי הגלם", us: "מהקלף ועד הדיו, מהסוג המהודר ביותר, עם תעודת כשרות" },
            { them: "מועד המסירה", us: "הס״ת מוכן בזמן שנקבע, וללא עיכובים" },
          ]
        : [
            { them: "The sofer", us: "A truly G-d-fearing sofer, immersing in the mikveh every day, with long experience" },
            { them: "The script", us: "Beautiful, distinctive and precise writing" },
            { them: "Raw materials", us: "From klaf to ink, the most mehudar kind, with a kashrut certificate" },
            { them: "Delivery date", us: "Ready on the agreed date, without delays" },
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
        ? "ארבעה שלבים, כפי שהם נעשים אצלנו."
        : "Four stages, as they are done here.",
      cta: isHe ? "השאירו פרטים" : "Leave your details",
      steps: isHe
        ? [
            { n: "01", title: "שיחת ייעוץ", body: "מבהירים יחד מה נדרש: ספר תורה, תפילין, מזוזות, מגילה או פיטום הקטורת." },
            { n: "02", title: "כתיבה ייחודית", body: "כתיבה מהודרת בדיו על הקלף." },
            { n: "03", title: "הגהה ידנית", body: "הגהה מדוקדקת על ידי מגיה מוסמך." },
            { n: "04", title: "הגהת מחשב", body: "הגהת מחשב בדיוק מרבי, עד קוצו של יו״ד." },
          ]
        : [
            { n: "01", title: "Consult call", body: "Together we clarify what is needed: Sefer Torah, tefillin, mezuzot, megillah or Pitum HaKetoret." },
            { n: "02", title: "Distinctive writing", body: "Mehudar writing in ink on the klaf." },
            { n: "03", title: "Manual proofing", body: "Meticulous proofing by a certified magiah." },
            { n: "04", title: "Computer proofing", body: "Computer proofing with utmost precision, down to the tip of a yud." },
          ],
    },
    services: {
      h2: isHe ? "מה נכתב ומסופק אצלנו" : "What is written and supplied here",
      lead: isHe
        ? "בחרו תחום אחד: ספרי תורה, תפילין, מזוזות, מגילות, פיטום הקטורת או שיחת ייעוץ. הבחירה נשמרת לטופס ולואטסאפ."
        : "Choose one area: Sifrei Torah, tefillin, mezuzot, megillot, Pitum HaKetoret or a consult call. Your choice carries to the form and WhatsApp.",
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
      sidePhotoCaption: isHe ? "כתיבה ייחודית" : "Distinctive writing",
      sideTrustTitle: isHe ? "לפני השיחה" : "Before the call",
      sideTrust: isHe
        ? ["ספרי תורה · תפילין · מזוזות · מגילות · פיטום הקטורת"]
        : ["Sifrei Torah · tefillin · mezuzot · megillot · Pitum HaKetoret"],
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
              a: "ספרי תורה, תפילין, מזוזות, מגילות ופיטום הקטורת. בשיחה מבהירים מה מתאים, ואם נדרש, נפגשים באלעד.",
            },
            {
              q: "מי כותב את הסת״ם?",
              a: `${SITE.contactName}, סופר סת״ם עם ${SITE.yearsExperience} שנות כתיבה, מוסמך משמרת סת״ם ומכון יד רפאל, ומכשיר סופרים. בשיחה תשמעו למה חובה לשים לב כאשר קונים ספר תורה ואיזה דגשים לקחת בחשבון.`,
            },
            {
              q: "באילו גדלים נכתבים ספרי התורה?",
              a: "בכל הגדלים, מ־36 ס״מ עד 60 ס״מ, לפי בקשת הלקוח.",
            },
            {
              q: "אתם כותבים גם ספר תורה תימני?",
              a: "כן. זכיתי לביקור בביתו של הרב הגאון הרב עזריה בסיס זצוק״ל, שהדריך אותי אישית איזה נוסח ראוי לכתיבת ספר תורה תימני לפי כל הדעות, שיתאים גם לשיטת הרא״ש והרמב״ם. ב״ה יש לי ניסיון גדול בכל הנוסחים, כולל שינויי האותיות הלפופות ושאר האותיות לפי מסורת יהדות תימן המעטירה.",
            },
            {
              q: "למה אין מחירים באתר?",
              a: "זו עסקה לפי הידור וצורך. קודם מבינים בשיחת ייעוץ מה מתאים, אחר כך נפגשים באלעד וסוגרים שם, בלי לחץ אונליין.",
            },
            {
              q: "איך מתקדמים בפועל?",
              a: "משאירים פרטים או כותבים בוואטסאפ, עוברים לשיחת ייעוץ, ואם מתאים קובעים פגישה באלעד.",
            },
            {
              q: "יש משלוחים?",
              a: "כן, בתיאום, בתוספת תשלום.",
            },
            {
              q: "מתי אפשר להגיע?",
              a: `בימים א׳–ה׳, ${SITE.hoursHe.replace(" בתיאום מראש", "")}, בתיאום מראש. ${SITE.addressHe}.`,
            },
          ]
        : [
            {
              q: "What may be ordered?",
              a: "Sifrei Torah, tefillin, mezuzot, megillot and Pitum HaKetoret. On the call we clarify what fits, and if needed we meet in Elad.",
            },
            {
              q: "Who writes the stam?",
              a: `${SITE.contactNameEn}, a sofer with ${SITE.yearsExperience} years of writing, certified by Mishmeret Stam and Yad Rafael, who also trains sofrim. On the call you will hear what to watch for when buying a Sefer Torah and which points to take into account.`,
            },
            {
              q: "Which sizes are Sifrei Torah written in?",
              a: "Every size, from 36 cm to 60 cm, per the client’s request.",
            },
            {
              q: "Do you write Yemenite Sifrei Torah?",
              a: "Yes. I merited a visit to the home of HaRav HaGaon Rabbi Azariah Basis zt\"l, who personally guided me on the proper nusach for a Yemenite Sefer Torah according to all opinions, matching the Rosh and the Rambam. Thank G-d I have wide experience in every nusach, including the lefufot letters and others per the tradition of glorious Yemenite Jewry.",
            },
            {
              q: "Why are there no prices on the site?",
              a: "This is an order by hidur and need. First we clarify on a consult call what fits, then we meet in Elad and close there, without online pressure.",
            },
            {
              q: "How does the process work?",
              a: "Leave details or write on WhatsApp, hold a consult call, and if it fits we schedule a meeting in Elad.",
            },
            {
              q: "Is delivery available?",
              a: "Yes, by arrangement, for an additional fee.",
            },
            {
              q: "When may I visit?",
              a: `Sunday to Thursday, ${SITE.hoursEn.replace(" by appointment", "")}, by appointment. ${SITE.addressEn}.`,
            },
          ],
    },
    form: {
      h2: isHe ? "השאירו פרטים ונחזור אליכם בהקדם" : "Leave your details and we will get back to you soon",
      lead: isHe
        ? "השאירו שם וטלפון ונחזור אליכם בהקדם"
        : "Leave your name and phone and we will get back to you soon",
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
            "המשך פגישה והתרשמות באלעד",
            "הפרטים נסגרים בפגישה מול הסופר",
          ]
        : [
            "A short consult call",
            "A follow-up meeting in Elad to see the work",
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
    },
    sticky: {
      cta: isHe ? "תיאום שיחה" : "Book a call",
      call: isHe ? "התקשרו" : "Call",
      wa: isHe ? "וואטסאפ" : "WhatsApp",
    },
    portfolio: {
      h2: isHe ? "מעבודת הסופר" : "From the sofer’s work",
      lead: isHe
        ? "ספרי תורה, תפילין, מזוזות, מגילות ופיטום הקטורת, כפי שיוצאים מתחת יד הסופר."
        : "Sifrei Torah, tefillin, mezuzot, megillot and Pitum HaKetoret, as they leave the sofer’s hand.",
      items: isHe
        ? [
            { id: "sifrei-torah", title: "ספרי תורה", blurb: "ספרדים ותימנים, מגודל 36 ס״מ עד 60 ס״מ" },
            { id: "tefillin", title: "תפילין", blurb: "מבחר פרשיות, בתי תפילין ורצועות, ברמות שונות. רמת ההידור נקבעת בשיחה עם הסופר, לפי בקשת הלקוח" },
            { id: "mezuzot", title: "מזוזות", blurb: "מבחר מזוזות, מגודל 12 ומעלה, במבחר הידורים שונים" },
            { id: "megillot", title: "מגילות", blurb: "מבחר מגילות: 11, 21 ו־28 שורות, ומגילת ״המלך״" },
            { id: "pitum", title: "פיטום הקטורת", blurb: "פיטום הקטורת בתיאום על פי בקשת הלקוח" },
          ]
        : [
            { id: "sifrei-torah", title: "Sifrei Torah", blurb: "Sephardic and Yemenite, from 36 cm to 60 cm" },
            { id: "tefillin", title: "Tefillin", blurb: "A range of parashiyot, batim and straps at different levels. The hidur level is set in conversation with the sofer, per the client’s request" },
            { id: "mezuzot", title: "Mezuzot", blurb: "A range of mezuzot, from size 12 and up, in a variety of hidurim" },
            { id: "megillot", title: "Megillot", blurb: "A range of megillot: 11, 21 and 28 lines, and the “HaMelech” megillah" },
            { id: "pitum", title: "Pitum HaKetoret", blurb: "Pitum HaKetoret by arrangement, per the client’s request" },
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
        ? "קבעו פגישה באלעד, בתיאום מראש, או התקשרו ונתאם שיחת ייעוץ."
        : "Book a meeting in Elad by appointment, or call and we will schedule a consultation.",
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
            "אפשרויות נפוצות: איסוף עצמי באלעד (רח׳ רבי יוסי בן קיסמא 43, קומת חניה) או שליחות בתיאום מראש לפי אזור וסוג הפריט (ספר תורה, תפילין, מזוזות, מגילה, פיטום הקטורת).",
            "זמני אספקה ומחיר משלוח אינם מוצגים באתר. הם חלק מההצעה בשיחה, לפי הידור, זמינות וכמות.",
            `לתיאום: ${SITE.phoneDisplay} או ${SITE.email}.`,
          ]
        : [
            "There is no purchase or payment on this site. If delivery is needed, it is arranged only after a consultation call and agreement with the sofer.",
            "Common options: pickup in Elad (43 Rabbi Yossi Ben Kisma St., parking floor) or arranged courier by region and item type (Sefer Torah, tefillin, mezuzot, megillah, Pitum HaKetoret).",
            "Delivery times and shipping fees are not listed online. They are part of the call offer, based on hidur, availability, and quantity.",
            `To arrange: ${SITE.phoneDisplay} or ${SITE.email}.`,
          ],
    },

    returns: {
      title: isHe ? "מדיניות ההחזרות וביטול עסקה" : "Returns and cancellation policy",
      body: isHe
        ? [
            "האתר הינו אתר תדמית ואינו חנות מקוונת, ולכן אין אפשרות לרכישה או לביטול עסקה דרך האתר. כל הזמנה מתואמת ונסגרת אישית בשיחה מראש מול המכון והרב יגאל עמרני (ובמידת הצורך בפגישה באלעד).",
            "פריטי סת״ם — ספרי תורה, תפילין, מזוזות, מגילות ופיטום הקטורת — הינם תשמישי קדושה הנכתבים ומותאמים אישית לפי הזמנת הלקוח ורמת ההידור שסוכמה. תנאי ביטול, החלפה או תיקון נקבעים מראש בהזמנה בהתאם למה שסוכם ובהתאם לדין החל בישראל.",
            "בכל מקרה של אי-התאמה למה שסוכם או צורך בבדיקה, תיקון או מענה — פנו אלינו מיד ונטפל בכך במלוא האחריות והמסירות.",
            `יצירת קשר: ${SITE.contactName} · ${SITE.phoneDisplay} · ${SITE.email} · א׳–ה׳ 14:00–20:00 (בתיאום מראש).`,
          ]
        : [
            "This is an informational website, not an online store, so purchases and cancellations cannot be made through it. Every order is arranged and finalized personally in an advance call with the institute and Rabbi Yigal Amarani (and, if needed, in a meeting in Elad).",
            "Stam items — Sifrei Torah, tefillin, mezuzot, megillot, and Pitum HaKetoret — are sacred objects written and tailored to each customer’s order and the agreed level of hidur. Cancellation, exchange, or repair terms are set in advance in the order, as agreed and in accordance with applicable Israeli law.",
            "In any case of a mismatch with what was agreed, or a need for inspection, repair, or a response — contact us right away and we will handle it with full responsibility and dedication.",
            `Contact: ${SITE.contactNameEn} · ${SITE.phoneDisplay} · ${SITE.email} · Sun–Thu 14:00–20:00 (by appointment).`,
          ],
    },
  };
}

export type Copy = ReturnType<typeof getCopy>;
