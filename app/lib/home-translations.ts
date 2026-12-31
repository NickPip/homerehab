import { FAQ_ITEMS_KA } from "./faq";

export const CONDITION_GROUPS = ["neuro", "surgery", "spine", "kids", "older"] as const;
export type ConditionGroup = (typeof CONDITION_GROUPS)[number];

export interface Translations {
  nav: {
    home: string;
    services: string;
    whyUs: string;
    specialist: string;
    coverage: string;
    faq: string;
    blog: string;
    contact: string;
  };
  contactChannels: {
    call: string;
  };
  conditions: {
    badge: string;
    title: string;
    subtitle: string;
    /** Section groups, in display order. Each item names its group. */
    groups: Record<ConditionGroup, string>;
    /** Link label on a card that has its own page. */
    detailLink: string;
    /** Closing block for visitors whose diagnosis isn't listed. */
    notListed: { title: string; text: string };
    items: Array<{ group: ConditionGroup; title: string; description: string }>;
  };
  methods: {
    badge: string;
    title: string;
    subtitle: string;
    items: string[];
  };
  process: {
    badge: string;
    title: string;
    subtitle: string;
    detailLink: string;
    steps: Array<{ title: string; description: string }>;
  };
  callback: {
    badge: string;
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    districtLabel: string;
    districtPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    hint: string;
    fallback: string;
    messageIntro: string;
    messageName: string;
    messagePhone: string;
    messageDistrict: string;
    messageProblem: string;
    or: string;
    nameError: string;
    phoneRequired: string;
    phoneError: string;
    sending: string;
    successTitle: string;
    successText: string;
    errorText: string;
  };
  coverage: {
    badge: string;
    title: string;
    description: string;
    districtsLabel: string;
    note: string;
  };
  faq: {
    badge: string;
    title: string;
    subtitle: string;
    items: Array<{ question: string; answer: string }>;
    cta: string;
    ctaButton: string;
  };
  hero: {
    badge: string;
    title1: string;
    title2: string;
    title3: string;
    description: string;
    imageAlt: string;
    callButton: string;
    cta: string;
    trustBadge: string;
    clients: string;
  };
  services: {
    badge: string;
    title: string;
    subtitle: string;
    /** Card link to the callback form: says where it goes, unlike a bare "Learn more". */
    requestVisit: string;
    orthopedic: {
      title: string;
      description: string;
    };
    postSurgery: {
      title: string;
      description: string;
    };
    neurological: {
      title: string;
      description: string;
    };
    manualTherapy: {
      title: string;
      description: string;
    };
    respiratory: {
      title: string;
      description: string;
    };
    seniors: {
      title: string;
      description: string;
    };
    cta: {
      title: string;
      description: string;
      button: string;
    };
  };
  specialist: {
    badge: string;
    title: string;
    subtitle: string;
    licensed: string;
    experienceLabel: string;
    patientsLabel: string;
    educationLabel: string;
    specializationsLabel: string;
    previous: string;
    next: string;
    doctor: string;
    doctors: Array<{
      name: string;
      credentials: string;
      currentRole: string;
      description: string;
      experience: string;
      patients: string;
      education: string[];
    }>;
    specializations: string[];
  };
  whyUs: {
    badge: string;
    title: string;
    subtitle: string;
    comfort: {
      title: string;
      description: string;
    };
    professionalism: {
      title: string;
      description: string;
    };
    individualApproach: {
      title: string;
      description: string;
    };
    timeSaving: {
      title: string;
      description: string;
    };
    familyEnvironment: {
      title: string;
      description: string;
    };
    transparency: {
      title: string;
      description: string;
    };
    stats: {
      patients: {
        number: string;
        label: string;
      };
      experience: {
        number: string;
        label: string;
      };
      programs: {
        number: string;
        label: string;
      };
      districts: {
        number: string;
        label: string;
      };
    };
  };
  [key: string]: any;
}

export const homeTranslations: Record<"en" | "ka", Translations> = {
  en: {
    nav: {
      home: "Home",
      services: "Services",
      whyUs: "Why Us",
      specialist: "Specialist",
      coverage: "Areas",
      faq: "FAQ",
      blog: "Blog",
      contact: "Contact",
    },
    hero: {
      badge: "Home Visits Across Tbilisi",
      title1: "Physiotherapy",
      title2: "and Rehabilitation",
      title3: "at Home in Tbilisi",
      description:
        "HomeRehab provides physiotherapy and rehabilitation at your home in Tbilisi. A specialist brings the equipment, assesses your needs, and chooses exercises suited to your condition. We agree on the time and cost before booking.",
      imageAlt: "A physical therapist helps a patient with a rehabilitation exercise at home",
      callButton: "Call",
      cta: "Get a Free Consultation",
      trustBadge: "Call out a physiotherapist to your home — anywhere in Tbilisi",
      clients: "Appointments by arrangement",
    },
    services: {
      badge: "What We Offer",
      title: "Rehabilitation and Physiotherapy Services at Home",
      subtitle:
        "The physiotherapy and rehabilitation programs we deliver at home in Tbilisi, matched to your diagnosis and needs",
      requestVisit: "Request a home visit",
      orthopedic: {
        title: "Orthopedic Rehabilitation at Home",
        description:
          "Rehabilitation for joint, spine and musculoskeletal conditions: reducing pain and recovering as much range of motion as possible.",
      },
      postSurgery: {
        title: "Post-Surgery and Injury Rehabilitation",
        description:
          "Safe, step-by-step recovery of function after surgery, fractures, or sports injuries, following an individual treatment plan.",
      },
      neurological: {
        title: "Neurological Rehabilitation",
        description:
          "Restoring movement, balance, and independence after a stroke, neurological conditions, or nervous system injury.",
      },
      manualTherapy: {
        title: "Manual Therapy",
        description:
          "Hands-on techniques to relieve muscle tension, improve joint mobility, and reduce pain.",
      },
      respiratory: {
        title: "Respiratory Rehabilitation",
        description:
          "Breathing exercises to improve lung function after prolonged illness, surgery or infection.",
      },
      seniors: {
        title: "Rehabilitation for Seniors at Home",
        description:
          "Maintaining balance, strength, and daily activity in older adults, reducing the risk of falls and supporting independent living at home.",
      },
      cta: {
        title: "Not Sure Which Program You Need?",
        description: "Call us for a free consultation and we will choose the right course together",
        button: "Call Now",
      },
    },
    specialist: {
      badge: "Our Specialists",
      title: "Physiotherapy Specialists in Tbilisi",
      subtitle:
        "Our physiotherapists and rehabilitation specialists visit patients at home across Tbilisi. They work with you on an individual plan and explain the exercises you can do between visits.",
      licensed: "HomeRehab Specialist",
      experienceLabel: "Experience",
      patientsLabel: "Patients",
      educationLabel: "Education",
      specializationsLabel: "Specializations",
      previous: "Previous",
      next: "Next",
      doctor: "Specialist",
      doctors: [
        {
          name: "Nikoloz Todua",
          credentials: "Physical Therapist and Rehabilitation Specialist",
          currentRole: "Home visits in Tbilisi",
          description:
            "Provides individual rehabilitation for orthopedic and neurological conditions and following injuries.",
          experience: "",
          patients: "",
          education: [],
        },
        {
          name: "Giorgi Paichadze",
          credentials: "Physical Therapist, Rehabilitation Specialist",
          currentRole: "Home visits in Tbilisi",
          description:
            "Assesses movement at home and selects exercises to support strength, mobility, and daily activities.",
          experience: "",
          patients: "",
          education: [],
        },
      ],
      specializations: [
        "Orthopedic Rehabilitation",
        "Trauma Rehabilitation",
        "Neurological Rehabilitation",
        "Foot and Ankle Rehabilitation",
        "Manual Therapy",
        "Musculoskeletal Disorders",
        "Respiratory Rehabilitation",
      ],
    },
    whyUs: {
      badge: "Why Choose Us",
      title: "How Home Rehabilitation Works",
      subtitle:
        "Sessions take place in a familiar setting and are planned around the patient's needs and the treating doctor's advice.",
      comfort: {
        title: "Comfort",
        description:
          "The physiotherapist brings the equipment to your home.",
      },
      professionalism: {
        title: "Assessment Before Exercise",
        description:
          "We assess movement and daily activities before selecting exercises.",
      },
      individualApproach: {
        title: "Individual Approach",
        description:
          "Treatment plan is created specifically according to your needs and doctor's prescription.",
      },
      timeSaving: {
        title: "Time Saving",
        description:
          "Forget about traffic jams and queues. The specialist comes at a convenient time for you.",
      },
      familyEnvironment: {
        title: "Family Environment",
        description:
          "A calm, familiar environment reduces stress and makes the rehabilitation process easier.",
      },
      transparency: {
        title: "Transparency",
        description:
          "Pre-agreed plan and budget, without hidden costs.",
      },
      stats: {
        patients: {
          number: "45–60",
          label: "Minutes Per Typical Visit",
        },
        experience: {
          number: "Mon–Sat",
          label: "Working Days",
        },
        programs: {
          number: "6",
          label: "Rehabilitation Programs",
        },
        districts: {
          number: "12",
          label: "Districts in Tbilisi",
        },
      },
    },
    conditions: {
      badge: "Who We Help",
      title: "Rehabilitation at Home by Diagnosis",
      subtitle:
        "The conditions our physiotherapists most often treat in patients' homes across Tbilisi.",
      groups: {
        neuro: "Neurological conditions",
        surgery: "After surgery or injury",
        spine: "Spine and joints",
        kids: "Children and teenagers",
        older: "Older people and after illness",
      },
      detailLink: "Read more",
      notListed: {
        title: "Don't see your diagnosis?",
        text: "Call us or leave your number: we'll tell you whether we can help and how the visit would work.",
      },
      items: [
        {
          group: "neuro",
          title: "Rehabilitation after a stroke",
          description:
            "Restoring movement, muscle strength, balance and self-care skills after a stroke. Agree on when to start with the treating doctor.",
        },
        {
          group: "surgery",
          title: "Rehabilitation after knee or hip replacement",
          description:
            "A staged program after joint replacement: safe loading of the operated limb, range of motion, walking retraining, and returning to everyday activity.",
        },
        {
          group: "surgery",
          title: "Rehabilitation after a hip fracture",
          description:
            "For older patients we work on rebuilding walking in stages, on safe movement around the home and on preventing falls, within the limits the treating doctor sets.",
        },
        {
          group: "surgery",
          title: "Rehabilitation after an arm or leg fracture",
          description:
            "Getting a stiff joint moving again and rebuilding strength once the cast or brace comes off, within the limits the trauma surgeon sets.",
        },
        {
          group: "surgery",
          title: "Knee injury: cruciate ligament and meniscus",
          description:
            "Rehabilitation after ACL reconstruction or meniscus surgery, or instead of surgery: swelling, knee movement, thigh strength and walking, in stages agreed with the surgeon.",
        },
        {
          group: "spine",
          title: "Spinal disc herniation and back pain",
          description:
            "Reducing pain from a herniated disc, sciatica or chronic back pain, strengthening the deep stabilising muscles, and correcting the movement patterns that may be aggravating the symptoms.",
        },
        {
          group: "spine",
          title: "Arthrosis and joint pain",
          description:
            "Managing arthrosis of the knee, hip and shoulder: exercises that ease pain, maintain joint mobility and make everyday activity easier.",
        },
        {
          group: "spine",
          title: "Shoulder pain and stiff shoulder",
          description:
            "Easing shoulder pain and getting movement back with frozen shoulder, tendon problems or after surgery, so you can raise your arm, dress and reach again.",
        },
        {
          group: "spine",
          title: "Neck pain and cervical spondylosis",
          description:
            "Easing neck pain and tension, getting the neck moving and adjusting the posture and workplace habits that keep it coming back.",
        },
        {
          group: "spine",
          title: "Back and neck pain from desk work",
          description:
            "Easing back, neck and shoulder pain from long hours at a computer or behind the wheel, setting up your workspace and short exercises for the working day.",
        },
        {
          group: "spine",
          title: "Posture problems and scoliosis in adults",
          description:
            "Corrective exercise for postural problems and scoliosis in adults, together with the daily habits that hold the correction in place.",
        },
        {
          group: "neuro",
          title: "Parkinson's disease and neurological conditions",
          description:
            "Exercise therapy for Parkinson's disease, multiple sclerosis and other neurological conditions, focused on balance, gait and preventing falls.",
        },
        {
          group: "neuro",
          title: "Multiple sclerosis",
          description:
            "Exercise for walking, balance and strength, planned around fatigue and the neurologist's advice, so energy is left for the rest of the day.",
        },
        {
          group: "kids",
          title: "Physiotherapy for babies and children at home",
          description:
            "Exercise that supports a baby's or young child's movement development: head control, rolling, sitting, crawling and first steps. Sessions are play-based and follow the paediatrician's recommendations, and we show parents how to help between visits.",
        },
        {
          group: "kids",
          title: "Flat feet in children",
          description:
            "Play-based work to strengthen the muscles of the foot and lower leg, improve balance and build a good walking habit: sensory paths, foot massage and exercises. An orthopaedist or paediatrician makes the diagnosis; we work from their recommendations.",
        },
        {
          group: "kids",
          title: "Posture and scoliosis in school-age children",
          description:
            "For children aged 6 to 17: exercise for the back and abdominal muscles, posture and body symmetry, plus the desk, school bag and screen habits that load the back. An orthopaedist makes the diagnosis; we work from their recommendations and show parents how to help.",
        },
        {
          group: "older",
          title: "Rehabilitation for older people and fall prevention",
          description:
            "Balance and leg strength exercise, safe walking at home and a check of the home for fall hazards, with family members shown how to help.",
        },
        {
          group: "older",
          title: "Breathing rehabilitation after pneumonia or a long illness",
          description:
            "Breathing exercises and a gradual return of strength and stamina after pneumonia, COVID-19, surgery or a long hospital stay, as the doctor advises.",
        },
        {
          group: "older",
          title: "Rehabilitation for bedridden patients at home",
          description:
            "Positioning, joint movement, sitting up and, where possible, standing, and teaching the family how to turn and move the patient safely.",
        },
      ],
    },
    methods: {
      badge: "Our Methods",
      title: "The Treatment Methods We Use",
      subtitle:
        "Every program combines several of these methods, chosen to fit your diagnosis and your current condition.",
      items: [
        "Therapeutic exercise and kinesiotherapy",
        "Therapeutic massage",
        "Manual therapy",
        "Myofascial release",
        "Breathing exercises",
        "Gait and balance training",
        "Kinesio taping",
        "Post-immobilization joint mobilization",
        "A home exercise program you continue between visits",
      ],
    },
    process: {
      badge: "How It Works",
      title: "Rehabilitation at Home in Four Steps",
      subtitle: "From the first call to the end of your course, this is what happens.",
      detailLink: "Read the home visit guide",
      steps: [
        {
          title: "Call and free consultation",
          description:
            "You call us and describe the problem. We tell you whether home rehabilitation is right for your case, which program fits, and what the visit will cost — before anything is booked.",
        },
        {
          title: "First visit and assessment",
          description:
            "The physiotherapist comes to you, examines your condition, measures range of motion and strength, and reviews any medical documentation and imaging you have.",
        },
        {
          title: "Your individual rehabilitation plan",
          description:
            "You receive a written plan: the goal, the number of sessions, their frequency, and the exercises you will do on your own between visits.",
        },
        {
          title: "Sessions in your own home",
          description:
            "The specialist comes at a time that suits you, brings the equipment, and adjusts the plan as you progress. You are told the cost in advance, with no hidden charges.",
        },
      ],
    },
    callback: {
      badge: "Request a Callback",
      title: "Arrange a Visit",
      subtitle:
        "Leave your name and phone number and we will call you back. Or simply call us — we answer during working hours.",
      nameLabel: "Your name",
      nameError: "Enter your name.",
      phoneRequired: "Enter your phone number.",
      phoneError: "Enter a phone number with 7 to 15 digits.",
      namePlaceholder: "e.g. Nino",
      phoneLabel: "Phone number",
      phonePlaceholder: "+995 5XX XX XX XX",
      districtLabel: "District",
      districtPlaceholder: "Choose a district",
      messageLabel: "What is the problem?",
      messagePlaceholder: "e.g. rehabilitation after a knee operation",
      submit: "Request a callback",
      sending: "Sending…",
      successTitle: "Thank you, your request has been received.",
      successText: "We will call you back during working hours, usually the same day.",
      errorText: "We could not send your request. Please send it via WhatsApp instead, it is already written for you:",
      hint: "We reply during working hours: Mon-Sat, 09:00-19:00.",
      fallback: "Open WhatsApp with my request",
      messageIntro: "Hello, I would like to arrange a physiotherapist visit at home",
      messageName: "Name",
      messagePhone: "Phone",
      messageDistrict: "District",
      messageProblem: "Problem",
      or: "or",
    },
    coverage: {
      badge: "Service Area",
      title: "Physiotherapy at Home Across Tbilisi",
      description:
        "Our physiotherapists visit patients in districts across Tbilisi. Share your district before booking so we can agree on the visit time and price.",
      districtsLabel: "Districts and neighbourhoods we cover",
      note: "For addresses outside Tbilisi, check availability by phone or WhatsApp.",
    },
    contactChannels: {
      call: "Call",
    },
    faq: {
      badge: "Frequently Asked Questions",
      title: "Home Rehabilitation: Your Questions Answered",
      subtitle:
        "The questions patients ask most often before booking their first physiotherapy session at home in Tbilisi.",
      items: [
        {
          question: "What is home rehabilitation and who is it for?",
          answer:
            "A physiotherapist visits the patient at home. This can suit people recovering from surgery, a fracture, or a stroke, and people with ongoing pain or mobility difficulties. Ask whether a home visit is appropriate for your situation.",
        },
        {
          question: "Do physiotherapists make home visits in Tbilisi?",
          answer:
            "Yes. Our physiotherapists work across every district of Tbilisi — Vake, Saburtalo, Mtatsminda, Isani, Samgori, Gldani, Nadzaladevi, Didube, Chughureti and Krtsanisi — as well as nearby settlements. Visits are scheduled at a time that suits you.",
        },
        {
          question: "How long does a rehabilitation course last?",
          answer:
            "The length of the programme depends on the diagnosis, starting condition, and goals. The physiotherapist discusses the plan after the first assessment and reviews it as you progress.",
        },
        {
          question: "How long is a single session?",
          answer:
            "A session normally runs 45-60 minutes and covers assessment, therapeutic exercise, manual therapy, and teaching you the exercises to continue on your own between visits.",
        },
        {
          question: "Do I need a doctor's referral or special equipment?",
          answer:
            "Prepare any referral, medical notes, or test results you already have. Ask when booking whether a current doctor's note is needed. The specialist brings the equipment.",
        },
        {
          question: "How do I book the first visit?",
          answer:
            "Call +995 591 31 42 22. During the free consultation we listen to your situation, choose the right program, and agree the visit time and price up front, with no hidden costs.",
        },
        {
          question: "How much does rehabilitation at home cost in Tbilisi?",
          answer:
            "A visit costs around 80 GEL on average. The price depends on the program and the district. We agree the exact cost with you during the free consultation, before the first visit is booked. There are no hidden charges: what we quote is what you pay.",
        },
        {
          question: "How do I call out a physiotherapist to my home in Tbilisi?",
          answer:
            "Call +995 591 31 42 22. Calling out a physiotherapist takes one phone call: you describe the problem, we choose the program, and we agree a time. We agree the time of the visit on the call itself, around your schedule and the specialist's.",
        },
        {
          question: "What is the difference between a physiotherapist and a rehabilitation specialist?",
          answer:
            "Both work on physical recovery. A physiotherapist focuses on movement, exercise therapy and manual techniques, while a rehabilitation specialist looks at the whole recovery plan, including how it fits with the treatment your doctor prescribed. Physiotherapy can be part of the broader rehabilitation plan.",
        },
        {
          question: "When should rehabilitation start after a stroke or an operation?",
          answer:
            "Agree on when to start with your treating doctor. The physiotherapist plans the exercises around your condition and the doctor's instructions.",
        },
        {
          question: "Do you work on Saturdays?",
          answer:
            "Yes. We work Monday to Saturday, 09:00 to 19:00, and schedule visits at a time that suits your household, including outside working hours by arrangement.",
        },
        {
          question: "Do you offer therapeutic massage at home?",
          answer:
            "Yes, therapeutic massage is one of the methods we use, but as part of a rehabilitation plan rather than on its own. Massage prepares the tissue and exercise consolidates what it achieves, which is why we use it as part of a plan.",
        },
      ],
      cta: "Still have a question? We are happy to answer it.",
      ctaButton: "Free Consultation",
    },
    footer: {
      tagline:
        "Professional home-based physical rehabilitation services. Your recovery, our commitment.",
      quickLinks: {
        title: "Quick Links",
      },
      contact: {
        title: "Contact Information",
        phoneLabel: "Phone",
        locationLabel: "Location",
        hoursLabel: "Working Hours",
        hours: "Mon - Sat: 9:00 AM - 7:00 PM",
      },
      reviewCta: "Treated by us? Leave a review on Google",
      serviceAreaTitle: "Service Area",
      serviceArea: "Tbilisi and surrounding areas",
      serviceAreaDescription:
        "We visit patients across Tbilisi. Ask about availability for addresses outside the city.",
      copyright: "© 2026 HomeRehab. All rights reserved.",
      madeBy: "Developed by",
      atomicImpact: "atomicimpact.tech",
    },
  },
  ka: {
    nav: {
      home: "მთავარი",
      services: "სერვისები",
      whyUs: "რატომ ჩვენ",
      specialist: "სპეციალისტი",
      coverage: "რაიონები",
      faq: "კითხვები",
      blog: "ბლოგი",
      contact: "კონტაქტი",
    },
    hero: {
      badge: "სერტიფიცირებული და ლიცენზირებული",
      title1: "რეაბილიტაცია",
      title2: "და ფიზიოთერაპია",
      title3: "სახლში თბილისში",
      description:
        "HomeRehab ატარებს ფიზიოთერაპიასა და რეაბილიტაციას პაციენტის სახლში, თბილისში. ვიზიტის ღირებულებასა და დროს დაჯავშნამდე შეგითანხმებთ. ახლომდებარე დასახლებისთვის დაგვიკავშირდით და გადაამოწმეთ, შესაძლებელია თუ არა ვიზიტი.",
      imageAlt: "ფიზიკური თერაპევტი ატარებს სარეაბილიტაციო ვარჯიშს პაციენტთან სახლში",
      callButton: "დარეკეთ",
      cta: "მიიღეთ უფასო კონსულტაცია",
      trustBadge: "ფიზიოთერაპევტის გამოძახება ბინაზე — თბილისის ნებისმიერ რაიონში",
      clients: "900+ პაციენტი ორივე სპეციალისტთან",
    },
    services: {
      badge: "რას გთავაზობთ",
      title: "ფიზიო თერაპია და რეაბილიტაცია ბინაზე გამოძახებით",
      subtitle:
        "პროგრამები, რომლებსაც ბინაზე გამოძახებით ვატარებთ თბილისში — თქვენი დიაგნოზისა და საჭიროებების მიხედვით",
      requestVisit: "მოითხოვეთ ვიზიტი",
      orthopedic: {
        title: "ორთოპედიული რეაბილიტაცია სახლში",
        description:
          "სახსრების, ხერხემლისა და საყრდენ-მამოძრავებელი სისტემის დაავადებების რეაბილიტაცია: ტკივილის შემცირება და მოძრაობის მოცულობის მაქსიმალური აღდგენა.",
      },
      postSurgery: {
        title: "პოსტოპერაციული და ტრავმის შემდგომი რეაბილიტაცია",
        description:
          "ოპერაციის, მოტეხილობის ან სპორტული ტრავმის შემდეგ ფუნქციის უსაფრთხო და ეტაპობრივი აღდგენა ინდივიდუალური მკურნალობის გეგმით.",
      },
      neurological: {
        title: "ნევროლოგიური რეაბილიტაცია",
        description:
          "მოძრაობის, წონასწორობისა და დამოუკიდებლობის აღდგენა ინსულტის, ნევროლოგიური დაავადებების ან ნერვული სისტემის დაზიანების შემდეგ.",
      },
      manualTherapy: {
        title: "მანუალური თერაპია",
        description:
          "ხელით ზემოქმედების მეთოდები კუნთების დაძაბულობის მოსახსნელად, სახსრების მობილობის გასაუმჯობესებლად და ტკივილის შესამცირებლად.",
      },
      respiratory: {
        title: "სუნთქვითი რეაბილიტაცია",
        description:
          "სუნთქვითი ვარჯიშები და ფილტვების ფუნქციის გაუმჯობესება ხანგრძლივი დაავადების, ოპერაციის ან ინფექციის შემდეგ.",
      },
      seniors: {
        title: "ხანდაზმულთა რეაბილიტაცია სახლში",
        description:
          "წონასწორობის, ძალისა და ყოველდღიური აქტივობის შენარჩუნება ხანდაზმულებში, დაცემის რისკის შემცირება და დამოუკიდებელი ცხოვრება სახლში.",
      },
      cta: {
        title: "არ იცით, რომელი პროგრამა გჭირდებათ?",
        description: "დაგვირეკეთ უფასო კონსულტაციისთვის და შესაფერის კურსს ერთად შევარჩევთ",
        button: "დარეკეთ",
      },
    },
    specialist: {
      badge: "ჩვენი სპეციალისტები",
      title: "ლიცენზირებული ფიზიოთერაპევტები თბილისში",
      subtitle:
        "ჩვენი გუნდი დაკომპლექტებულია ლიცენზირებული ფიზიოთერაპევტებით, რომლებიც თბილისში პაციენტებს სახლში სტუმრობენ. მიიღეთ უმაღლესი ხარისხის მომსახურება სახლიდან გაუსვლელად.",
      licensed: "ლიცენზირებული სპეციალისტი",
      experienceLabel: "გამოცდილება",
      patientsLabel: "პაციენტები",
      educationLabel: "განათლება",
      specializationsLabel: "სპეციალიზაციები",
      previous: "წინა",
      next: "შემდეგი",
      doctor: "სპეციალისტი",
      doctors: [
        {
          name: "ნიკოლოზ თოდუა",
          credentials: "ფიზიკური თერაპევტი და რეაბილიტაციის სპეციალისტი",
          currentRole: "ფიზიკური თერაპევტი Georgian Foot and Ankle Institute-ში",
          description:
            "სპეციალისტი 6+ წლიანი კლინიკური გამოცდილებით, რომელიც მტკიცებულებებზე დაფუძნებულ, პაციენტზე ორიენტირებულ მკურნალობას სთავაზობს ინდივიდუალური გეგმით. მიმართულებები: ორთოპედიული, ტრავმატოლოგიური და ნევროლოგიური რეაბილიტაცია.",
          experience: "6+ წელი",
          patients: "500+",
          education: [
            "მაგისტრის ხარისხი ფიზიკურ მედიცინასა და რეაბილიტაციაში – თბილისის სახელმწიფო სამედიცინო უნივერსიტეტი",
            "პროფესიული განვითარების მოწინავე სერტიფიკატი – პავლოვის სახელობის პირველი სახელმწიფო სამედიცინო უნივერსიტეტი, სანკტ-პეტერბურგი",
          ],
        },
        {
          name: "გიორგი პაიჭაძე",
          credentials: "ფიზიკური თერაპევტი, რეაბილიტაციის სპეციალისტი",
          currentRole: "რეაბილიტაციის სპეციალისტი შპს მედკაპიტალში",
          description:
            "სპეციალისტი 4+ წლიანი კლინიკური გამოცდილებით, რომელსაც უმუშავია რამდენიმე სარეაბილიტაციო ცენტრში, მათ შორის ვეტერანთა კლინიკასა და პედიატრიულ რეაბილიტაციაში. სთავაზობს სრულ სარეაბილიტაციო მომსახურებას მტკიცებულებებზე დაფუძნებული მეთოდებით.",
          experience: "4+ წელი",
          patients: "400+",
          education: [
            "ბაკალავრის ხარისხი ფიზიკურ მედიცინასა და რეაბილიტაციაში – თბილისის სახელმწიფო სამედიცინო უნივერსიტეტი",
            "პროფესიული განვითარების მოწინავე სერტიფიკატი – პავლოვის სახელობის პირველი სახელმწიფო სამედიცინო უნივერსიტეტი, სანკტ-პეტერბურგი",
          ],
        },
      ],
      specializations: [
        "ორთოპედიული რეაბილიტაცია",
        "ტრავმის რეაბილიტაცია",
        "ნევროლოგიური რეაბილიტაცია",
        "ტერფისა და კოჭის რეაბილიტაცია",
        "მანუალური თერაპია",
        "საყრდენ-მამოძრავებელი სისტემის დარღვევები",
        "სუნთქვითი რეაბილიტაცია",
      ],
    },
    whyUs: {
      badge: "რატომ ჩვენ",
      title: "რატომ სჯობს რეაბილიტაცია სახლში კლინიკაში ვიზიტს?",
      subtitle:
        "ჩვენ ვაერთიანებთ მტკიცებულებებზე დაფუძნებულ მედიცინასა და ინდივიდუალურ ზრუნვას, რათა თქვენი რეაბილიტაცია სახლში მშვიდ და კომფორტულ გარემოში წარიმართოს.",
      comfort: {
        title: "კომფორტი",
        description:
          "სრული სარეაბილიტაციო კურსი თქვენს სახლში, კლინიკაში ვიზიტის გარეშე.",
      },
      professionalism: {
        title: "პროფესიონალიზმი",
        description:
          "გუნდი დაკომპლექტებულია მხოლოდ ლიცენზირებული და გამოცდილი ფიზიოთერაპევტებით.",
      },
      individualApproach: {
        title: "ინდივიდუალური მიდგომა",
        description:
          "მკურნალობის გეგმა დგება კონკრეტულად თქვენი საჭიროებებისა და ექიმის დანიშნულების მიხედვით.",
      },
      timeSaving: {
        title: "დროის დაზოგვა",
        description:
          "დაივიწყეთ საცობები და რიგები. სპეციალისტი მოდის თქვენთვის მოსახერხებელ დროს.",
      },
      familyEnvironment: {
        title: "ოჯახური გარემო",
        description:
          "მშვიდი, ნაცნობი გარემო ამცირებს სტრესს და აადვილებს რეაბილიტაციის პროცესს.",
      },
      transparency: {
        title: "გამჭვირვალობა",
        description:
          "წინასწარ გაწერილი გეგმა და ბიუჯეტი, დაფარული ხარჯების გარეშე.",
      },
      stats: {
        patients: {
          number: "900+",
          label: "პაციენტი ორივე სპეციალისტთან",
        },
        experience: {
          number: "10+",
          label: "წლის ჯამური გამოცდილება",
        },
        programs: {
          number: "6",
          label: "სარეაბილიტაციო პროგრამა",
        },
        districts: {
          number: "12",
          label: "რაიონი თბილისში",
        },
      },
    },
    conditions: {
      badge: "ვის ვეხმარებით",
      title: "რეაბილიტაცია სახლში დიაგნოზის მიხედვით",
      subtitle:
        "მდგომარეობები, რომლებზეც ჩვენი ფიზიოთერაპევტები ყველაზე ხშირად მუშაობენ თბილისში პაციენტის სახლში.",
      groups: {
        neuro: "ნევროლოგიური მდგომარეობები",
        surgery: "ოპერაციისა და ტრავმის შემდეგ",
        spine: "ხერხემალი და სახსრები",
        kids: "ბავშვები და მოზარდები",
        older: "ხანდაზმულები და ავადმყოფობის შემდეგ",
      },
      detailLink: "დეტალურად",
      notListed: {
        title: "თქვენი დიაგნოზი სიაში არ არის?",
        text: "დაგვირეკეთ ან დაგვიტოვეთ ნომერი: გეტყვით, შეგვიძლია თუ არა დახმარება და როგორ იქნება ორგანიზებული ვიზიტი.",
      },
      items: [
        {
          group: "neuro",
          title: "ინსულტის შემდგომი რეაბილიტაცია სახლში",
          description:
            "მოძრაობის, კუნთების ძალის, წონასწორობისა და თვითმოვლის უნარების აღდგენა ინსულტის შემდეგ. მუშაობა ადრეულ პერიოდში იწყება და სახლში გრძელდება იმდენ ხანს, რამდენიც აღდგენას სჭირდება.",
        },
        {
          group: "surgery",
          title: "მუხლისა და მენჯ-ბარძაყის სახსრის ენდოპროთეზირების შემდგომი რეაბილიტაცია",
          description:
            "სახსრის ენდოპროთეზირების შემდეგ ეტაპობრივი პროგრამა: ოპერირებული კიდურის უსაფრთხო დატვირთვა, მოძრაობის მოცულობის აღდგენა, სიარულის ხელახალი სწავლება და ყოველდღიურ აქტივობაში დაბრუნება.",
        },
        {
          group: "surgery",
          title: "ბარძაყის ყელის მოტეხილობის შემდგომი რეაბილიტაცია",
          description:
            "ხანდაზმული პაციენტებისთვის ვმუშაობთ სიარულის ეტაპობრივ აღდგენაზე, გადაადგილების უსაფრთხოებასა და დაცემის პრევენციაზე — მკურნალი ექიმის მითითებების ფარგლებში.",
        },
        {
          group: "surgery",
          title: "ხელისა და ფეხის მოტეხილობის შემდგომი რეაბილიტაცია",
          description:
            "თაბაშირის ან ორთეზის მოხსნის შემდეგ გაშეშებული სახსრის მოძრაობისა და კუნთების ძალის აღდგენა, ტრავმატოლოგის მიერ დაშვებულ ფარგლებში.",
        },
        {
          group: "surgery",
          title: "მუხლის ტრავმა: ჯვარედინი იოგი და მენისკი",
          description:
            "რეაბილიტაცია ჯვარედინი იოგის რეკონსტრუქციის ან მენისკის ოპერაციის შემდეგ, ან ოპერაციის გარეშე: შეშუპება, მუხლის მოძრაობა, ბარძაყის ძალა და სიარული, ქირურგთან შეთანხმებული ეტაპებით.",
        },
        {
          group: "spine",
          title: "ხერხემლის თიაქარი და ზურგის ტკივილი",
          description:
            "ხერხემლის თიაქრით, რადიკულიტითა და ქრონიკული ზურგის ტკივილით გამოწვეული სიმპტომების შემცირება, ღრმა სტაბილიზატორი კუნთების გაძლიერება და იმ მოძრაობითი ჩვევების კორექცია, რომლებმაც შესაძლოა სიმპტომები გაამწვავოს.",
        },
        {
          group: "spine",
          title: "ართროზი და სახსრების ტკივილი",
          description:
            "მუხლის, მენჯ-ბარძაყისა და მხრის სახსრების ართროზის მართვა: ვარჯიშები, რომლებიც ამსუბუქებს ტკივილს, ინარჩუნებს სახსრის მოძრაობას და აადვილებს ყოველდღიურ აქტივობას.",
        },
        {
          group: "spine",
          title: "მხრის ტკივილი და მხრის სახსრის შეზღუდული მოძრაობა",
          description:
            "მხრის ტკივილის შემსუბუქება და მოძრაობის აღდგენა \"გაყინული მხრის\", მყესების დაზიანების ან ოპერაციის შემდეგ, რომ ისევ შეძლოთ ხელის აწევა და ჩაცმა.",
        },
        {
          group: "spine",
          title: "კისრის ტკივილი და კისრის ოსტეოქონდროზი",
          description:
            "კისრის ტკივილისა და დაჭიმულობის შემცირება, მოძრაობის აღდგენა და იმ ტანადობისა და სამუშაო ჩვევების კორექცია, რომლებიც ტკივილს აბრუნებს.",
        },
        {
          group: "spine",
          title: "ზურგისა და კისრის ტკივილი მჯდომარე სამუშაოს დროს",
          description:
            "კომპიუტერთან ან საჭესთან ხანგრძლივი ჯდომით გამოწვეული ზურგის, კისრისა და მხრების ტკივილის შემსუბუქება, სამუშაო ადგილის მოწყობა და მოკლე ვარჯიშები სამუშაო დღისთვის.",
        },
        {
          group: "spine",
          title: "ტანადობის დარღვევა და სკოლიოზი ზრდასრულებში",
          description:
            "მაკორექტირებელი ვარჯიშები ზრდასრულებში ტანადობის დარღვევისა და სკოლიოზის დროს, იმ ყოველდღიურ ჩვევებთან ერთად, რომლებიც შედეგს ინარჩუნებს.",
        },
        {
          group: "neuro",
          title: "პარკინსონის დაავადება და ნევროლოგიური დაავადებები",
          description:
            "სამკურნალო ვარჯიშები პარკინსონის დაავადების, გაფანტული სკლეროზისა და სხვა ნევროლოგიური მდგომარეობებისას — აქცენტით წონასწორობაზე, სიარულსა და დაცემის პრევენციაზე.",
        },
        {
          group: "neuro",
          title: "გაფანტული სკლეროზი",
          description:
            "ვარჯიშები სიარულის, წონასწორობისა და ძალისთვის, დაღლილობისა და ნევროლოგის რეკომენდაციების გათვალისწინებით, რომ დღის საქმეებისთვისაც დარჩეს ენერგია.",
        },
        {
          group: "kids",
          title: "ბავშვის ფიზიოთერაპია სახლში",
          description:
            "ვარჯიშები ჩვილებსა და პატარა ბავშვებში მოძრაობის განვითარების მხარდასაჭერად: თავის დაჭერა, გადაბრუნება, ჯდომა, ცოცვა და პირველი ნაბიჯები. ვარჯიში თამაშის ფორმით მიმდინარეობს, პედიატრის რეკომენდაციების გათვალისწინებით, და მშობელს ვასწავლით, როგორ დაეხმაროს ბავშვს სეანსებს შორის.",
        },
        {
          group: "kids",
          title: "ბრტყელტერფიანობა ბავშვებში",
          description:
            "ტერფისა და წვივის კუნთების გაძლიერება, წონასწორობის გაუმჯობესება და სწორი სიარულის ჩვევის ჩამოყალიბება თამაშის ფორმით: სენსორული ბილიკები, ტერფის მასაჟი და ვარჯიშები. დიაგნოზს ორთოპედი ან პედიატრი სვამს, ჩვენ კი მის რეკომენდაციებზე დაყრდნობით ვმუშაობთ.",
        },
        {
          group: "kids",
          title: "ტანადობა და სკოლიოზი სკოლის ასაკის ბავშვებში",
          description:
            "6-დან 17 წლამდე ბავშვებისთვის: ზურგისა და მუცლის კუნთების ვარჯიში, ტანადობა და სხეულის სიმეტრია, ასევე მერხთან ჯდომის, ზურგჩანთისა და ეკრანის ჩვევები, რომლებიც ზურგს ტვირთავს. დიაგნოზს ორთოპედი სვამს, ჩვენ კი მის რეკომენდაციებზე დაყრდნობით ვმუშაობთ და მშობელს ვასწავლით, როგორ დაეხმაროს ბავშვს.",
        },
        {
          group: "older",
          title: "ხანდაზმულთა რეაბილიტაცია და დაცემის პრევენცია",
          description:
            "წონასწორობისა და ფეხების ძალის ვარჯიშები, უსაფრთხო სიარული სახლში და სახლის შემოწმება დაცემის საფრთხეებზე. ოჯახის წევრს ვაჩვენებთ, როგორ დაეხმაროს.",
        },
        {
          group: "older",
          title: "სუნთქვითი რეაბილიტაცია პნევმონიისა და ხანგრძლივი ავადმყოფობის შემდეგ",
          description:
            "სუნთქვითი ვარჯიშები და ძალისა და გამძლეობის ეტაპობრივი აღდგენა პნევმონიის, COVID-19-ის, ოპერაციის ან ხანგრძლივი ჰოსპიტალიზაციის შემდეგ, ექიმის რეკომენდაციით.",
        },
        {
          group: "older",
          title: "წოლითი პაციენტის რეაბილიტაცია სახლში",
          description:
            "საწოლში სწორი პოზიცია, სახსრების მოძრაობა, დაჯდომა და, თუ შესაძლებელია, ადგომა. ოჯახს ვასწავლით, როგორ გადააბრუნოს და გადაიყვანოს პაციენტი უსაფრთხოდ.",
        },
      ],
    },
    methods: {
      badge: "ჩვენი მეთოდები",
      title: "მკურნალობის მეთოდები, რომლებსაც ვიყენებთ",
      subtitle:
        "თითოეული პროგრამა ამ მეთოდებიდან რამდენიმეს აერთიანებს — შერჩეულს თქვენი დიაგნოზისა და მიმდინარე მდგომარეობის მიხედვით.",
      items: [
        "კინეზითერაპია — სამკურნალო ვარჯიშები (ლფკ)",
        "სამკურნალო მასაჟი",
        "მანუალური თერაპია",
        "მიოფასციალური რელიზი",
        "სუნთქვითი ვარჯიშები",
        "სიარულისა და წონასწორობის ვარჯიში",
        "კინეზიოტეიპირება",
        "სახსრების მობილიზაცია იმობილიზაციის შემდეგ",
        "სახლში დამოუკიდებლად შესასრულებელი ვარჯიშების პროგრამა",
      ],
    },
    process: {
      badge: "როგორ ვმუშაობთ",
      title: "როგორ ხდება ფიზიოთერაპევტის ბინაზე გამოძახება — 4 ნაბიჯი",
      subtitle: "პირველი ზარიდან კურსის დასრულებამდე — აი, რა ხდება.",
      detailLink: "როგორ დავჯავშნო ფიზიოთერაპევტის ვიზიტი და რა მოვამზადო?",
      steps: [
        {
          title: "ზარი და უფასო კონსულტაცია",
          description:
            "დაგვირეკავთ და აღწერთ პრობლემას. გეტყვით, შეესაბამება თუ არა თქვენს შემთხვევას ბინაზე გამოძახება, რომელი პროგრამა გჭირდებათ და რა ეღირება ვიზიტი — ჯავშნამდე.",
        },
        {
          title: "პირველი ვიზიტი და ფიზიოთერაპევტის შეფასება",
          description:
            "ფიზიოთერაპევტი ჩამოდის თქვენთან, ათვალიერებს მდგომარეობას, ზომავს მოძრაობის მოცულობასა და კუნთების ძალას და ეცნობა თქვენს სამედიცინო დოკუმენტაციასა და კვლევებს.",
        },
        {
          title: "ინდივიდუალური სარეაბილიტაციო გეგმა",
          description:
            "მიიღებთ წერილობით გეგმას: მიზანი, სეანსების რაოდენობა და სიხშირე, ასევე ვარჯიშები, რომლებსაც ვიზიტებს შორის დამოუკიდებლად შეასრულებთ.",
        },
        {
          title: "სეანსები თქვენსავე სახლში",
          description:
            "სპეციალისტი მოდის თქვენთვის მოსახერხებელ დროს, თან მოაქვს აღჭურვილობა და გეგმას პროგრესის მიხედვით არეგულირებს. ღირებულებას წინასწარ შეგითანხმებთ, დაფარული ხარჯების გარეშე.",
        },
      ],
    },
    callback: {
      nameError: "შეიყვანეთ თქვენი სახელი.",
      phoneRequired: "შეიყვანეთ ტელეფონის ნომერი.",
      phoneError: "შეიყვანეთ ტელეფონის ნომერი 7-დან 15-მდე ციფრით.",
      badge: "გამოგვიძახეთ",
      title: "ფიზიოთერაპევტის გამოძახება ბინაზე",
      subtitle:
        "დაგვიტოვეთ სახელი და ტელეფონის ნომერი და დაგირეკავთ. ან უბრალოდ დაგვირეკეთ — სამუშაო საათებში ყოველთვის ვპასუხობთ.",
      nameLabel: "თქვენი სახელი",
      namePlaceholder: "მაგ. ნინო",
      phoneLabel: "ტელეფონის ნომერი",
      phonePlaceholder: "+995 5XX XX XX XX",
      districtLabel: "რაიონი",
      districtPlaceholder: "აირჩიეთ რაიონი",
      messageLabel: "რა პრობლემაა?",
      messagePlaceholder: "მაგ. მუხლის ოპერაციის შემდგომი რეაბილიტაცია",
      submit: "გამოძახების მოთხოვნა",
      sending: "იგზავნება…",
      successTitle: "გმადლობთ, თქვენი მოთხოვნა მიღებულია.",
      successText: "დაგირეკავთ სამუშაო საათებში, როგორც წესი, იმავე დღეს.",
      errorText: "მოთხოვნის გაგზავნა ვერ მოხერხდა. გთხოვთ, გამოგვიგზავნოთ WhatsApp-ით, შეტყობინება უკვე მზადაა:",
      hint: "ვპასუხობთ სამუშაო საათებში: ორშ-შაბ, 09:00-19:00.",
      fallback: "WhatsApp-ში გახსნა",
      messageIntro: "გამარჯობა, მინდა ფიზიოთერაპევტის სახლში გამოძახება",
      messageName: "სახელი",
      messagePhone: "ტელეფონი",
      messageDistrict: "რაიონი",
      messageProblem: "პრობლემა",
      or: "ან",
    },
    coverage: {
      badge: "სერვისის არეალი",
      title: "ფიზიოთერაპევტის გამოძახება თბილისის ყველა რაიონში",
      description:
        "ჩვენი ფიზიოთერაპევტები ბინაზე დადიან მთელ თბილისსა და მიმდებარე დასახლებებში. კლინიკამდე მისვლა და რიგში ლოდინი აღარ გჭირდებათ: სპეციალისტი აღჭურვილობით მოდის თქვენთვის შერჩეულ დროს და სეანსს თქვენსავე ბინაში ატარებს.",
      districtsLabel: "რაიონები და უბნები, სადაც ვმუშაობთ",
      note: "ქალაქგარეთ ცხოვრობთ? დაგვირეკეთ — თბილისის მიმდებარე დასახლებებსაც ვფარავთ.",
    },
    contactChannels: {
      call: "დარეკეთ",
    },
    faq: {
      badge: "ხშირად დასმული კითხვები",
      title: "რეაბილიტაცია სახლში: პასუხები თქვენს კითხვებზე",
      subtitle:
        "კითხვები, რომლებსაც პაციენტები ყველაზე ხშირად სვამენ თბილისში სახლში ფიზიოთერაპიის პირველ სეანსამდე.",
      items: FAQ_ITEMS_KA,
      cta: "კიდევ გაქვთ კითხვა? სიამოვნებით გიპასუხებთ.",
      ctaButton: "უფასო კონსულტაცია",
    },
    footer: {
      tagline:
        "ფიზიო თერაპია და რეაბილიტაცია ბინაზე გამოძახებით — ლიცენზირებული ფიზიოთერაპევტები თბილისში. თქვენი გამოჯანმრთელება, ჩვენი ვალდებულება.",
      quickLinks: {
        title: "სწრაფი ბმულები",
      },
      contact: {
        title: "კონტაქტის ინფორმაცია",
        phoneLabel: "ტელეფონი",
        locationLabel: "მდებარეობა",
        hoursLabel: "სამუშაო საათები",
        hours: "ორშ - შაბ: 09:00 - 19:00",
      },
      reviewCta: "გისარგებლიათ ჩვენი მომსახურებით? დაგვიტოვეთ შეფასება Google-ზე",
      serviceAreaTitle: "სერვისის არეალი",
      serviceArea: "თბილისი და მიმდებარე რაიონები",
      serviceAreaDescription:
        "ვმუშაობთ თბილისის ყველა რაიონში — ვაკე, საბურთალო, მთაწმინდა, ისანი, სამგორი, გლდანი, ნაძალადევი, დიდუბე, ჩუღურეთი, კრწანისი, დიდი დიღომი, ვარკეთილი — და მიმდებარე დასახლებებში.",
      copyright: "© 2026 HomeRehab. ყველა უფლება დაცულია.",
      madeBy: "ტექნიკური უზრუნველყოფა:",
      atomicImpact: "atomicimpact.tech",
    },
  },
};
