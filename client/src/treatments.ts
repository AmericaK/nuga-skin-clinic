// Treatment data (shared by Home masonry + detail pages). English only.
export type ResultGroup = { title?: string; caption?: string; imgs: string[] };

export type Treatment = {
  slug: string;
  tier: "signature" | "service";
  name: string;
  img: string;
  col: 1 | 2 | 3;
  summary: string;
  about: string;
  goodFor: string[];
  // Optional rich detail-page content (Wix-style layout)
  whatIs?: string;       // "What is X?" description
  deviceImg?: string;    // product/device image for the What-is section
  whyImg?: string;       // image for the "Why X?" section (shown uncropped)
  benefits?: string[];   // "Why X?" bullet list
  results?: ResultGroup[]; // Clinical Results (before/after groups)
  resultsGallery?: string[];
  beforeAfter?: string[]; // flat before/after gallery (portrait images)
  treatmentAreas?: string[]; // "Treatment areas" chips
  faq?: { q: string; a: string }[]; // FAQ (collapsible)
  groupsTitle?: string; // heading above the grouped cards (defaults to laser wording)
  deviceGroups?: { concern: string; heading?: string; intro?: string; imgCover?: boolean; devices: { name: string; img?: string; desc: string; howImg?: string; gallery?: string[]; link?: string }[] }[];

  // ---- SEO / trust fields (added Nov 2026) ----
  deviceImgCaption?: string; // small note under the "What is" photo (e.g. manufacturer credit)
  seoTitle?: string;        // <title> — keep under ~60 characters
  seoDescription?: string;  // meta description — keep under ~155 characters
  facts?: { label: string; value: string }[]; // "At a glance": time, downtime, results, sessions
  manufacturer?: { company: string; brand: string; url: string }; // official manufacturer site
  authorizedProvider?: boolean; // shows "Authorized <brand> Provider" badge (confirm brand guidelines)
  clinicResults?: { img: string; caption: string }[]; // Nuga's own patient photos (consent on file)
  related?: string[]; // slugs to link to (internal linking)
};

const RAW: Treatment[] = [
  {
    slug: "thermage",
    tier: "signature",
    name: "Thermage FLX",
    img: "/t-thermage.jpg",
    col: 1,
    summary: "Tighten skin, smooth wrinkles, and sculpt your body.",
    about:
      "Thermage FLX uses monopolar radiofrequency to gently heat the deeper layers of your skin, stimulating your body's own collagen. It's a non-invasive treatment that firms and contours the face and body — typically in a single session, with little to no downtime.",
    goodFor: ["Sagging skin & jawline", "Fine lines & wrinkles", "Face & body contouring"],
    whatIs:
      "Non-invasive radiofrequency (RF) therapy for the treatment of periorbital wrinkles and rhytids — including the upper and lower eyelids — non-invasive treatment of wrinkles, and temporary improvement in the appearance of cellulite.",
    deviceImg: "/thermage-device.png",
    whyImg: "/thermage-why.jpg",
    benefits: [
      "Tightens skin on your face, neck and/or body",
      "Smooths wrinkles by restructuring collagen",
      "Targets deep within your skin to remove lines more effectively",
      "Temporarily improves the appearance of cellulite",
      "Works in just one treatment",
      "Safe, effective, non-invasive and non-surgical",
      "Requires little recovery time",
      "Works on all skin types — and results last for years",
    ],
    results: [
      {
        title: "Face",
        caption:
          "Softened lines around the mouth, eyes and forehead; improved definition along the jawline and under the chin.",
        imgs: ["/thermage-r1.jpg", "/thermage-r2.jpg"],
      },
      {
        title: "Body",
        caption:
          "Improved contours and the appearance of crepey skin; smoother skin on the abdomen and legs.",
        imgs: ["/thermage-r3.jpg", "/thermage-r4.jpg"],
      },
      { imgs: ["/thermage-r5.jpg", "/thermage-r6.jpg"] },
    ],
    seoTitle: "Thermage FLX in Atlanta & Duluth, GA | Nuga Skin Clinic",
    seoDescription:
      "Non-surgical Thermage FLX skin tightening in Duluth, GA (metro Atlanta). 600 & 900-shot face treatments from $2,000. Authorized Thermage provider.",
    facts: [
      { label: "Treatment time", value: "About 45–90 minutes (face)" },
      { label: "Downtime", value: "Little to none — mild redness for a few hours" },
      { label: "When results show", value: "Gradually over 2–6 months as collagen rebuilds" },
      { label: "Sessions", value: "Usually one; many repeat yearly to maintain" },
    ],
    manufacturer: { company: "Solta Medical", brand: "Thermage", url: "https://www.thermage.com/" },
    authorizedProvider: true,
    faq: [
      { q: "600 shots or 900 shots — which do I need?", a: "600 shots typically covers the full face. 900 shots allows more passes over the face, plus areas like the jawline, under the chin or neck, for a stronger tightening effect. We recommend the right shot count at your consultation after assessing your skin laxity." },
      { q: "Does Thermage FLX hurt?", a: "You'll feel brief, deep warming pulses alternating with cooling. Thermage FLX uses vibration and cooling to keep it comfortable, and energy levels are adjusted to your feedback throughout the treatment." },
      { q: "Thermage FLX or Ultherapy Prime?", a: "Both stimulate collagen without surgery. Thermage FLX uses radiofrequency to tighten and smooth the skin's surface layers across a broad area; Ultherapy Prime uses focused ultrasound to lift at deeper layers, including the SMAS. Many clients combine them — we'll recommend the best fit for you." },
      { q: "How long do results last?", a: "Results develop over several months and can last a year or more depending on your skin and lifestyle. Many clients schedule a yearly maintenance treatment." },
    ],
    related: ["eye-thermage", "ultherapy", "ultraclear"],
  },
  {
    slug: "eye-thermage",
    tier: "signature",
    name: "Eye Thermage",
    img: "/eye-thermage-device.jpg",
    col: 1,
    summary: "Thermage FLX for the eye area — smoother, firmer upper and lower eyelids without surgery.",
    about:
      "Eye Thermage uses a dedicated Thermage FLX eye tip to deliver gentle radiofrequency energy to the delicate skin around the eyes, including the upper and lower eyelids. It stimulates your own collagen to smooth fine lines and firm hooded or crepey lids — with no incisions and little to no downtime.",
    goodFor: ["Hooded upper eyelids", "Crepey lower lids & crow's feet", "Fine lines around the eyes"],
    whatIs:
      "Eye Thermage is a Thermage FLX treatment performed with a specialized eye tip designed for the thin skin of the eyelids. Thermage is FDA-cleared for the non-invasive treatment of periorbital wrinkles and rhytids, including the upper and lower eyelids. Protective eye shields are used throughout, and our standard eye treatment is 450 shots.",
    deviceImg: "/eye-thermage-ba.jpg", // before / 6 weeks post treatment
    deviceImgCaption: "Before and 6 weeks after treatment. Photo courtesy of the manufacturer (Solta Medical). Individual results vary.",
    benefits: [
      "Treats the upper and lower eyelids — an area many devices can't",
      "Smooths fine lines and crow's feet",
      "Firms hooded or crepey eyelid skin",
      "No needles, no incisions",
      "Little to no downtime",
      "Results build over the following months as collagen renews",
    ],
    treatmentAreas: ["Upper eyelids", "Lower eyelids", "Crow's feet", "Under-eye area"],
    seoTitle: "Eye Thermage in Atlanta & Duluth, GA | Nuga Skin Clinic",
    seoDescription:
      "Eye Thermage (Thermage FLX eye treatment) for hooded and crepey eyelids in Duluth, GA. 450 shots from $1,500. Non-surgical, little to no downtime.",
    facts: [
      { label: "Treatment time", value: "About 30–45 minutes" },
      { label: "Downtime", value: "Little to none — mild redness or puffiness may last a few hours" },
      { label: "When results show", value: "Gradually over 2–6 months" },
      { label: "Sessions", value: "Usually one; repeat as needed to maintain" },
    ],
    manufacturer: { company: "Solta Medical", brand: "Thermage", url: "https://www.thermage.com/" },
    authorizedProvider: true,
    faq: [
      { q: "Is it safe to treat so close to the eyes?", a: "Yes. A dedicated eye tip and protective eye shields are used, and Thermage is FDA-cleared for treating the upper and lower eyelids. Your provider reviews your eye health and history before treatment." },
      { q: "Can I combine Eye Thermage with a full-face Thermage FLX?", a: "Yes — many clients treat the face and eyes on the same day. Ask about combining them at your consultation." },
      { q: "Is it an alternative to eyelid surgery?", a: "It's a non-surgical option for mild to moderate laxity and fine lines. It won't remove excess skin like a blepharoplasty, so we'll be honest about whether it's the right fit for you." },
    ],
    related: ["thermage", "ultherapy"],
  },
  {
    slug: "laser",
    tier: "service",
    name: "Laser Treatments",
    img: "/t-laser.jpg",
    col: 1,
    summary: "A full suite of medical lasers for lifting, acne & scars, and brightening.",
    about:
      "We run a range of medical-grade laser and RF platforms, each suited to a different concern. At your consultation we match the right device — or combination — to your skin and your goals. Our signature devices — UltraClear, Potenza, Clear + Brilliant and Pico — each have their own page with full details and pricing.",
    goodFor: ["Pigmentation & melasma", "Acne scars", "Uneven tone & redness"],
    deviceImg: "/laser-device.jpg",
    seoTitle: "Laser & RF Skin Treatments in Duluth, GA | Nuga Skin Clinic",
    seoDescription:
      "Medical-grade laser and RF treatments in Duluth, GA: CO₂, Scarlet RF, Noble, Laser Genesis, Agnes, IPL, Shurink and InMode lifting. Starting prices listed.",
    related: ["ultraclear", "potenza", "clear-brilliant", "pico"],
    deviceGroups: [
      {
        concern: "Lifting",
        devices: [
          {
            name: "InMode Lifting (Mini FX + Forma)",
            img: "/laser-inmode.png",
            desc: "A dual radiofrequency system. Mini FX pairs gentle suction with high-frequency energy to reduce stubborn fat around the chin and jawline, while Forma warms the deeper skin to rebuild collagen and elastin — for a slimmer, firmer, brighter face.",
          },
          {
            name: "Shurink Lifting",
            img: "/laser-shurink.jpg",
            howImg: "/laser-shurink-how.jpg",
            desc: "A non-surgical HIFU lift. Focused ultrasound forms micro heat-coagulation points across the superficial dermis, deep dermis, and the SMAS layer, prompting collagen and elastic-fiber regeneration to firm and lift — full face (600 shots) or half face (300 shots), in about 15–20 minutes with no downtime.",
          },
        ],
      },
      {
        concern: "Acne & Scars",
        devices: [
          {
            name: "Scarlet RF",
            img: "/laser-scarlet.jpg",
            howImg: "/laser-scarlet-how.jpg",
            desc: "Short-pulse RF microneedling that increases skin density to firm and lift while treating active acne, acne scars, enlarged pores, and pigmentation. FDA-cleared, safe for every skin type, with minimal downtime.",
          },
          {
            name: "Noable Laser (1,450 nm)",
            img: "/laser-noable.jpg",
            howImg: "/laser-noable-how.jpg",
            desc: "Targets the sebaceous glands at the root of acne while stimulating collagen — calming breakouts, controlling oil, and softening acne scars. A built-in cooling device protects the skin's surface throughout.",
          },
          {
            name: "Laser Genesis",
            img: "/laser-genesis.jpg",
            desc: "Gently warms the dermis to stimulate fresh collagen — smoothing texture, softening fine lines, refining pores, and easing redness and acne scars, with no downtime.",
            gallery: ["/laser-genesis-r1.jpg", "/laser-genesis-r2.jpg", "/laser-genesis-r3.jpg"],
          },
          {
            name: "CO₂ Laser",
            img: "/laser-co2.jpg",
            desc: "Fractional CO₂ resurfacing vaporizes damaged tissue with precision to improve scars, texture, and lesions, while the controlled heat tightens skin and boosts collagen for a fresher look.",
          },
          {
            name: "Agnes RF",
            img: "/laser-agnes.jpg",
            howImg: "/laser-agnes-how.jpg",
            desc: "Precision RF microneedling that treats acne at its source and doubles as a non-surgical contouring tool for the jawline and under-eyes. Minimally invasive, safe for all skin tones, and quick to recover from.",
            gallery: ["/laser-agnes-r1.jpg"],
          },
        ],
      },
      {
        concern: "Brightening",
        devices: [
          {
            name: "Pico Laser",
            img: "/laser-pico.jpg",
            desc: "An ultra-short picosecond laser that shatters pigment — dark spots, melasma, and acne scars — with very little heat, so you get brighter, more even skin with minimal discomfort or downtime.",
            link: "/treatments/pico",
          },
          {
            name: "Clear + Brilliant",
            img: "/laser-device.jpg",
            desc: "A gentle fractional laser that refreshes tone and texture and refines pores — often called the “baby Fraxel.” Ideal as a regular maintenance treatment.",
            link: "/treatments/clear-brilliant",
          },
          {
            name: "IPL (Intense Pulsed Light)",
            img: "/laser-ipl.jpg",
            desc: "Delivers multiple wavelengths of light to treat larger areas quickly — fading sun damage, freckles, redness, rosacea, and uneven tone for clearer, brighter skin.",
          },
        ],
      },
    ],
  },
  {
    slug: "ultraclear",
    tier: "signature",
    name: "UltraClear",
    img: "/t-ultraclear.jpg",
    col: 2,
    summary: "Cold fiber laser resurfacing — powerful renewal with less downtime, for every skin tone.",
    about:
      "UltraClear is the world's first 2910 nm cold fiber laser. It resurfaces and renews the skin — smoothing texture, softening lines, and evening tone — while its cooler technology keeps the treatment more comfortable and recovery faster than traditional resurfacing lasers. Because it runs cooler, it's a safer option across a wide range of skin tones.",
    goodFor: ["Texture, tone & pores", "Fine lines & wrinkles", "Acne & surgical scars"],
    deviceImg: "/ultraclear-device.jpg",
    beforeAfter: ["/ultraclear-ba1.jpg", "/ultraclear-ba2.jpg", "/ultraclear-ba3.jpg", "/ultraclear-ba4.jpg"],
    whatIs:
      "UltraClear is a cold fiber laser resurfacing platform that treats the skin at precisely controlled depths. Instead of flooding the skin with heat all at once, it delivers energy in a controlled way — improving texture, tone, fine lines, scars, and pigmentation while helping preserve the surrounding skin, so the experience is more comfortable and recovery is faster.",
    benefits: [
      "First-of-its-kind 2910 nm cold fiber laser for skin resurfacing",
      "More comfortable than traditional resurfacing lasers — often with little or no numbing",
      "Faster recovery: from social downtime to about 5–10 days for the deepest treatments",
      "Runs cooler, lowering the risk of post-treatment pigment change — a safer option for more skin tones",
      "Fully customizable, from a gentle refresh to deeper resurfacing, based on your goals and downtime",
      "Skin keeps improving as collagen renews over the months that follow",
    ],
    treatmentAreas: [
      "Full Face", "Forehead", "Around the Eyes", "Around the Mouth",
      "Cheeks", "Neck", "Chest / Décolletage", "Hands",
    ],
    faq: [
      { q: "What can UltraClear treat?", a: "Uneven tone and texture, fine lines and wrinkles, acne and surgical scars, pigmentation, and general photoaging — on the face, neck, chest, and hands. A consultation determines the right intensity for your skin." },
      { q: "How much downtime is there?", a: "It depends on the depth. A light refresh has little to no social downtime; moderate treatments involve a few days of mild redness and peeling; the deepest resurfacing can mean roughly 5–10 days." },
      { q: "Is it safe for my skin tone?", a: "Its cooler cold fiber technology lowers the risk of pigment change, making lighter and moderate treatments suitable across a wide range of skin tones. We'll confirm the right approach for you at your consultation." },
      { q: "Does it hurt?", a: "Most people find it far more comfortable than older resurfacing lasers. Depending on the depth a topical numbing cream may be used, though lighter treatments often need none." },
      { q: "What's the difference between Clear, Ultra and Coring?", a: "They are three intensities. Clear is a light treatment focused on brightening and glow. Ultra goes deeper for pores, acne scars and wrinkles. Coring is our most intensive option for lifting, tightening and overall rejuvenation. We also offer Scar Care sessions for post-surgical scars." },
      { q: "How soon will I see results?", a: "Skin usually looks smoother and brighter once the initial healing is complete, and continues to improve as collagen renews over the following weeks and months. The results shown above were photographed 4 weeks after a single session." },
    ],
    seoTitle: "UltraClear Laser in Atlanta & Duluth, GA | Nuga Skin Clinic",
    seoDescription:
      "UltraClear cold fiber laser for acne scars, pores, wrinkles and tone in Duluth, GA (metro Atlanta). From $850. See our patients' 4-week results.",
    facts: [
      { label: "Treatment time", value: "About 20–40 minutes, plus numbing if needed" },
      { label: "Downtime", value: "None to about 5–10 days, depending on depth" },
      { label: "When results show", value: "Visible after healing; keeps improving for months" },
      { label: "Sessions", value: "1–3, depending on your goals and treatment depth" },
    ],
    manufacturer: { company: "Acclaro Medical", brand: "UltraClear", url: "https://ultraclearlaser.com/" },
    authorizedProvider: true,
    clinicResults: [
      { img: "/ultraclear-nuga-1.jpg", caption: "Texture, tone and pigmentation — 4 weeks after one UltraClear session." },
      { img: "/ultraclear-nuga-2.jpg", caption: "Acne scarring — 4 weeks after one UltraClear session." },
    ],
    related: ["potenza", "clear-brilliant", "pico", "thermage"],
  },
  {
    slug: "injectables",
    tier: "service",
    name: "Injectables",
    img: "/t-injectables.jpg",
    col: 2,
    summary: "Botox, fillers, thread lifts, Kybella and IV therapy — refined by our medical team.",
    about:
      "Our injectable menu is administered by our medical team for natural, balanced results: BOTOX\u00ae to relax expression lines, dermal fillers and Voluma to restore volume and contour, Kybella to sculpt beneath the chin, PDO thread lifts to lift sagging skin, and glutathione IV therapy for brightness from within.",
    goodFor: ["Expression lines", "Volume loss", "Jawline & contour"],
    seoTitle: "Botox, Fillers, Skin Boosters & IV Therapy in Duluth, GA | Nuga",
    seoDescription:
      "Botox, Xeomin, dermal fillers, Rejuran, Juvelook, Sculptra, PDO threads and IV therapy in Duluth, GA. Per-unit and starting prices listed.",
    groupsTitle: "Our injectable & IV treatments",
    deviceGroups: [
      {
        concern: "Wrinkle Relaxers",
        heading: "Relax expression lines.",
        devices: [
          {
            name: "Botox",
            img: "/inj-botox-areas.jpg",
            desc: "BOTOX\u00ae Cosmetic is an FDA-approved injectable that temporarily relaxes the muscles behind frown lines between the brows and crow's feet at the eyes. A highly purified protein smooths these dynamic lines at their source \u2014 the repeated squinting and frowning of everyday expression. Results typically appear within 24\u201348 hours and last up to about four months.",
            gallery: ["/inj-botox-ba.jpg"],
          },
        ],
      },
      {
        concern: "Dermal Fillers",
        heading: "Restore volume & contour.",
        devices: [
          {
            name: "Dermal Filler",
            img: "/inj-filler-ba.jpg",
            desc: "Dermal fillers are FDA-approved gels that smooth and add volume \u2014 softening nasolabial folds, plumping lips, restoring cheeks, and refining contours. Made largely from hyaluronic acid, a substance your skin naturally contains, they deliver immediate, natural-looking results tailored to each area.",
          },
          {
            name: "Voluma",
            img: "/inj-voluma-ba.jpg",
            desc: "JUV\u00c9DERM VOLUMA\u00ae XC is a hyaluronic-acid filler designed specifically for the cheeks and cheekbones. As fat and bone volume decline with age, the mid-face flattens and skin begins to sag; Voluma restores that lift and contour from a deeper plane than most fillers \u2014 with results that can last up to two years.",
          },
        ],
      },
      {
        concern: "Contouring & Lifting",
        heading: "Sculpt & lift.",
        devices: [
          {
            name: "Kybella",
            img: "/inj-kybella.jpg",
            desc: "KYBELLA\u00ae is the first FDA-approved injectable that permanently destroys fat cells beneath the chin \u2014 the \u201cdouble chin,\u201d or submental fullness. A short series of treatments gradually sculpts a clearer jawline and profile, with no surgery. Your provider maps a plan around your anatomy and goals.",
            gallery: ["/inj-kybella-ba1.jpg", "/inj-kybella-ba2.jpg"],
          },
          {
            name: "PDO Thread Lift",
            img: "/inj-thread.jpg",
            desc: "A PDO thread lift instantly lifts loose skin on the brows, cheeks, jowls, and neck \u2014 no surgery, minimal downtime. Fine absorbable sutures are placed under the skin to reposition sagging tissue, then dissolve over four to six months while stimulating your own collagen for a longer-lasting result.",
            gallery: ["/inj-thread-ba.jpg"],
          },
        ],
      },
      {
        concern: "IV Therapy",
        heading: "Glow from within.",
        devices: [
          {
            name: "Glutathione IV Push",
            img: "/inj-iv.jpg",
            desc: "Our glutathione IV push delivers a powerful antioxidant directly into the bloodstream, supporting the body's natural detox pathways and helping to brighten and even skin tone. It's a gentle, in-office treatment often chosen as part of a skin-radiance routine.",
            gallery: ["/inj-iv-ba.jpg"],
          },
        ],
      },
    ],
  },
  {
    slug: "ultherapy",
    tier: "signature",
    name: "Ultherapy Prime",
    img: "/t-ultherapy.jpg",
    col: 3,
    summary: "The next generation of the gold-standard ultrasound lift — now with clearer, real-time imaging.",
    about:
      "Ultherapy Prime is the evolution of Ultherapy, the gold standard in non-surgical skin lifting. It uses focused ultrasound to reach the deep foundational layer addressed in a surgical lift and stimulate your own collagen — now guided by an advanced, high-resolution imaging system that lets us see the tissue in real time and place the energy exactly where it helps most.",
    goodFor: ["Brow, chin & neck lifting", "Loss of firmness", "Décolletage lines"],
    whatIs:
      "Ultherapy Prime is the latest-generation Ultherapy platform. Its patented DeepSEE imaging shows the layers of your skin in real time and treats at three separate depths — 1.5 mm, 3 mm, and the deeper SMAS layer at 4.5 mm — so energy is delivered precisely where it lifts and firms best, with clearer, larger visualization than the original system.",
    deviceImg: "/ultherapy-device.jpg",
    whyImg: "/ultherapy-why.jpg",
    benefits: [
      "Lifts and tightens the brow, chin, and neck without surgery",
      "Stimulates your own new collagen and elastin",
      "Reaches the deep SMAS layer addressed in a surgical lift",
      "Advanced real-time imaging places energy precisely — with clearer, larger visualization than the original Ultherapy",
      "No incisions and no downtime",
      "FDA-cleared to lift the brow, neck, and under-chin, and to improve décolletage lines",
      "Backed by the category leader: 95% patient satisfaction at one year and over 4 million treatments worldwide",
    ],
    treatmentAreas: [
      "Brow", "Cheeks", "Chin", "Jawline", "Neck", "Décolletage",
    ],
    faq: [
      { q: "How is Ultherapy Prime different from the original?", a: "It's the newest generation of the same gold-standard ultrasound lift, with a faster platform and clearer, larger real-time imaging — so treatment can be even more precise and comfortable. The proven lifting science is the same." },
      { q: "How many treatments will I need?", a: "Most people see results after a single session. Depending on skin laxity, some benefit from an additional session, and many choose a yearly touch-up to maintain results." },
      { q: "Is it surgery?", a: "No — it's non-invasive. It lifts and tightens without incisions and without affecting the surface of your skin, so there's no downtime." },
      { q: "Is it FDA-cleared?", a: "Yes. Ultherapy is FDA-cleared to lift the brow, neck, and skin under the chin, and to improve lines and wrinkles on the décolletage." },
      { q: "How many shots do I need — 300, 600 or 900?", a: "300 shots suits a targeted area such as the brow or lower face. 600 shots covers the full face. 900 shots treats the upper and lower face plus the neck. Your provider maps the shot count to your anatomy at consultation." },
    ],
    seoTitle: "Ultherapy Prime in Atlanta & Duluth, GA | Nuga Skin Clinic",
    seoDescription:
      "Ultherapy PRIME non-surgical ultrasound lift in Duluth, GA (metro Atlanta). Brow, jawline and neck lifting from $1,200. Authorized Ultherapy provider.",
    facts: [
      { label: "Treatment time", value: "About 60–90 minutes (full face & neck)" },
      { label: "Downtime", value: "None — mild redness or tenderness may last a few days" },
      { label: "When results show", value: "Gradually over 2–3 months, continuing up to 6 months" },
      { label: "Sessions", value: "Usually one; many repeat yearly to maintain" },
    ],
    manufacturer: { company: "Merz Aesthetics", brand: "Ultherapy", url: "https://ultherapy.com/" },
    authorizedProvider: true,
    related: ["thermage", "eye-thermage", "ultraclear"],
  },
  {
    slug: "facials",
    tier: "service",
    name: "Facials & Lymphatic",
    img: "/t-facial.jpg",
    col: 3,
    summary: "Customized facials \u2014 signature cleansing to gold, oxygen, PRP and LDM.",
    about:
      "Every facial is tailored to your skin on the day \u2014 from deep cleansing and hydration to advanced, regenerative treatments. Our estheticians combine professional devices, light therapy and quality actives, and lymphatic drainage is available to reduce puffiness and support circulation.",
    goodFor: ["Dull, tired skin", "Congested pores", "Glow & maintenance"],
    seoTitle: "Korean Facials in Atlanta & Duluth, GA | Nuga Skin Clinic",
    seoDescription:
      "Customized Korean facials in Duluth, GA — HydraFacial, oxygen, LDM, LED, acne care and lymphatic drainage. From $180 per session.",
    groupsTitle: "Our facial menu",
    deviceGroups: [
      {
        concern: "Signature Facials",
        heading: "Cleanse, renew, glow.",
        imgCover: true,
        devices: [
          {
            name: "Signature Customized Facial",
            img: "/fac-signature.jpg",
            desc: "Our foundational facial \u2014 gentle exfoliation, deep-pore cleansing with steam, and extraction of blackheads, whiteheads and impurities. Your esthetician selects the right professional tools for your skin that day, finishing with a cream mask and modeling mask for smoother, firmer skin.",
          },
          {
            name: "Acne Treatment Facial",
            img: "/fac-acne.jpg",
            desc: "Customized for acne-prone skin. It includes everything in the Signature Facial, plus Aqua Peeling with a BHA solution to unclog pores and alternating red and blue LED light therapy to calm acne-causing bacteria \u2014 finished with a sebum-control cream mask and a soothing silver modeling mask.",
          },
          {
            name: "Pure Oxygen Facial",
            img: "/fac-oxygen.jpg",
            desc: "A painless, non-invasive airbrush infusion of pure oxygen, vitamins, antioxidants and hyaluronic acid, followed by red LED light therapy to support collagen. Results are immediate \u2014 skin looks smoother, softer and refreshed.",
          },
          {
            name: "Pure 24K Gold",
            img: "/fac-gold.jpg",
            desc: "A luxury facial finished with a pure 24-karat gold-foil mask. It lifts, firms, brightens and detoxifies while calming redness and softening fine lines, evening skin tone for an immediate, healthy glow \u2014 lovely as a one-time treat or an ongoing ritual.",
          },
          {
            name: "Special Care Hydra Facial",
            img: "/fac-hydra.jpg",
            desc: "Advanced aqua hydro-peel technology resurfaces the top layer of skin and infuses willow-bark extract deep into the pores, followed by cryotherapy. It helps clear dead skin, soften acne and scarring, and refine fine lines and pores \u2014 leaving skin polished and radiant.",
          },
        ],
      },
      {
        concern: "Advanced & Regenerative",
        heading: "Repair & revitalize.",
        imgCover: true,
        devices: [
          {
            name: "Stem Cell / MTS",
            img: "/fac-mts.jpg",
            desc: "Microneedle therapy uses a roller of ultra-fine needles to activate the skin's own repair response and drive collagen production, helping improve wrinkles, enlarged pores, acne scars and sagging for firmer, revitalized skin.",
          },
          {
            name: "Forma Lifting",
            img: "/fac-forma.jpg",
            desc: "A safe, non-surgical radiofrequency treatment that gently heats the deeper layers of skin to contract existing collagen and stimulate new growth \u2014 for tighter, smoother, more youthful-looking skin with no downtime.",
          },
          {
            name: "Deep Clean LDM Skin Repair",
            img: "/fac-ldm.jpg",
            desc: "LDM (Local Dynamic Micro-ultrasound) uses dual-frequency ultrasound to boost circulation and support the skin's repair processes \u2014 calming redness, driving deeper absorption of nutrients, and helping hydrate, tighten and rejuvenate. It pairs beautifully with light and radiofrequency treatments.",
          },
          {
            name: "PRP",
            img: "/fac-prp.jpg",
            desc: "PRP is a natural serum drawn from your own blood, rich in growth factors. Paired with microneedling, it stimulates renewal for improved elasticity and more even tone, leaving skin smoother, clearer and visibly refreshed over the following weeks.",
          },
        ],
      },
    ],
  },
  {
    slug: "potenza",
    tier: "signature",
    name: "Potenza RF Microneedling",
    img: "/t-potenza.jpg",
    col: 2,
    summary: "RF microneedling for acne scars, pores, texture and firmness — customized for every skin type.",
    about:
      "Potenza combines microneedling with radiofrequency energy. Fine needles create controlled micro-channels while RF energy is delivered beneath the surface, stimulating collagen and elastin to improve acne scars, enlarged pores, texture, fine lines and mild laxity.",
    goodFor: ["Acne scars", "Enlarged pores & texture", "Fine lines & mild laxity"],
    whatIs:
      "Potenza by Cynosure is a radiofrequency microneedling platform. It can deliver energy in different modes and at adjustable depths, so treatment can be tailored to your concern — from surface texture and pores to deeper acne scarring — and to a wide range of skin types.",
    deviceImg: "/potenza-device.jpg",
    benefits: [
      "Treats acne scars, pores and uneven texture",
      "Stimulates new collagen and elastin",
      "Adjustable depth and energy for a customized treatment",
      "Suitable for a wide range of skin types",
      "Minimal downtime compared with ablative lasers",
    ],
    results: [
      { imgs: ["/potenza-r1.jpg", "/potenza-r2.jpg", "/potenza-r3.jpg"] },
      { imgs: ["/potenza-r4.jpg", "/potenza-r5.jpg", "/potenza-r6.jpg"] },
    ],
    treatmentAreas: ["Full Face", "Cheeks", "Forehead", "Neck", "Acne-scarred areas"],
    faq: [
      { q: "How is Potenza different from regular microneedling?", a: "Regular microneedling relies on the needles alone. Potenza adds radiofrequency energy delivered beneath the surface, which boosts collagen stimulation for scars, pores and firmness." },
      { q: "How many sessions will I need?", a: "Most clients plan a series of about three sessions spaced roughly four weeks apart; deeper acne scarring may need more. We'll set your plan at consultation." },
      { q: "What is recovery like?", a: "Expect redness and mild swelling for one to three days. Most people return to normal routines within a day or two." },
    ],
    seoTitle: "Potenza RF Microneedling in Atlanta & Duluth, GA | Nuga",
    seoDescription:
      "Potenza RF microneedling for acne scars, pores and texture in Duluth, GA (metro Atlanta). From $500 per session. Minimal downtime.",
    facts: [
      { label: "Treatment time", value: "About 30–60 minutes, plus numbing" },
      { label: "Downtime", value: "1–3 days of redness and mild swelling" },
      { label: "When results show", value: "Gradually over 4–12 weeks" },
      { label: "Sessions", value: "Typically a series of about 3, spaced ~4 weeks apart" },
    ],
    manufacturer: { company: "Cynosure", brand: "Potenza", url: "https://www.cynosure.com/" },
    authorizedProvider: true,
    related: ["ultraclear", "clear-brilliant", "laser"],
  },
  {
    slug: "clear-brilliant",
    tier: "signature",
    name: "Clear + Brilliant",
    img: "/clear-brilliant-device.jpg",
    col: 3,
    summary: "A gentle fractional laser for brighter tone, smoother texture and refined pores — with almost no downtime.",
    about:
      "Clear + Brilliant is a gentle fractional laser that refreshes the skin's surface. It creates millions of microscopic treatment zones that replace damaged skin with healthy new tissue — improving tone, texture and pores and helping prevent early signs of aging. It's often called the “baby Fraxel.”",
    goodFor: ["Dull or uneven tone", "Enlarged pores & rough texture", "Early signs of aging"],
    whatIs:
      "Clear + Brilliant by Solta Medical is a low-energy fractional laser designed for regular, low-downtime skin renewal. Because it's gentle, it's typically done as a series and is a popular maintenance treatment between more intensive procedures.",
    benefits: [
      "Brightens dull, uneven skin tone",
      "Refines pores and smooths texture",
      "Helps prevent early signs of aging",
      "Gentle — minimal discomfort",
      "Little to no downtime — mild redness for about a day",
      "Pairs well with UltraClear, Thermage FLX and facials",
    ],
    // Manufacturer before & after (Solta Medical): 4 weeks after 3 treatments
    beforeAfter: ["/clear-brilliant-ba1.jpg"],
    treatmentAreas: ["Full Face", "Neck", "Chest / Décolletage", "Hands"],
    faq: [
      { q: "How many sessions do I need?", a: "A series of about four to six sessions, spaced two to four weeks apart, gives the best results. Many clients then maintain with periodic sessions." },
      { q: "What does it feel like?", a: "Most clients feel a mild warming or prickling sensation. A topical numbing cream is applied beforehand for comfort." },
      { q: "Clear + Brilliant or UltraClear?", a: "Clear + Brilliant is gentler and done as a series with very little downtime. UltraClear can go deeper in fewer sessions for scars, wrinkles and pores. We'll recommend the right one for your goals and schedule." },
    ],
    seoTitle: "Clear + Brilliant Laser in Atlanta & Duluth, GA | Nuga",
    seoDescription:
      "Clear + Brilliant gentle fractional laser for tone, texture and pores in Duluth, GA (metro Atlanta). $500 per session. Little to no downtime.",
    facts: [
      { label: "Treatment time", value: "About 15–20 minutes, plus numbing" },
      { label: "Downtime", value: "Little to none — mild redness for about a day" },
      { label: "When results show", value: "Glow within days; builds over a series" },
      { label: "Sessions", value: "About 4–6, spaced 2–4 weeks apart" },
    ],
    manufacturer: { company: "Solta Medical", brand: "Clear + Brilliant", url: "https://www.clearandbrilliant.com/" },
    authorizedProvider: true,
    related: ["ultraclear", "pico", "facials"],
  },
  {
    slug: "pico",
    tier: "service",
    name: "Pico Laser",
    img: "/laser-pico.jpg",
    col: 1,
    summary: "Picosecond laser toning for dark spots, melasma and uneven tone — with minimal heat and downtime.",
    about:
      "Pico lasers deliver energy in ultra-short picosecond pulses that break pigment into tiny particles your body naturally clears. Because the pulses are so short, less heat reaches the surrounding skin — so you get brighter, more even skin with minimal discomfort or downtime.",
    goodFor: ["Dark spots & sun damage", "Melasma & uneven tone", "Tattoo removal"],
    whatIs:
      "Pico toning is a gentle, low-energy picosecond laser treatment for pigmentation and overall brightness. It is usually done as a series. Higher-energy picosecond settings are also used for tattoo removal.",
    deviceImg: "/laser-pico.jpg",
    benefits: [
      "Fades dark spots, sun damage and uneven tone",
      "A gentle option for melasma when done as a series",
      "Minimal heat — lower risk of irritation",
      "No downtime for toning treatments",
      "Also used for tattoo removal",
    ],
    treatmentAreas: ["Full Face", "Cheeks", "Forehead", "Neck", "Hands"],
    faq: [
      { q: "How many Pico toning sessions will I need?", a: "Most clients see the best results from a series of about five to ten sessions spaced two to four weeks apart. Melasma typically needs a longer, gentler series plus daily sun protection." },
      { q: "Is there downtime?", a: "Toning treatments typically have none — you may notice mild redness for an hour or two. Tattoo removal has a longer healing time, which we'll explain at consultation." },
    ],
    seoTitle: "Pico Laser Toning in Duluth, GA | Nuga Skin Clinic",
    seoDescription:
      "Pico laser toning for dark spots, melasma and uneven tone in Duluth, GA (metro Atlanta). From $350. Tattoo removal also available.",
    facts: [
      { label: "Treatment time", value: "About 15–30 minutes" },
      { label: "Downtime", value: "None for toning — mild redness for an hour or two" },
      { label: "When results show", value: "Gradually over a series of sessions" },
      { label: "Sessions", value: "About 5–10, spaced 2–4 weeks apart" },
    ],
    related: ["clear-brilliant", "ultraclear", "laser"],
  },
];

// Display order (Home grid + "other treatments"): priority pages first.
const ORDER = [
  "thermage", "ultherapy", "ultraclear", "eye-thermage", "potenza", "clear-brilliant",
  "laser", "pico", "injectables", "facials",
];
export const TREATMENTS: Treatment[] = [...RAW].sort(
  (a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug)
);

export const BOOKING_URL = "https://www.vagaro.com/nugaskincareclinic";
