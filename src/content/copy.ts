import { SITE } from "./site";

export type Locale = "he" | "en";

export function getCopy(locale: Locale) {
  const isHe = locale === "he";
  return {
    locale,
    dir: isHe ? ("rtl" as const) : ("ltr" as const),
    meta: {
      title: isHe
        ? `כתיבת ספרי תורה מהודרים | ${SITE.contactName} | ${SITE.brand}`
        : `Mehudar Sifrei Torah | ${SITE.contactNameEn} | ${SITE.brandEn}`,
      description: isHe
        ? `סופר הסת״ם המומחה ${SITE.contactName} מזמין אתכם לזכות במצוות ספר תורה, כשר ומהודר, ספרדי או תימני. תפילין, מזוזות ומגילות. ${SITE.yearsExperience} שנות ניסיון, מכון סת״ם באלעד.`
        : `Expert sofer stam ${SITE.contactNameEn} invites you to merit the mitzvah of a Sefer Torah, kosher and mehudar, Sephardic or Yemenite. Tefillin, mezuzot and megillot. ${SITE.yearsExperience} years of experience, Elad.`,
    },
    nav: {
      about: isHe ? "מי אני" : "About me",
      services: isHe ? "כתיבת סת״ם" : "Stam",
      testimonials: isHe ? "המלצות מצולמות" : "Video testimonials",
      faq: isHe ? "שאלות ותשובות" : "Q&A",
      contact: isHe ? "צור קשר" : "Contact",
      ctaCall: isHe ? "התקשרו אליי" : "Call me",
      openMenu: isHe ? "פתח תפריט" : "Open menu",
      closeMenu: isHe ? "סגור תפריט" : "Close menu",
      switchLabel: isHe ? "EN" : "עב",
      switchHref: isHe ? "/en" : "/",
    },
    hero: {
      eyebrow: isHe ? `${SITE.brand}, אלעד` : `${SITE.brandEn}, Elad`,
      verse: isHe ? "וְעַתָּה כִּתְבוּ לָכֶם אֶת הַשִּׁירָה הַזֹּאת" : "“Now therefore write this song for you”",
      verseSource: isHe ? "דברים ל״א, י״ט" : "Deuteronomy 31:19",
      h1: isHe ? "כתיבת ספרי תורה מהודרים" : "Writing mehudar Sifrei Torah",
      h1Line2: isHe ? "ע״י סופר ירא שמים" : "by a G-d-fearing sofer",
      h1YearsSuffix: isHe ? "" : "",
      h2: isHe
        ? `ס״ת ספרדים ותימנים, ב״ה ${SITE.yearsExperience} שנות ניסיון ועשיה מבורכת`
        : `Sephardic and Yemenite Sifrei Torah, thank G-d ${SITE.yearsExperience} years of blessed work`,
      ctaPrimary: isHe ? "לתיאום שיחת ייעוץ" : "Schedule a consultation",
      ctaCall: isHe ? "התקשרו אליי" : "Call me",
      ctaSecondary: isHe
        ? "כתבו לי בוואטסאפ"
        : "Write to me on WhatsApp",
      valueLine: isHe
        ? "קלף ודיו מהסוג המהודר ביותר, עם תעודת כשרות"
        : "Klaf and ink of the most mehudar kind, with a kashrut certificate",
      simulation: isHe ? "צילום להמחשה" : "Illustrative photo",
    },
    trust: isHe
      ? `ספרי תורה, תפילין, מזוזות, מגילות ופיטום הקטורת, ב״ה ${SITE.yearsExperience} שנות ניסיון`
      : `Sifrei Torah, tefillin, mezuzot, megillot and Pitum HaKetoret, thank G-d ${SITE.yearsExperience} years of experience`,
    about: {
      h2: isHe ? "שמי יגאל עמרני" : "My name is Yigal Amarani",
      body: isHe
        ? `אני הבעלים של מכון הסת״ם מקור חכמה באלעד, אברך כולל בשעות הלילה ועוסק במלאכת הסת״ם במשך היום, ב״ה כבר ${SITE.yearsExperience} שנים של עשיה מבורכת. זכיתי לביקור בביתו של הרב הגאון הרב עזריה בסיס זצוק״ל, שהדריך אותי אישית בנוסח הראוי לספר תורה תימני לפי כל הדעות, וברוך השם יש לי ניסיון רב בכל הנוסחים.`
        : `I own the Makor Chochma stam institute in Elad. At night I learn in kollel and by day I work in stam, thank G-d, already ${SITE.yearsExperience} years of blessed work. I merited a visit to the home of HaRav HaGaon Rabbi Azariah Basis zt"l, who personally guided me in the proper nusach for a Yemenite Sefer Torah according to all opinions, and thank G-d I have wide experience in every nusach.`,
      line: isHe
        ? "אני מזמין אתכם לפגישת ייעוץ, שבה אכיר אתכם ואת משפחתכם ואתן לכם מהידע הנרחב שרכשתי: למה חובה לשים לב כאשר קונים ספר תורה, ואילו דגשים צריך לקחת בחשבון. כך נוכל יחד להתאים לכם את הס״ת המהודר ביותר, שיענה על כל הצרכים שלכם ויהיה בדיוק בשבילכם."
        : "I invite you to a consultation where I will get to know you and your family and share the wide knowledge I have gained: what you must watch for when buying a Sefer Torah, and which points to take into account. Together we will match the most mehudar Sefer Torah, one that answers all your needs and is exactly for you.",
      yearsLabel: isHe ? "שנות עשיה מבורכת" : "years of blessed work",
      certPending: isHe ? "" : "",
    },
    whyUs: {
      eyebrow: isHe ? "למה חובה לשים לב כשקונים ס״ת" : "What to watch for when buying a Sefer Torah",
      h2: isHe
        ? "הייחודיות של ספרי התורה שלי"
        : "What makes my Sifrei Torah distinct",
      lead: isHe
        ? "אני דואג שספרי התורה שלי יהיו ברמה הגבוהה, האיכותית והמהודרת ביותר, על פי כל הדעות. אני מומחה בכתיבה בכל הגדלים, מקטנים ועד גדולים, מ־36 ס״מ ועד 60 ס״מ."
        : "I make sure my Sifrei Torah are of the highest, finest and most mehudar standard, according to all opinions. I am an expert in writing every size, small to large, from 36 cm to 60 cm.",
      themLabel: isHe ? "מה לקחת בחשבון" : "What to consider",
      usLabel: isHe ? "בספרי התורה שלי" : "In my Sifrei Torah",
      rows: isHe
        ? [
            { them: "הסופר", us: "ירא שמים בתכלית, מקפיד בטבילה כל יום, ובעל ניסיון רב" },
            { them: "הכתב", us: "כתיבה יפה, ייחודית ומדויקת, שעוברת הגהה ידנית והגהת מחשב" },
            { them: "חומרי הגלם", us: "מהקלף ועד הדיו, הכול מהסוג המהודר ביותר, עם תעודת כשרות" },
            { them: "מועד המסירה", us: "הס״ת יהיה מוכן בעז״ה בזמן שנקבע, וללא עיכובים" },
          ]
        : [
            { them: "The sofer", us: "Truly G-d-fearing, immersing in the mikveh every day, with long experience" },
            { them: "The script", us: "Beautiful, distinctive and precise writing, proofed by hand and by computer" },
            { them: "Raw materials", us: "From klaf to ink, all of the most mehudar kind, with a kashrut certificate" },
            { them: "Delivery date", us: "Your Sefer Torah will be ready, with G-d’s help, on the agreed date and without delays" },
          ],
      proof: isHe
        ? "✓ ב״ה, עשרות המלצות חמות מלקוחות מרוצים"
        : "✓ Thank G-d, dozens of warm recommendations from satisfied clients",
      cta: isHe ? "התקשרו אליי" : "Call me",
      ctaSecondary: isHe ? "השאירו פרטים" : "Leave your details",
    },
    statement: isHe
      ? `סופר הסת״ם המומחה ${SITE.contactName} מזמין אתכם לזכות במצוות ספר תורה, כשר וייחודי, למהדרין מן המהדרין.`
      : `Expert sofer stam ${SITE.contactNameEn} invites you to merit the mitzvah of a Sefer Torah, kosher and distinctive, mehudar of the mehudar.`,
    quote: isHe
      ? "אני דואג שספרי התורה שלי יהיו ברמה הגבוהה, האיכותית והמהודרת ביותר, על פי כל הדעות."
      : "I make sure my Sifrei Torah are of the highest, finest and most mehudar standard, according to all opinions.",
    craft: {
      h2: isHe ? "מהשיחה הראשונה ועד שהס״ת בידיכם" : "From the first call until the Sefer Torah is in your hands",
      lead: isHe
        ? "כך זה נעשה אצלי, שלב אחר שלב."
        : "This is how it is done here, one stage after another.",
      cta: isHe ? "השאירו פרטים" : "Leave your details",
      steps: isHe
        ? [
            { n: "01", title: "שיחת ייעוץ", body: "אשמע מכם מה אתם צריכים, ויחד נבין מה יהיה נכון לכם ולמשפחתכם." },
            { n: "02", title: "כתיבה ייחודית", body: "הס״ת נכתב בכתב יפה ומדויק, בדיו ועל קלף מהסוג המהודר ביותר." },
            { n: "03", title: "הגהה ידנית", body: "מגיה מוסמך בודק ומגיה את הסת״ם בדקדוק רב, כדי שיהיה כשר ומהודר כהלכתו." },
            { n: "04", title: "הגהת מחשב", body: "ולבסוף הגהת מחשב בדיוק מרבי, עד קוצו של יו״ד, לפני שהס״ת נמסר לידיכם." },
          ]
        : [
            { n: "01", title: "Consult call", body: "I will hear what you need, and together we will see what is right for you and your family." },
            { n: "02", title: "Distinctive writing", body: "The Sefer Torah is written beautifully and precisely, in ink on klaf of the most mehudar kind." },
            { n: "03", title: "Manual proofing", body: "A certified magiah checks and proofs the stam meticulously, so that it is kosher and mehudar." },
            { n: "04", title: "Computer proofing", body: "Finally, computer proofing down to the tip of a yud, before it is handed to you." },
          ],
    },
    services: {
      h2: isHe ? "סת״ם מהודר, בדיוק בשבילכם" : "Mehudar stam, exactly for you",
      lead: isHe
        ? "אני מזמין אתכם לזכות במצוות ספר תורה, תפילין ומזוזה, בכשרות ובהידור. לחצו על התחום המבוקש, השאירו פרטים, ואחזור אליכם בהקדם."
        : "I invite you to merit the mitzvot of Sefer Torah, tefillin and mezuzah, kosher and mehudar. Tap the area you need, leave your details, and I will get back to you soon.",
      selected: isHe ? "נבחר" : "Selected",
      hint: isHe
        ? "מה שתבחרו יופיע בטופס ובהודעת הוואטסאפ, ואפשר לשנות."
        : "Your choice will appear in the form and in the WhatsApp message, and you may change it.",
    },
    testimonials: {
      h2: isHe
        ? "עשרות לקוחות מספרים"
        : "Dozens of clients tell their story",
      moreTitle: isHe ? "המלצות חמות נוספות" : "More warm recommendations",
      prev: isHe ? "הקודם" : "Previous",
      next: isHe ? "הבא" : "Next",
      swipeHint: isHe ? "החליקו לעוד המלצות" : "Swipe for more recommendations",
    },
    faq: {
      h2: isHe ? "שאלות ששואלים אותי על סת״ם" : "Questions I am asked about stam",
      sidePhotoCaption: isHe ? "כתיבה יפה, ייחודית ומדויקת" : "Beautiful, distinctive, precise writing",
      sideTrustTitle: isHe ? "כאן לכל שאלה" : "Here for every question",
      sideTrust: isHe
        ? ["ספרי תורה, תפילין, מזוזות, מגילות ופיטום הקטורת"]
        : ["Sifrei Torah, tefillin, mezuzot, megillot and Pitum HaKetoret"],
      sideNextTitle: isHe ? "אנחנו כאן לשירותכם" : "We are here for you",
      sideNextLead: isHe
        ? "כתבו לי בוואטסאפ או השאירו פרטים, ואתן לכם מענה מקצועי לכל שאלה."
        : "Write to me on WhatsApp or leave your details, and I will give you a professional answer to every question.",
      sideCtaForm: isHe ? "השאירו פרטים" : "Leave your details",
      sideCtaWa: isHe ? "כתבו לי בוואטסאפ" : "WhatsApp me",
      sideMetaHours: isHe ? SITE.hoursHe : SITE.hoursEn,
      sideMetaPlace: isHe ? "פגישות ייעוץ באלעד" : "Consultations in Elad",
      items: isHe
        ? [
            {
              q: "מה אפשר להזמין אצלכם?",
              a: "ספרי תורה ספרדים ותימנים, תפילין מהודרות, מזוזות, מגילות אסתר ופיטום הקטורת. בשיחת הייעוץ אשמע מה אתם צריכים, ויחד נתאים את ההידור הנכון לכם ולמשפחתכם. כשצריך, נפגשים פנים אל פנים באלעד.",
            },
            {
              q: "מי כותב את הסת״ם?",
              a: `שמי יגאל עמרני, וב״ה כבר ${SITE.yearsExperience} שנים אני עוסק במלאכת הסת״ם. אני בעל תעודת סופר ממכון משמרת סת״ם, סופר ומגיה מוסמך ממכון יד רפאל, וגם מכשיר סופרים. בפגישה תוכלו להתרשם מהכתב מקרוב, ואסביר לכם אילו דגשים חשוב לקחת בחשבון כאשר קונים ספר תורה.`,
            },
            {
              q: "באילו גדלים נכתבים ספרי התורה?",
              a: "בכל הגדלים, מקטנים ועד גדולים, מ־36 ס״מ ועד 60 ס״מ, לפי בקשתכם. בפגישה נבדוק יחד איזה גודל יתאים לכם.",
            },
            {
              q: "אתם כותבים גם ספר תורה תימני?",
              a: "כן. זכיתי לביקור בביתו של הרב הגאון הרב עזריה בסיס זצוק״ל, שהדריך אותי בהכוונתו האישית איזה נוסח ראוי לכתיבת ספר תורה תימני לפי כל הדעות, שיתאים גם לשיטת הרא״ש והרמב״ם. וברוך השם יש לי ניסיון רב בכל הנוסחים, כולל שינויי האותיות הלפופות ושאר האותיות לפי מסורת יהדות תימן המעטירה.",
            },
            {
              q: "למה אין מחירים באתר?",
              a: "כי כל הזמנה נעשית לפי הצרכים של המשפחה ולפי רמת ההידור שתבחרו. לכן קודם כול נכיר ונשוחח, אחר כך ניפגש באלעד, ושם נסכם יחד את כל הפרטים.",
            },
            {
              q: "איך מתחילים?",
              a: "משאירים פרטים כאן באתר או כותבים לי בוואטסאפ, ואני חוזר אליכם בהקדם לשיחת ייעוץ. אם הדברים מתאימים, נקבע פגישה באלעד, ושם תקבלו את כל הכלים והידע הנחוצים כדי לבחור נכון.",
            },
            {
              q: "יש אפשרות למשלוח?",
              a: "כן, בתיאום ובתוספת תשלום. אפשר גם לאסוף בעצמכם באלעד, בתיאום מראש.",
            },
            {
              q: "מתי אפשר להגיע?",
              a: `אשמח לקבל אתכם בימים א׳–ה׳, בין 14:00 ל־20:00, בתיאום מראש, ב${SITE.addressHe}. התקשרו לפני שאתם יוצאים לדרך, כדי שאוכל להתפנות אליכם.`,
            },
          ]
        : [
            {
              q: "What may be ordered?",
              a: "Sephardic and Yemenite Sifrei Torah, mehudar tefillin, mezuzot, Esther megillot and Pitum HaKetoret. On the consultation call I will hear what you need, and together we will match the right hidur for you and your family. When needed, we meet face to face in Elad.",
            },
            {
              q: "Who writes the stam?",
              a: `My name is Yigal Amarani, and thank G-d I have been working in stam for ${SITE.yearsExperience} years. I hold a sofer certificate from Mishmeret Stam, I am a certified sofer and magiah from Yad Rafael, and I also train sofrim. At the meeting you can see the script up close, and I will explain which points matter when buying a Sefer Torah.`,
            },
            {
              q: "Which sizes are Sifrei Torah written in?",
              a: "Every size, small to large, from 36 cm to 60 cm, as you request. At the meeting we will check together which size suits you.",
            },
            {
              q: "Do you write Yemenite Sifrei Torah?",
              a: "Yes. I merited a visit to the home of HaRav HaGaon Rabbi Azariah Basis zt\"l, who personally guided me on the proper nusach for a Yemenite Sefer Torah according to all opinions, matching the Rosh and the Rambam. Thank G-d I have wide experience in every nusach, including the lefufot letters and others per the tradition of glorious Yemenite Jewry.",
            },
            {
              q: "Why are there no prices on the site?",
              a: "Because every order follows the needs of the family and the level of hidur you choose. So first we get to know each other and talk, then we meet in Elad, and there we settle all the details together.",
            },
            {
              q: "How do we begin?",
              a: "Leave your details here or write to me on WhatsApp, and I will get back to you soon for a consultation call. If it fits, we will set a meeting in Elad, where you will receive all the tools and knowledge you need to choose well.",
            },
            {
              q: "Is delivery available?",
              a: "Yes, by arrangement and for an additional fee. You may also pick up in Elad, by appointment.",
            },
            {
              q: "When may I visit?",
              a: `I will be glad to receive you Sunday to Thursday, ${SITE.hoursEn.replace(" by appointment", "")}, by appointment, at ${SITE.addressEn}. Please call before you set out, so that I can be free for you.`,
            },
          ],
    },
    form: {
      h2: isHe ? "השאירו פרטים ונחזור אליכם בהקדם" : "Leave your details and we will get back to you soon",
      name: isHe ? "שם מלא" : "Full name",
      phone: isHe ? "טלפון נייד" : "Mobile phone",
      email: isHe ? "מייל (לא חובה)" : "Email (optional)",
      errorEmail: isHe ? "נא לבדוק את כתובת המייל." : "Please check the email address.",
      interest: isHe ? "במה אוכל לעזור? (לא חובה)" : "How can I help? (optional)",
      submit: isHe ? "חזור אליי" : "Call me back",
      submitting: isHe ? "שולחים…" : "Sending…",
      successTitle: isHe ? "מצוין! קיבלתי את הפרטים." : "Excellent! I have your details.",
      success: isHe
        ? "אצור קשר בהקדם ואתן מענה מקצועי לכל שאלה."
        : "I will be in touch soon with a professional answer to every question.",
      successSteps: isHe
        ? [
            "שיחת ייעוץ, שבה אשמע מה אתם צריכים",
            "פגישה באלעד, להיכרות ולהתרשמות מהכתב",
            "נסכם יחד את כל הפרטים, פנים אל פנים",
          ]
        : [
            "A consultation call, where I hear what you need",
            "A meeting in Elad, to get acquainted and see the script",
            "We settle all the details together, face to face",
          ],
      successCall: isHe ? "התקשרו" : "Call me",
      successWa: isHe ? "כתבו לי בוואטסאפ" : "WhatsApp me",
      successHome: isHe ? "חזרה לדף הבית" : "Back to home",
      errorPhone: isHe
        ? "נא לבדוק את מספר הנייד: 10 ספרות, מתחיל ב־05."
        : "Please check the mobile number (Israeli format).",
      errorGeneric: isHe
        ? "הפרטים לא נשלחו. נסו שוב, או כתבו לי בוואטסאפ."
        : "Your details were not sent. Try again, or write to me on WhatsApp.",
      errorBot: isHe
        ? "אימות האבטחה לא הושלם. רעננו את העמוד ונסו שוב."
        : "The security check was not completed. Refresh the page and try again.",
      errorOrigin: isHe
        ? "הפרטים לא נשלחו. רעננו את העמוד ונסו שוב, או התקשרו אליי."
        : "Your details were not sent. Refresh the page and try again, or call me.",
      errorRate: isHe
        ? "נשלחו פניות רבות מדי. נסו שוב בעוד כמה דקות, או התקשרו אליי."
        : "Too many requests were sent. Try again in a few minutes, or call me.",
      privacy: isHe
        ? "בשליחת הפרטים אתם מסכימים שנחזור אליכם בטלפון או בוואטסאפ לתיאום שיחת ייעוץ, לפי"
        : "By sending your details you agree that we may contact you by phone or WhatsApp to schedule a consultation, per our",
      privacyLink: isHe ? "מדיניות הפרטיות" : "Privacy Policy",
      privacyMarketing: isHe
        ? "לא נשלח דיוור פרסומי המוני בלי הסכמה נפרדת."
        : "We will not send bulk marketing without separate consent.",
      maps: isHe ? "פתיחה בגוגל מפות" : "Open in Google Maps",
    },
    sticky: {
      cta: isHe ? "לתיאום שיחת ייעוץ" : "Schedule a consultation",
      call: isHe ? "התקשרו אליי" : "Call me",
      wa: isHe ? "כתבו לי בוואטסאפ" : "WhatsApp me",
    },
    portfolio: {
      h2: isHe ? "מעבודות המכון" : "From the work of the institute",
      lead: isHe
        ? "ספרי תורה, תפילין, מזוזות, מגילות ופיטום הקטורת, שנעשו ביראת שמים ובהידור."
        : "Sifrei Torah, tefillin, mezuzot, megillot and Pitum HaKetoret, made with yirat Shamayim and hidur.",
      items: isHe
        ? [
            { id: "sifrei-torah", title: "ספרי תורה", blurb: "ספרדים ותימנים, כשרים ומהודרים, מ־36 ועד 60 ס״מ" },
            { id: "tefillin", title: "תפילין", blurb: "תפילין מהודרות: מבחר פרשיות, בתי תפילין ורצועות. את רמת ההידור נקבע יחד בשיחה" },
            { id: "mezuzot", title: "מזוזות", blurb: "מזוזות מגודל 12 ומעלה, בהידורים שונים, לפי בקשתכם" },
            { id: "megillot", title: "מגילות", blurb: "מבחר מגילות אסתר: 11, 21 ו־28 שורות, וכן מגילת ״המלך״" },
            { id: "pitum", title: "פיטום הקטורת", blurb: "פיטום הקטורת על קלף, בתיאום אישי ולפי בקשתכם" },
          ]
        : [
            { id: "sifrei-torah", title: "Sifrei Torah", blurb: "Sephardic and Yemenite, kosher and mehudar, from 36 cm to 60 cm" },
            { id: "tefillin", title: "Tefillin", blurb: "Mehudar tefillin: a range of parashiyot, batim and straps. We set the level of hidur together on the call" },
            { id: "mezuzot", title: "Mezuzot", blurb: "Mezuzot from size 12 and up, in various hidurim, as you request" },
            { id: "megillot", title: "Megillot", blurb: "A range of Esther megillot: 11, 21 and 28 lines, and the “HaMelech” megillah" },
            { id: "pitum", title: "Pitum HaKetoret", blurb: "Pitum HaKetoret on klaf, by personal arrangement and as you request" },
          ],
    },
    navPages: {
      home: isHe ? "ראשי" : "Home",
      about: isHe ? `${SITE.contactName}, סופר סת״ם באלעד` : `${SITE.contactNameEn}, sofer stam in Elad`,
      services: isHe ? "כתיבת ספר תורה, תפילין, מזוזות ומגילות" : "Sefer Torah, tefillin, mezuzot and megillot",
      portfolio: isHe ? "ספרי תורה וסת״ם מעבודות המכון" : "Sifrei Torah and stam from our work",
      recommendations: isHe ? "המלצות מצולמות של לקוחות" : "Video testimonials from clients",
      faq: isHe ? "שאלות ותשובות על כתיבת סת״ם" : "Questions and answers about stam",
      contact: isHe ? "צור קשר לתיאום שיחת ייעוץ" : "Contact and consultation",
    },
    /** Search descriptions of the inner pages (meta only, not shown on the page) */
    navDescriptions: {
      about: isHe
        ? `${SITE.contactName}, סופר סת״ם מומחה וירא שמים, ${SITE.yearsExperience} שנות ניסיון. תעודת סופר ממשמרת סת״ם ותעודת סופר ומגיה מוסמך ממכון יד רפאל. ${SITE.brand}, אלעד.`
        : `${SITE.contactNameEn}, expert G-d-fearing sofer stam with ${SITE.yearsExperience} years of experience. Certified by Mishmeret Stam and Yad Rafael. ${SITE.brandEn}, Elad.`,
      services: isHe
        ? `כתיבת ספר תורה ספרדי או תימני, תפילין מהודרות, מזוזות, מגילת אסתר ופיטום הקטורת, כולל בדיקת והגהת סת״ם. מכון סת״ם באלעד בראשות ${SITE.contactName}.`
        : `Sephardic and Yemenite Sifrei Torah, mehudar tefillin, mezuzot, Esther megillot and Pitum HaKetoret, proofed by hand and by computer. Stam institute in Elad, led by ${SITE.contactNameEn}.`,
      portfolio: isHe
        ? `תמונות וסרטונים של ספרי תורה שכתב ${SITE.contactName}, וכן תפילין, מזוזות, מגילות ופיטום הקטורת. ${SITE.brand}, אלעד.`
        : `Photos and videos of Sifrei Torah written by ${SITE.contactNameEn}, along with tefillin, mezuzot, megillot and Pitum HaKetoret. ${SITE.brandEn}, Elad.`,
      recommendations: isHe
        ? `לקוחות מספרים במצולם על ספרי תורה ותפילין מ${SITE.contactName}: יחס חם ומשפחתי, כתיבה מסודרת ונקייה ושירות מכל הלב.`
        : `Clients tell on video about Sifrei Torah and tefillin from ${SITE.contactNameEn}: a warm, family-like attitude, clean and orderly writing, and service from the heart.`,
      faq: isHe
        ? `למה לשים לב כשקונים ספר תורה, באילו גדלים כותבים, מהו הנוסח לספר תורה תימני, ומתי אפשר להגיע לאלעד. תשובות של ${SITE.contactName}.`
        : `What to watch for when buying a Sefer Torah, which sizes are written, the nusach of a Yemenite Sefer Torah, and when to visit in Elad. Answers from ${SITE.contactNameEn}.`,
      contact: isHe
        ? `לתיאום שיחת ייעוץ עם ${SITE.contactName}: ${SITE.phoneDisplay}. פגישות ב${SITE.addressHe}, ימים א׳–ה׳, ${SITE.hoursHe}.`
        : `Schedule a consultation with ${SITE.contactNameEn}: ${SITE.phoneDisplay}. Meetings at ${SITE.addressEn}, Sunday to Thursday, ${SITE.hoursEn}.`,
    },
    waPrefillGeneral: isHe
      ? "שלום הרב יגאל, הגעתי דרך האתר של מכון מקור חכמה ואשמח לשיחת ייעוץ."
      : "Hello Rabbi Yigal, I reached you through the Makor Chochma site and would appreciate a consultation.",
    footer: {
      miniH2: isHe ? "אשמח להכיר אתכם" : "Glad to meet you",
      miniLead: isHe
        ? "נשב יחד באלעד, בתיאום מראש, אכיר אתכם ואת משפחתכם, ונתאים לכם את הס״ת המהודר ביותר."
        : "We will sit together in Elad, by appointment. I will get to know you and your family, and we will match the most mehudar Sefer Torah for you.",
      miniCtaCall: isHe ? "התקשרו אליי" : "Call me",
      miniCtaConsult: isHe ? "השאירו פרטים" : "Leave your details",
      navTitle: isHe ? "ניווט" : "Navigate",
      contactTitle: isHe ? "צרו קשר" : "Contact us",
      legalTitle: isHe ? "מידע משפטי" : "Legal",
      offlineDeal: isHe
        ? "את ההזמנה מסכמים יחד, בשיחה ובפגישה אישית, ולא דרך האתר."
        : "The order is settled together, on a call and in a personal meeting, and not through the site.",
      accessibility: isHe ? "הצהרת נגישות" : "Accessibility",
      privacy: isHe ? "מדיניות פרטיות" : "Privacy",
      terms: isHe ? "תנאי שימוש" : "Terms of use",
      shipping: isHe ? "משלוחים" : "Shipping",
      returns: isHe ? "החזרות" : "Returns",
      maps: isHe ? "פתיחה במפות" : "Open in Maps",
      businessLabel: isHe ? "עוסק מורשה" : "Authorized dealer",
      rights: isHe
        ? `© 2026 כל הזכויות שמורות ל${SITE.brand}`
        : `© 2026 ${SITE.brandEn}. All rights reserved.`,
    },
    a11y: {
      title: isHe ? "הצהרת נגישות" : "Accessibility statement",
      body: isHe
        ? [
            "מתן שירות לאנשים עם מוגבלות הוא בחשיבות עליונה מבחינתנו, ואנו עושים ככל יכולתנו להנגיש את האתר, בהתאם לתקן ישראלי ת״י 5568 ברמת AA ככל הניתן.",
            `אחראי הנגישות: ${SITE.contactName}. לכל פנייה בנושא נגישות: ${SITE.phoneDisplay} או ${SITE.email}.`,
            "למרות מאמצינו, ייתכן שיש פרטים שטרם הונגשו בצורה מושלמת. אם נתקלתם בפרט כזה, אנא אל תהססו לפנות אלינו, ונטפל בכך בהקדם.",
            "האתר מותאם לצפייה במחשב ובטלפון הנייד. הוא תומך בניווט במקלדת, בנוי במבנה כותרות ברור ובניגודיות גבוהה יחסית, ומכבד את העדפת הפחתת התנועה שהוגדרה בדפדפן.",
          ]
        : [
            "Serving people with disabilities is of the highest importance to us, and we do all we can to make the site accessible, in line with Israeli Standard SI 5568 (WCAG-aligned) Level AA where reasonably possible.",
            `Accessibility contact: ${SITE.contactNameEn}. For any accessibility request: ${SITE.phoneDisplay} or ${SITE.email}.`,
            "Despite our efforts, some details may not yet be fully accessible. If you come across one, please do not hesitate to contact us and we will address it promptly.",
            "The site is adapted for viewing on a computer and on a mobile phone. It supports keyboard navigation, has a clear heading structure and relatively strong contrast, and respects the prefers-reduced-motion setting of the browser.",
          ],
    },
    privacy: {
      title: isHe ? "מדיניות הפרטיות" : "Privacy Policy",
      body: isHe
        ? [
            "כשאתם שולחים את טופס יצירת הקשר, אנו שומרים את השם המלא, את מספר הטלפון ואת תחום העניין שבחרתם, וגם את כתובת המייל אם מסרתם אותה. בעזרת הפרטים האלה נחזור אליכם בטלפון או בוואטסאפ, לתיאום שיחת ייעוץ ופגישה.",
            `הפרטים נשלחים אל ${SITE.email} ונשמרים אצל מפעיל האתר לצורך הטיפול בפנייה. הם אינם נמכרים לצדדים שלישיים.`,
            "לא נשלח דיוור פרסומי המוני על בסיס הטופס בלי הסכמה נפרדת ומפורשת.",
            "ספקי התשתית של האתר (אירוח, שליחת מייל והגנה מפני בוטים) עשויים לעבד נתונים טכניים לפי המדיניות שלהם.",
            "כלי המדידה (GA4 / Clarity) נטענים רק אחרי שאישרתם אותם בהודעת ההסכמה, ואפשר לסרב.",
            `לבקשת מחיקה של פרטים, או לכל שאלה: ${SITE.email} או ${SITE.phoneDisplay}.`,
            "האתר נועד ליצירת קשר בלבד, ואין רכישה דרכו.",
          ]
        : [
            "When you send the contact form we keep your full name, phone number and the topic you chose, and also your email address if you gave one. We use these details to get back to you by phone or WhatsApp, to schedule a consultation and a meeting.",
            `The details are emailed to ${SITE.email} and kept by the site operator to handle your inquiry. They are not sold to third parties.`,
            "We will not send bulk marketing from this form without separate, explicit consent.",
            "The site’s infrastructure providers (hosting, email, bot protection) may process technical data under their own policies.",
            "The measurement tools (GA4 / Clarity) load only after you approve them in the consent notice, and you may decline.",
            `To request deletion of your details, or for any question: ${SITE.email} or ${SITE.phoneDisplay}.`,
            "This site is for contact only, and there is no purchase through it.",
          ],
    },

    terms: {
      title: isHe ? "תנאי שימוש" : "Terms of use",
      body: isHe
        ? [
            `האתר של ${SITE.brand} נועד לתת לכם מידע ולאפשר לכם ליצור קשר, לתאם שיחת ייעוץ ולקבוע פגישה עם ${SITE.contactName}.`,
            "אין באתר רכישה או תשלום. את ההזמנה מסכמים בשיחה ובפגישה אישית, פנים אל פנים, באלעד.",
            "תמונות המסומנות ״צילום להמחשה״ מובאות להמחשה בלבד, ואינן מציגות מוצר מסוים שנמסר ללקוח.",
            `השימוש באתר כפוף לדין הישראלי. לכל שאלה: ${SITE.phoneDisplay} או ${SITE.email}.`,
          ]
        : [
            `The ${SITE.brandEn} site is here to give you information and to let you contact us, schedule a consultation and set a meeting with ${SITE.contactNameEn}.`,
            "There is no purchase or payment on this site. Orders are settled on a call and in a personal, face-to-face meeting in Elad.",
            "Images marked “Illustrative photo” are for illustration only and do not show a specific item delivered to a client.",
            `Use of this site is governed by Israeli law. For any question: ${SITE.phoneDisplay} or ${SITE.email}.`,
          ],
    },

    shipping: {
      title: isHe ? "מדיניות המשלוחים" : "Shipping policy",
      body: isHe
        ? [
            "אין באתר רכישה או תשלום. כשיש צורך במשלוח, קובעים אותו רק אחרי שיחת הייעוץ ואחרי שסוכמו כל הפרטים מול הסופר.",
            "אפשר לאסוף בעצמכם באלעד (רח׳ רבי יוסי בן קיסמא 43, קומת חניה), או לקבל במשלוח בתיאום מראש ובתוספת תשלום, לפי האזור וסוג הפריט: ספר תורה, תפילין, מזוזות, מגילה או פיטום הקטורת.",
            "זמני האספקה ומחיר המשלוח אינם מופיעים באתר. הם נמסרים לכם בשיחה, לפי ההידור, הזמינות והכמות.",
            `לתיאום: ${SITE.phoneDisplay} או ${SITE.email}.`,
          ]
        : [
            "There is no purchase or payment on this site. When delivery is needed, it is arranged only after the consultation call and once all the details are settled with the sofer.",
            "You may pick up in Elad (43 Rabbi Yossi Ben Kisma St., parking floor), or receive a delivery by prior arrangement and for an additional fee, by region and type of item: Sefer Torah, tefillin, mezuzot, megillah or Pitum HaKetoret.",
            "Delivery times and fees are not listed on the site. They are given to you on the call, by hidur, availability and quantity.",
            `To arrange: ${SITE.phoneDisplay} or ${SITE.email}.`,
          ],
    },

    returns: {
      title: isHe ? "מדיניות ההחזרות וביטול עסקה" : "Returns and cancellation policy",
      body: isHe
        ? [
            "האתר הוא אתר תדמית ואינו חנות מקוונת, ולכן אין אפשרות לרכישה או לביטול עסקה דרך האתר. כל הזמנה מתואמת ונסגרת אישית, בשיחה מראש מול המכון והרב יגאל עמרני, ובמידת הצורך בפגישה באלעד.",
            "פריטי סת״ם, ובהם ספרי תורה, תפילין, מזוזות, מגילות ופיטום הקטורת, הם תשמישי קדושה הנכתבים ומותאמים אישית לפי הזמנת הלקוח ורמת ההידור שסוכמה. תנאי ביטול, החלפה או תיקון נקבעים מראש בהזמנה, בהתאם למה שסוכם ובהתאם לדין החל בישראל.",
            "בכל מקרה של אי־התאמה למה שסוכם, או צורך בבדיקה, תיקון או מענה, פנו אלינו מיד ונטפל בכך במלוא האחריות והמסירות.",
            `ליצירת קשר: ${SITE.contactName}, ${SITE.phoneDisplay}, ${SITE.email}, בימים א׳–ה׳, ${SITE.hoursHe}.`,
          ]
        : [
            "This is an informational website, not an online store, so purchases and cancellations cannot be made through it. Every order is arranged and finalized personally, in an advance call with the institute and Rabbi Yigal Amarani, and if needed in a meeting in Elad.",
            "Stam items, including Sifrei Torah, tefillin, mezuzot, megillot and Pitum HaKetoret, are sacred objects written and tailored to each customer’s order and the agreed level of hidur. Cancellation, exchange or repair terms are set in advance in the order, as agreed and in accordance with applicable Israeli law.",
            "In any case of a mismatch with what was agreed, or a need for inspection, repair or a response, contact us right away and we will handle it with full responsibility and dedication.",
            `Contact: ${SITE.contactNameEn}, ${SITE.phoneDisplay}, ${SITE.email}, Sunday to Thursday, ${SITE.hoursEn}.`,
          ],
    },
  };
}

export type Copy = ReturnType<typeof getCopy>;
