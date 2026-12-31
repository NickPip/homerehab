import type { Metadata } from "next";
import { landingPaths, siteLocales, type SiteLocale } from "./locales";
import { SITE_URL } from "./site";

type Faq = { question: string; answer: string };

type ConditionCopy = {
  /** Matches the condition's title in the homepage Conditions section, which links here. */
  conditionTitle: string;
  title: string;
  description: string;
  /** Lead paragraph under the h1. */
  focus: string;
  /** The condition itself, in plain words. */
  aboutHeading: string;
  about: readonly string[];
  /** What a physiotherapist works on at home. */
  helps: readonly string[];
  /** Why the work is done in the patient's home. */
  home: string;
  plan: string;
  /** When to see a doctor or call 112 instead. */
  caution: string;
  faq: readonly Faq[];
  /** A blog post on the same subject, linked from the page. Only for languages the post exists in. */
  article?: { slug: string; title: string };
};

/**
 * One page per condition, in every site language. The Russian and English copy translates the
 * Georgian copy and adds no claims of its own. Slugs are shared across languages, like
 * /gamodzaxeba, so equivalent pages are easy to pair for hreflang.
 *
 * Medical copy rules (see SEO.md, "Claims deliberately not made"): no recovery rates, no promised
 * session counts or timelines, no prices. Timing and load always defer to the treating doctor, and
 * every page says when to see a doctor or call 112 instead.
 */
export const rehabilitationPages = [
  {
    slug: "insultis-shemdeg",
    copy: {
      ka: {
        conditionTitle: "ინსულტის შემდგომი რეაბილიტაცია სახლში",
        title: "ინსულტის შემდეგ რეაბილიტაცია სახლში თბილისში",
        description:
          "ინსულტის შემდეგ ბინაზე რეაბილიტაცია თბილისში: სიარული, წონასწორობა, ხელის მოძრაობა და თვითმოვლა. გაიგეთ, როგორ მოემზადოთ პირველი ვიზიტისთვის.",
        focus:
          "ინსულტის შემდეგ ფიზიოთერაპევტი პაციენტთან მუშაობს მოძრაობაზე, კუნთების ძალაზე, წონასწორობასა და თვითმოვლის უნარებზე. სახლში ჩატარებული შეფასება საშუალებას აძლევს სპეციალისტს, დააკვირდეს, როგორ დგება, ჯდება და გადაადგილდება პაციენტი მისთვის ნაცნობ გარემოში.",
        aboutHeading: "რა ხდება ინსულტის შემდეგ",
        about: [
          "ინსულტი ვითარდება, როდესაც ტვინის რომელიმე ნაწილში სისხლის მიმოქცევა წყდება ან ტვინის სისხლძარღვი სკდება. იმის მიხედვით, ტვინის რომელი ნაწილი დაზიანდა, შეიძლება დასუსტდეს სხეულის ერთი მხარე, გაძნელდეს სიარული და წონასწორობის შენარჩუნება, შეიზღუდოს ხელისა და მტევნის მოძრაობა.",
          "აღდგენა ყველასთან განსხვავებულად მიმდინარეობს, ამიტომ პროგრამა პაციენტის შესაძლებლობებსა და მის მიზნებზე იგება.",
        ],
        helps: [
          "საწოლიდან ადგომა, დაჯდომა და გადაადგილება საწოლს, სკამსა და საპირფარეშოს შორის",
          "სიარული დამხმარე საშუალებით ან მის გარეშე და სახლის კიბეზე ასვლა-ჩამოსვლა",
          "წონასწორობა და დაცემის რისკის შემცირება",
          "დასუსტებული ხელისა და ფეხის მოძრაობა და ძალა",
          "თვითმოვლის უნარები, მაგალითად ჩაცმა და დაბანა",
          "ოჯახის წევრისთვის იმის ჩვენება, როგორ დაეხმაროს პაციენტს უსაფრთხოდ ვიზიტებს შორის",
        ],
        home:
          "ინსულტის შემდეგ სახლიდან გასვლა ხშირად რთულია. სახლში ფიზიოთერაპევტი ხედავს რეალურ დაბრკოლებებს: საწოლს, სააბაზანოს, ზღურბლებსა და კიბეს, და პაციენტთან ერთად ვარჯიშობს ზუსტად იქ, სადაც ეს უნარები ყოველდღიურად სჭირდება.",
        plan:
          "რეაბილიტაციის დაწყების დრო მკურნალ ექიმთან შეათანხმეთ. დატვირთვა და ვარჯიშები პაციენტის მდგომარეობასა და ექიმის მითითებებს ერგება. შეფასებას შეიძლება დაესწროს ოჯახის წევრიც, რომელიც პაციენტს ყოველდღიურად ეხმარება.",
        caution:
          "ბინაზე ფიზიოთერაპია გეგმური მომსახურებაა. თუ ინსულტის ახალი ნიშნები გამოჩნდა, მაგალითად სხეულის ერთი მხარის უეცარი სისუსტე ან დაბუჟება, სახის ასიმეტრია ან მეტყველების დარღვევა, დაუყოვნებლივ დარეკეთ 112-ზე.",
        faq: [
          {
            question: "როდის შეიძლება დაიწყოს რეაბილიტაცია სახლში ინსულტის შემდეგ?",
            answer:
              "დაწყების დრო მკურნალ ექიმთან შეათანხმეთ. ფიზიოთერაპევტი დატვირთვას პაციენტის მდგომარეობასა და ექიმის მითითებებს არგებს.",
          },
          {
            question: "შეუძლია თუ არა ოჯახის წევრს მონაწილეობა?",
            answer:
              "დიახ. ოჯახის წევრი, რომელიც პაციენტს ყოველდღიურად ეხმარება, შეიძლება დაესწროს შეფასებას და ისწავლოს, როგორ დაეხმაროს მას უსაფრთხოდ.",
          },
          {
            question: "რა მოვამზადოთ პირველი ვიზიტისთვის?",
            answer:
              "საავადმყოფოდან გაწერის ფურცელი (ეპიკრიზი) და ექიმის რეკომენდაციები, თუ გაქვთ. საჭირო აღჭურვილობას ფიზიოთერაპევტი თან მოიტანს.",
          },
        ],
      },
      ru: {
        conditionTitle: "Восстановление после инсульта",
        title: "Реабилитация после инсульта на дому в Тбилиси",
        description:
          "Реабилитация после инсульта на дому в Тбилиси: ходьба, равновесие, движения руки и самообслуживание. Узнайте, как подготовиться к первому визиту.",
        focus:
          "После инсульта физиотерапевт работает с пациентом над движениями, мышечной силой, равновесием и навыками самообслуживания. Оценка на дому позволяет специалисту увидеть, как пациент встаёт, садится и передвигается в привычной обстановке.",
        aboutHeading: "Что происходит после инсульта",
        about: [
          "Инсульт возникает, когда кровоток в части мозга прекращается или сосуд мозга разрывается. В зависимости от того, какая часть мозга пострадала, может ослабеть одна сторона тела, стать труднее ходить и держать равновесие, ограничиться движения руки и кисти.",
          "Восстановление у всех проходит по-разному, поэтому программу строят вокруг возможностей и целей самого пациента.",
        ],
        helps: [
          "Вставание с кровати, пересаживание между кроватью, стулом и туалетом",
          "Ходьба с опорой или без неё, подъём и спуск по лестнице дома",
          "Равновесие и снижение риска падений",
          "Движения и сила в ослабленных руке и ноге",
          "Самообслуживание, например одевание и умывание",
          "Обучение родственников безопасной помощи пациенту между визитами",
        ],
        home:
          "После инсульта выйти из дома часто трудно. Дома физиотерапевт видит реальные препятствия: кровать, ванную, пороги и лестницу, и занимается с пациентом именно там, где эти навыки нужны каждый день.",
        plan:
          "Время начала реабилитации согласуйте с лечащим врачом. Нагрузку и упражнения подбирают с учётом состояния пациента и указаний врача. На оценке может присутствовать член семьи, который ежедневно помогает пациенту.",
        caution:
          "Физиотерапия на дому является плановой услугой. Если появились новые признаки инсульта, например внезапная слабость или онемение одной стороны тела, асимметрия лица или нарушение речи, сразу звоните 112.",
        faq: [
          {
            question: "Когда можно начать реабилитацию на дому после инсульта?",
            answer:
              "Время начала согласуйте с лечащим врачом. Физиотерапевт подбирает нагрузку с учётом состояния пациента и указаний врача.",
          },
          {
            question: "Может ли участвовать член семьи?",
            answer:
              "Да. Родственник, который ежедневно помогает пациенту, может присутствовать на оценке и научиться безопасно ему помогать.",
          },
          {
            question: "Что подготовить к первому визиту?",
            answer:
              "Выписку из больницы и рекомендации врача, если они есть. Необходимое оборудование физиотерапевт привезёт с собой.",
          },
        ],
      },
      en: {
        conditionTitle: "Rehabilitation after a stroke",
        title: "Rehabilitation at Home after a Stroke in Tbilisi",
        description:
          "Home rehabilitation after a stroke in Tbilisi: walking, balance, arm movement and self-care. Learn how to prepare for the first visit.",
        focus:
          "After a stroke, the physiotherapist works with the patient on movement, muscle strength, balance and self-care skills. Assessing the patient at home lets the specialist see how they stand up, sit down and move around in familiar surroundings.",
        aboutHeading: "What happens after a stroke",
        about: [
          "A stroke happens when blood flow to part of the brain stops or a blood vessel in the brain bursts. Depending on which part of the brain is affected, one side of the body can weaken, walking and keeping balance can get harder, and the arm and hand may move less.",
          "Recovery is different for everyone, so the programme is built around the patient's own abilities and goals.",
        ],
        helps: [
          "Getting up from bed and moving between the bed, a chair and the toilet",
          "Walking with or without a walking aid, and the stairs at home",
          "Balance and lowering the risk of falls",
          "Movement and strength in the weaker arm and leg",
          "Self-care, such as dressing and washing",
          "Showing family members how to help the patient safely between visits",
        ],
        home:
          "Leaving the house is often hard after a stroke. At home the physiotherapist sees the real obstacles, such as the bed, the bathroom, doorsteps and stairs, and practises with the patient exactly where they need these skills every day.",
        plan:
          "Agree with the treating doctor on when to start rehabilitation. The load and exercises are adapted to the patient's condition and the doctor's instructions. A family member who helps the patient day to day can also attend the assessment.",
        caution:
          "Home physiotherapy is scheduled care. If new signs of a stroke appear, such as sudden weakness or numbness on one side of the body, a drooping face or trouble speaking, call 112 straight away.",
        faq: [
          {
            question: "When can rehabilitation at home start after a stroke?",
            answer:
              "Agree on the timing with the treating doctor. The physiotherapist adapts the load to the patient's condition and the doctor's instructions.",
          },
          {
            question: "Can a family member take part?",
            answer:
              "Yes. A family member who helps the patient day to day can attend the assessment and learn how to help them safely.",
          },
          {
            question: "What should we have ready for the first visit?",
            answer:
              "The hospital discharge summary and the doctor's recommendations, if you have them. The physiotherapist brings the equipment needed.",
          },
        ],
      },
    },
  },
  {
    slug: "endoprotezirebis-shemdeg",
    copy: {
      ka: {
        conditionTitle: "მუხლისა და მენჯ-ბარძაყის სახსრის ენდოპროთეზირების შემდგომი რეაბილიტაცია",
        title: "მუხლის ან მენჯის ენდოპროთეზირების შემდეგ რეაბილიტაცია სახლში",
        description:
          "მუხლის ან მენჯ-ბარძაყის სახსრის ენდოპროთეზირების შემდეგ რეაბილიტაცია თბილისში, პაციენტის სახლში: სიარული, კიბე, ვარჯიშები და პირველი ვიზიტის პირობები.",
        focus:
          "მუხლის ან მენჯ-ბარძაყის სახსრის ენდოპროთეზირების შემდეგ პროგრამა შეიძლება მოიცავდეს ოპერირებული კიდურის ეტაპობრივ დატვირთვას, სახსრის მოძრაობაზე მუშაობას და სიარულის ხელახლა სწავლას. მიზანია ყოველდღიურ აქტივობებში ეტაპობრივი დაბრუნება.",
        aboutHeading: "რა არის ენდოპროთეზირება",
        about: [
          "ენდოპროთეზირებისას დაზიანებულ მუხლის ან მენჯ-ბარძაყის სახსარს ხელოვნური სახსრით ცვლიან. ოპერაციას ყველაზე ხშირად შორსწასული ართროზის დროს აკეთებენ, როდესაც ტკივილი და სიხისტე სიარულს აძნელებს.",
          "ოპერაციის შემდეგ ახალ სახსარს ეტაპობრივი მოძრაობა და დატვირთვა სჭირდება, რომ ფეხი გაძლიერდეს და სიარული მყარი გახდეს. რამდენად შეიძლება ფეხის დატვირთვა და რომელი მოძრაობებისგან უნდა შეიკავოთ თავი, ქირურგი განსაზღვრავს.",
        ],
        helps: [
          "მუხლის მოხრა და გაშლა ან მენჯის მოძრაობა ქირურგის მიერ დაშვებულ ფარგლებში",
          "ბარძაყისა და მენჯის კუნთების გაძლიერება",
          "სიარული ვოკერით (ჩოჩიალათი) ან ყავარჯნებით და ექიმის თანხმობით ხელჯოხზე გადასვლა",
          "საწოლიდან ადგომა, სკამზე და უნიტაზზე დაჯდომა და ადგომა",
          "სახლის კიბეზე უსაფრთხოდ ასვლა-ჩამოსვლა",
          "ვარჯიშები, რომლებსაც ვიზიტებს შორის დამოუკიდებლად გააგრძელებთ",
        ],
        home:
          "ოპერაციიდან პირველ კვირებში კლინიკამდე მისვლა ყველაზე რთულია. სახლში ფიზიოთერაპევტი პაციენტთან ერთად ვარჯიშობს სიარულში, კიბეზე და საწოლიდან ადგომაში იქ, სადაც ამას ყოველდღიურად აკეთებს, და ყურადღებას აქცევს იმას, რამაც შეიძლება დაცემა გამოიწვიოს.",
        plan:
          "პირველ ვიზიტზე ფიზიოთერაპევტი აფასებს მოძრაობას და ეცნობა ექიმის რეკომენდაციებს. დატვირთვის ტემპი ინდივიდუალურია და უნდა შეესაბამებოდეს მკურნალი ექიმის მითითებებს.",
        caution:
          "მკერდის ტკივილის, სუნთქვის გაძნელების ან ერთი წვივის უეცარი შეშუპებისას დარეკეთ 112-ზე. თუ ჭრილობა გაწითლდა ან გაცხელდა, ან სიცხე მოგეცათ, მიმართეთ ქირურგს.",
        faq: [
          {
            question: "როდის იწყება რეაბილიტაცია სახლში ოპერაციის შემდეგ?",
            answer:
              "ჩვეულებრივ საავადმყოფოდან გაწერის შემდეგ, ქირურგის მითითებების მიხედვით. პირველ ვიზიტზე ფიზიოთერაპევტი ეცნობა ამ მითითებებს და აფასებს მოძრაობას.",
          },
          {
            question: "რამდენ ხანს გრძელდება რეაბილიტაცია?",
            answer:
              "ეს ინდივიდუალურია და დამოკიდებულია ოპერაციაზე, პაციენტის მდგომარეობასა და ქირურგის გეგმაზე. ფიზიოთერაპევტი ყოველ ეტაპზე აფასებს პროგრესს და ვარჯიშებს ცვლის.",
          },
          {
            question: "შემიძლია ვარჯიშები დამოუკიდებლად გავაკეთო?",
            answer:
              "დიახ. ფიზიოთერაპევტი გაჩვენებთ ვარჯიშებს, რომლებიც ვიზიტებს შორის უნდა გააგრძელოთ, და პროგრესთან ერთად ცვლის მათ.",
          },
        ],
      },
      ru: {
        conditionTitle: "После замены коленного или тазобедренного сустава",
        title: "Реабилитация после эндопротезирования колена или тазобедренного сустава на дому",
        description:
          "Реабилитация после эндопротезирования коленного или тазобедренного сустава в Тбилиси, у пациента дома: ходьба, лестница, упражнения и первый визит.",
        focus:
          "После эндопротезирования коленного или тазобедренного сустава программа может включать постепенную нагрузку на оперированную ногу, работу над движениями в суставе и повторное обучение ходьбе. Цель: постепенное возвращение к повседневной активности.",
        aboutHeading: "Что такое эндопротезирование",
        about: [
          "При эндопротезировании повреждённый коленный или тазобедренный сустав заменяют искусственным. Чаще всего операцию делают при выраженном артрозе, когда боль и скованность мешают ходить.",
          "После операции новый сустав нужно постепенно разрабатывать и нагружать, чтобы нога окрепла, а ходьба стала увереннее. Какую нагрузку можно давать на ногу и каких движений пока избегать, определяет хирург.",
        ],
        helps: [
          "Сгибание и разгибание колена или движения в тазобедренном суставе в пределах, разрешённых хирургом",
          "Укрепление мышц бедра и таза",
          "Ходьба с ходунками или костылями и переход на трость, когда разрешит врач",
          "Вставание с кровати, посадка на стул и унитаз",
          "Безопасный подъём и спуск по лестнице дома",
          "Упражнения, которые вы продолжаете самостоятельно между визитами",
        ],
        home:
          "В первые недели после операции добираться до клиники труднее всего. Дома физиотерапевт отрабатывает с пациентом ходьбу, лестницу и вставание с кровати там, где он делает это каждый день, и обращает внимание на то, что может привести к падению.",
        plan:
          "На первом визите физиотерапевт оценивает движения и знакомится с рекомендациями врача. Темп увеличения нагрузки индивидуален и должен соответствовать указаниям лечащего врача.",
        caution:
          "При боли в груди, одышке или внезапном отёке одной голени звоните 112. Если рана покраснела или стала горячей или поднялась температура, обратитесь к хирургу.",
        faq: [
          {
            question: "Когда начинается реабилитация на дому после операции?",
            answer:
              "Обычно после выписки из больницы, по указаниям хирурга. На первом визите физиотерапевт знакомится с ними и оценивает движения.",
          },
          {
            question: "Сколько длится реабилитация?",
            answer:
              "Это индивидуально и зависит от операции, состояния пациента и плана хирурга. Физиотерапевт оценивает прогресс на каждом этапе и меняет упражнения.",
          },
          {
            question: "Можно ли делать упражнения самостоятельно?",
            answer:
              "Да. Физиотерапевт покажет упражнения, которые нужно продолжать между визитами, и будет менять их по мере прогресса.",
          },
        ],
      },
      en: {
        conditionTitle: "Rehabilitation after knee or hip replacement",
        title: "Rehabilitation at Home after Knee or Hip Replacement in Tbilisi",
        description:
          "Rehabilitation after knee or hip replacement in Tbilisi, in the patient's home: walking, stairs, exercises and what the first visit involves.",
        focus:
          "After knee or hip replacement, the programme may include gradually loading the operated leg, working on joint movement and relearning to walk. The aim is a gradual return to everyday activities.",
        aboutHeading: "What joint replacement is",
        about: [
          "In a joint replacement, a damaged knee or hip joint is replaced with an artificial one. It is most often done for advanced arthrosis, when pain and stiffness make walking hard.",
          "After the operation the new joint needs to be moved and loaded step by step, so the leg gets stronger and walking becomes steadier. The surgeon decides how much weight the leg can take and which movements to avoid for now.",
        ],
        helps: [
          "Bending and straightening the knee, or hip movement, within the limits the surgeon allows",
          "Strengthening the thigh and hip muscles",
          "Walking with a walker or crutches, and moving on to a cane when the doctor allows",
          "Getting up from bed and sitting down on and getting up from a chair or the toilet",
          "Using the stairs at home safely",
          "Exercises you keep doing on your own between visits",
        ],
        home:
          "The first weeks after surgery are when getting to a clinic is hardest. At home the physiotherapist practises walking, the stairs and getting up from bed with the patient in the place where they do it every day, and looks out for things that could cause a fall.",
        plan:
          "At the first visit the physiotherapist assesses movement and reviews the doctor's recommendations. The pace of loading is individual and should follow the treating doctor's instructions.",
        caution:
          "Call 112 for chest pain, shortness of breath or sudden swelling in one lower leg. If the wound turns red or hot, or you develop a fever, contact the surgeon.",
        faq: [
          {
            question: "When does rehabilitation at home start after surgery?",
            answer:
              "Usually after discharge from hospital, following the surgeon's instructions. At the first visit the physiotherapist reviews those instructions and assesses movement.",
          },
          {
            question: "How long does rehabilitation take?",
            answer:
              "It is individual and depends on the operation, the patient's condition and the surgeon's plan. The physiotherapist reviews progress at each stage and adjusts the exercises.",
          },
          {
            question: "Can I do the exercises on my own?",
            answer:
              "Yes. The physiotherapist shows you exercises to continue between visits and changes them as you progress.",
          },
        ],
      },
    },
  },
  {
    slug: "bardzaqis-qelis-motekhiloba",
    copy: {
      ka: {
        conditionTitle: "ბარძაყის ყელის მოტეხილობის შემდგომი რეაბილიტაცია",
        title: "ბარძაყის ყელის მოტეხილობის შემდეგ რეაბილიტაცია სახლში, თბილისში",
        description:
          "ბარძაყის ყელის მოტეხილობის შემდეგ რეაბილიტაცია ბინაზე, თბილისში: საწოლიდან ადგომა, სიარული, წონასწორობა და ხელახალი დაცემის პრევენცია.",
        focus:
          "ბარძაყის ყელის მოტეხილობის შემდეგ ფიზიოთერაპევტი პაციენტთან მუშაობს საწოლიდან ადგომაზე, სიარულის ეტაპობრივ აღდგენასა და სახლში უსაფრთხო გადაადგილებაზე. დიდი ყურადღება ეთმობა წონასწორობას და ხელახალი დაცემის თავიდან აცილებას.",
        aboutHeading: "რა არის ბარძაყის ყელის მოტეხილობა",
        about: [
          "ბარძაყის ყელი ბარძაყის ძვლის ზედა ნაწილია, მენჯ-ბარძაყის სახსართან ახლოს. ეს მოტეხილობა ყველაზე ხშირად ხანდაზმულ ასაკში, დაცემის შემდეგ ხდება, განსაკუთრებით მაშინ, როცა ძვლები ოსტეოპოროზის გამო დასუსტებულია.",
          "მკურნალობა ჩვეულებრივ ოპერაციულია: ქირურგი ძვალს ხრახნებით ან ფირფიტით აფიქსირებს, ან სახსრის ნაწილს ან მთლიან სახსარს ენდოპროთეზით ცვლის. რამდენად შეიძლება ფეხის დატვირთვა და რომელი მოძრაობებისგან უნდა შეიკავოთ თავი, ქირურგი განსაზღვრავს.",
        ],
        helps: [
          "საწოლიდან ადგომა, სკამზე და უნიტაზზე დაჯდომა და ადგომა",
          "სიარული ვოკერით (ჩოჩიალათი) ან ყავარჯნებით და ექიმის თანხმობით ხელჯოხზე გადასვლა",
          "ბარძაყისა და მენჯის კუნთების გაძლიერება ქირურგის მიერ დაშვებულ ფარგლებში",
          "წონასწორობა და ხელახალი დაცემის რისკის შემცირება",
          "სახლის კიბეზე უსაფრთხოდ ასვლა-ჩამოსვლა",
          "სახლის შემოწმება დაცემის საფრთხეებზე: ხალიჩები, სადენები, განათება და სააბაზანო",
          "ოჯახის წევრისთვის იმის ჩვენება, როგორ დაეხმაროს პაციენტს უსაფრთხოდ",
        ],
        home:
          "მოტეხილობის შემდეგ ხანდაზმული პაციენტისთვის კლინიკამდე მისვლა ხშირად რთული და სარისკოა. სახლში ფიზიოთერაპევტი ხედავს, სად შეიძლება პაციენტი წაიქცეს, მაგალითად ხალიჩაზე, ზღურბლთან ან სააბაზანოში, და სიარულს სწორედ იმ გზაზე ავარჯიშებს, რომელსაც პაციენტი ყოველდღიურად გადის.",
        plan:
          "რეაბილიტაციის დაწყების დრო და დასაშვები დატვირთვა ქირურგთან ან მკურნალ ექიმთან შეათანხმეთ. პირველ ვიზიტზე ფიზიოთერაპევტი ეცნობა გაწერის ფურცელს (ეპიკრიზს), აფასებს მოძრაობასა და წონასწორობას და ვარჯიშებს პაციენტის მდგომარეობას არგებს. შეფასებას შეიძლება დაესწროს ოჯახის წევრიც.",
        caution:
          "მკერდის ტკივილის, სუნთქვის გაძნელების ან ერთი წვივის უეცარი შეშუპებისას დარეკეთ 112-ზე. თუ პაციენტი ხელახლა დაეცა და ფეხზე ვეღარ დგება ან ძლიერი ტკივილი აქვს, ასევე დარეკეთ 112-ზე. თუ ჭრილობა გაწითლდა ან გაცხელდა, ან სიცხე მისცა, მიმართეთ ქირურგს.",
        faq: [
          {
            question: "როდის შეიძლება დაიწყოს რეაბილიტაცია სახლში ოპერაციის შემდეგ?",
            answer:
              "ჩვეულებრივ საავადმყოფოდან გაწერის შემდეგ, ქირურგის მითითებების მიხედვით. პირველ ვიზიტზე ფიზიოთერაპევტი ეცნობა ამ მითითებებს და აფასებს, რა შეუძლია პაციენტს ამ ეტაპზე.",
          },
          {
            question: "როგორ ავიცილოთ თავიდან ხელახალი დაცემა?",
            answer:
              "ფიზიოთერაპევტი ავარჯიშებს წონასწორობასა და ფეხის ძალას და სახლში ეძებს დაცემის საფრთხეებს: მოცურებად ხალიჩებს, სადენებს, ცუდ განათებას. ის გირჩევთ, სად შეიძლება გამოგადგეთ სახელური ან სხვა დამხმარე საშუალება.",
          },
          {
            question: "რით განსხვავდება ეს ენდოპროთეზირების შემდგომი რეაბილიტაციისგან?",
            answer:
              "თუ ოპერაციისას სახსრის ნაწილი ან მთლიანი სახსარი შეცვალეს, ბევრი ვარჯიში მსგავსია. განსხვავება ხშირად თავად პაციენტშია: მოტეხილობა მოულოდნელად, დაცემის შემდეგ ხდება, ამიტომ მეტი ყურადღება ეთმობა წონასწორობას და ხელახლა დაცემის შიშს. გეგმას ყოველთვის ქირურგის მითითებები განსაზღვრავს.",
          },
        ],
      },
      ru: {
        conditionTitle: "После перелома шейки бедра",
        title: "Реабилитация после перелома шейки бедра на дому в Тбилиси",
        description:
          "Реабилитация после перелома шейки бедра на дому в Тбилиси: вставание с кровати, ходьба, равновесие и профилактика повторного падения.",
        focus:
          "После перелома шейки бедра физиотерапевт работает с пациентом над вставанием с кровати, постепенным восстановлением ходьбы и безопасным передвижением по дому. Особое внимание уделяется равновесию и профилактике повторного падения.",
        aboutHeading: "Что такое перелом шейки бедра",
        about: [
          "Шейка бедра находится в верхней части бедренной кости, рядом с тазобедренным суставом. Такой перелом чаще всего случается в пожилом возрасте после падения, особенно когда кости ослаблены остеопорозом.",
          "Лечение обычно хирургическое: хирург фиксирует кость винтами или пластиной либо заменяет часть сустава или весь сустав эндопротезом. Какую нагрузку можно давать на ногу и каких движений пока избегать, определяет хирург.",
        ],
        helps: [
          "Вставание с кровати, посадка на стул и унитаз и вставание с них",
          "Ходьба с ходунками или костылями и переход на трость, когда разрешит врач",
          "Укрепление мышц бедра и таза в пределах, разрешённых хирургом",
          "Равновесие и снижение риска повторного падения",
          "Безопасный подъём и спуск по лестнице дома",
          "Проверка дома на опасности падения: ковры, провода, освещение и ванная",
          "Обучение родственников безопасной помощи пациенту",
        ],
        home:
          "После перелома пожилому пациенту часто трудно и рискованно добираться до клиники. Дома физиотерапевт видит, где пациент может упасть, например на ковре, у порога или в ванной, и отрабатывает ходьбу именно там, где пациент ходит каждый день.",
        plan:
          "Время начала реабилитации и допустимую нагрузку согласуйте с хирургом или лечащим врачом. На первом визите физиотерапевт знакомится с выпиской, оценивает движения и равновесие и подбирает упражнения с учётом состояния пациента. На оценке может присутствовать член семьи.",
        caution:
          "При боли в груди, одышке или внезапном отёке одной голени звоните 112. Если пациент снова упал и не может встать на ногу или чувствует сильную боль, тоже звоните 112. Если рана покраснела или стала горячей или поднялась температура, обратитесь к хирургу.",
        faq: [
          {
            question: "Когда можно начать реабилитацию на дому после операции?",
            answer:
              "Обычно после выписки из больницы, по указаниям хирурга. На первом визите физиотерапевт знакомится с ними и оценивает, что пациент может делать на этом этапе.",
          },
          {
            question: "Как избежать повторного падения?",
            answer:
              "Физиотерапевт тренирует равновесие и силу ног и ищет дома то, обо что можно споткнуться: скользкие коврики, провода, плохое освещение. Он подскажет, где пригодится поручень или другое вспомогательное средство.",
          },
          {
            question: "Чем это отличается от реабилитации после эндопротезирования?",
            answer:
              "Если во время операции заменили часть сустава или весь сустав, многие упражнения похожи. Разница часто в самом пациенте: перелом случается внезапно, после падения, поэтому больше внимания уделяют равновесию и страху упасть снова. План всегда определяют указания хирурга.",
          },
        ],
      },
      en: {
        conditionTitle: "Rehabilitation after a hip fracture",
        title: "Rehabilitation at Home after a Hip Fracture in Tbilisi",
        description:
          "Home rehabilitation after a hip fracture in Tbilisi: getting out of bed, walking, balance and preventing another fall. What to know before the first visit.",
        focus:
          "After a hip fracture, the physiotherapist works with the patient on getting out of bed, rebuilding walking step by step and moving around the home safely. Balance and preventing another fall get particular attention.",
        aboutHeading: "What a hip fracture is",
        about: [
          "A hip fracture is a break at the top of the thigh bone, close to the hip joint, most often in the part called the femoral neck. It mostly happens to older people after a fall, especially when osteoporosis has weakened the bones.",
          "Treatment is usually an operation: the surgeon fixes the bone with screws or a plate, or replaces part or all of the joint. The surgeon decides how much weight the leg can take and which movements to avoid for now.",
        ],
        helps: [
          "Getting out of bed, and sitting down on and standing up from a chair and the toilet",
          "Walking with a walker or crutches, and moving on to a cane when the doctor allows",
          "Strengthening the thigh and hip muscles within the limits the surgeon allows",
          "Balance and lowering the risk of another fall",
          "Using the stairs at home safely",
          "Checking the home for fall hazards: rugs, cables, lighting and the bathroom",
          "Showing family members how to help the patient safely",
        ],
        home:
          "After a fracture, getting to a clinic is often hard and risky for an older patient. At home the physiotherapist sees where the patient could fall, such as a rug, a doorstep or the bathroom, and practises walking on the very routes the patient takes every day.",
        plan:
          "Agree with the surgeon or treating doctor on when to start and how much load is allowed. At the first visit the physiotherapist reads the discharge summary, assesses movement and balance, and adapts the exercises to the patient's condition. A family member can also attend the assessment.",
        caution:
          "Call 112 for chest pain, shortness of breath or sudden swelling in one calf. Call 112 too if the patient falls again and can't stand on the leg or is in severe pain. If the wound turns red or hot, or a fever starts, contact the surgeon.",
        faq: [
          {
            question: "When can rehabilitation at home start after the operation?",
            answer:
              "Usually after discharge from hospital, following the surgeon's instructions. At the first visit the physiotherapist reads these instructions and assesses what the patient can do at this stage.",
          },
          {
            question: "How can we prevent another fall?",
            answer:
              "The physiotherapist trains balance and leg strength and looks around the home for things to trip on, such as loose rugs, cables and poor lighting. They suggest where a grab rail or another aid could help.",
          },
          {
            question: "How is this different from rehabilitation after a hip replacement?",
            answer:
              "If part or all of the joint was replaced during the operation, many exercises are similar. The difference is often the patient: the fracture happens suddenly, after a fall, so balance and the fear of falling again get more attention. The surgeon's instructions always set the plan.",
          },
        ],
      },
    },
  },
  {
    slug: "zurgis-tkivili",
    copy: {
      ka: {
        conditionTitle: "ხერხემლის თიაქარი და ზურგის ტკივილი",
        title: "ზურგის ტკივილი და ხერხემლის თიაქარი: ფიზიოთერაპია სახლში, თბილისში",
        description:
          "ზურგის ტკივილი, ხერხემლის თიაქარი ან რადიკულიტი: როგორ ეხმარება ფიზიოთერაპია ბინაზე, თბილისში, და როდის მიმართოთ ექიმს სასწრაფოდ.",
        focus:
          "ზურგის ტკივილის, ხერხემლის თიაქრისა და რადიკულიტის დროს ფიზიოთერაპევტი პაციენტთან მუშაობს მოძრაობის აღდგენაზე, ღრმა სტაბილიზატორი კუნთების გაძლიერებაზე და იმ ყოველდღიურ მოძრაობებზე, რომლებიც ტკივილს აძლიერებს. სახლში ის ხედავს, როგორ ჯდება, წევს და ტვირთს იღებს პაციენტი.",
        aboutHeading: "რატომ სტკივა ზურგი",
        about: [
          "ზურგის ტკივილი ძალიან გავრცელებულია და ხშირად კუნთებს, იოგებსა და ხერხემლის სახსრებს უკავშირდება. ხერხემლის თიაქრის დროს მალთაშუა დისკის ნაწილი გამოიწევა და შეიძლება ნერვს შეეხოს. მაშინ ტკივილი, დაბუჟება ან ჩხვლეტა ფეხში ან ხელში ვრცელდება. ამას ხშირად რადიკულიტს უწოდებენ.",
          "ბევრ შემთხვევაში ზურგის ტკივილი თანდათან მსუბუქდება. თუ ტკივილი დიდხანს გრძელდება, მეორდება ან ფეხში ვრცელდება, მიზეზს ექიმი ადგენს და ის წყვეტს, საჭიროა თუ არა გამოკვლევა, მაგალითად მაგნიტურ-რეზონანსული ტომოგრაფია (MRT).",
        ],
        helps: [
          "ტკივილის შემსუბუქება ვარჯიშებითა და მანუალური ტექნიკებით",
          "ხერხემლის მოძრაობის აღდგენა",
          "მუცლისა და ზურგის ღრმა სტაბილიზატორი კუნთების გაძლიერება",
          "სწორი ჯდომა, დგომა და ტვირთის აწევა ყოველდღიურ ცხოვრებაში",
          "იმ მოძრაობებისა და პოზების გამოვლენა, რომლებიც სიმპტომებს აძლიერებს",
          "ვარჯიშები, რომლებსაც ვიზიტებს შორის დამოუკიდებლად გააგრძელებთ",
        ],
        home:
          "მწვავე ტკივილის დროს მანქანაში ჯდომა და კლინიკამდე მისვლა ხშირად თავისთავად ძნელია. სახლში ფიზიოთერაპევტი ხედავს თქვენს საწოლს, სკამსა და სამუშაო ადგილს და გაჩვენებთ, როგორ შეცვალოთ ის ჩვევები, რომლებიც ტკივილს აძლიერებს, იქვე, სადაც მათ ყოველდღიურად იმეორებთ.",
        plan:
          "პირველ ვიზიტზე ფიზიოთერაპევტი გეკითხებათ ტკივილის შესახებ, აფასებს მოძრაობას და ეცნობა ექიმის დასკვნასა და გამოკვლევის შედეგებს, თუ გაქვთ. ვარჯიშები და დატვირთვა თქვენს მდგომარეობას ერგება, ოპერაციის შემდეგ კი ქირურგის მითითებებს.",
        caution:
          "თუ საზარდულის ან შორისის არეში დაბუჟება იგრძენით, შარდის ან განავლის შეკავება გაგიძნელდათ, ან ფეხის სისუსტე სწრაფად მატულობს, დაუყოვნებლივ დარეკეთ 112-ზე. ვარჯიშების დაწყებამდე ექიმს მიმართეთ, თუ ტკივილი დაცემის ან ტრავმის შემდეგ დაიწყო, მას სიცხე ან აუხსნელი წონის კლება ახლავს, ან ღამით, მოსვენებულ მდგომარეობაშიც ძლიერდება.",
        faq: [
          {
            question: "საჭიროა თუ არა წინასწარ MRT ან ექიმის დასკვნა?",
            answer:
              "თუ გაქვთ გამოკვლევის შედეგები ან ექიმის დასკვნა, მოამზადეთ ისინი ვიზიტისთვის. თუ ექიმთან ჯერ არ ყოფილხართ, დარეკვისას აღგვიწერეთ ტკივილი. თუ რამე მიუთითებს, რომ ჯერ ექიმთან უნდა მიხვიდეთ, ამას გეტყვით.",
          },
          {
            question: "ჯობია თუ არა ტკივილის დროს წოლა?",
            answer:
              "ზურგის ტკივილის დროს ხანგრძლივი წოლა ჩვეულებრივ რეკომენდებული არ არის: ექიმები უფრო ხშირად გირჩევენ, ტკივილის ფარგლებში ზომიერად აქტიური დარჩეთ. ფიზიოთერაპევტი გაჩვენებთ, რომელი მოძრაობებია თქვენთვის უსაფრთხო. გაითვალისწინეთ თქვენი ექიმის რჩევაც.",
          },
          {
            question: "რა მეთოდები გამოიყენება?",
            answer:
              "სპეციალისტი მეთოდებს შეფასების შემდეგ არჩევს. პროგრამა შეიძლება აერთიანებდეს სამკურნალო ვარჯიშებს, მანუალურ ტექნიკებს, სამკურნალო მასაჟსა და კინეზიოტეიპირებას, ასევე ვარჯიშებს, რომლებსაც ვიზიტებს შორის გააკეთებთ.",
          },
        ],
      },
      ru: {
        conditionTitle: "Грыжа диска и боль в спине",
        title: "Боль в спине и грыжа диска: физиотерапия на дому в Тбилиси",
        description:
          "Боль в спине, грыжа диска или радикулит: как помогает физиотерапия на дому в Тбилиси и когда срочно обращаться к врачу.",
        focus:
          "При боли в спине, грыже диска и радикулите физиотерапевт работает с пациентом над восстановлением подвижности, укреплением глубоких мышц-стабилизаторов и теми повседневными движениями, которые усиливают боль. Дома он видит, как пациент сидит, лежит и поднимает тяжести.",
        aboutHeading: "Почему болит спина",
        about: [
          "Боль в спине встречается очень часто и обычно связана с мышцами, связками и суставами позвоночника. При грыже диска часть межпозвонкового диска выпячивается и может задевать нерв. Тогда боль, онемение или покалывание отдают в ногу или руку. Это часто называют радикулитом.",
          "Во многих случаях боль в спине постепенно стихает. Если боль длится долго, возвращается или отдаёт в ногу, причину устанавливает врач, и он решает, нужно ли обследование, например МРТ.",
        ],
        helps: [
          "Облегчение боли с помощью упражнений и мануальных техник",
          "Восстановление подвижности позвоночника",
          "Укрепление глубоких мышц живота и спины",
          "Как правильно сидеть, стоять и поднимать тяжести в повседневной жизни",
          "Поиск движений и поз, которые усиливают симптомы",
          "Упражнения, которые вы продолжаете самостоятельно между визитами",
        ],
        home:
          "При острой боли сесть в машину и доехать до клиники часто уже трудно. Дома физиотерапевт видит вашу кровать, стул и рабочее место и показывает, как изменить привычки, которые усиливают боль, прямо там, где вы повторяете их каждый день.",
        plan:
          "На первом визите физиотерапевт расспрашивает о боли, оценивает движения и знакомится с заключением врача и результатами обследований, если они есть. Упражнения и нагрузку подбирают под ваше состояние, а после операции по указаниям хирурга.",
        caution:
          "Если появилось онемение в паху или промежности, стало трудно удерживать мочу или стул или быстро нарастает слабость в ноге, сразу звоните 112. Обратитесь к врачу до начала упражнений, если боль началась после падения или травмы, сопровождается температурой или необъяснимой потерей веса или усиливается ночью и в покое.",
        faq: [
          {
            question: "Нужны ли сначала МРТ или заключение врача?",
            answer:
              "Если у вас есть результаты обследований или заключение врача, подготовьте их к визиту. Если вы ещё не были у врача, опишите боль, когда позвоните. Если что-то указывает на то, что сначала нужно к врачу, мы так и скажем.",
          },
          {
            question: "Лучше ли лежать, пока болит спина?",
            answer:
              "При боли в спине долгий постельный режим обычно не рекомендуют: врачи чаще советуют оставаться умеренно активным в пределах боли. Физиотерапевт покажет, какие движения для вас безопасны. Учитывайте и советы вашего врача.",
          },
          {
            question: "Какие методы используются?",
            answer:
              "Специалист выбирает методы после оценки. Программа может сочетать лечебную физкультуру, мануальные техники, лечебный массаж и кинезиотейпирование, а также упражнения, которые вы делаете между визитами.",
          },
        ],
      },
      en: {
        conditionTitle: "Spinal disc herniation and back pain",
        title: "Back Pain and Disc Herniation: Physiotherapy at Home in Tbilisi",
        description:
          "Back pain, a herniated disc or sciatica: how physiotherapy at home in Tbilisi helps, and when to see a doctor urgently.",
        focus:
          "With back pain, a herniated disc or sciatica, the physiotherapist works with the patient on getting the back moving again, strengthening the deep stabilising muscles and changing the everyday movements that make the pain worse. At home they see how the patient sits, lies down and lifts things.",
        aboutHeading: "Why the back hurts",
        about: [
          "Back pain is very common and usually comes from the muscles, ligaments and small joints of the spine. With a herniated disc, part of a disc between the vertebrae bulges out and can press on a nerve. Pain, numbness or tingling can then spread into the leg or arm. When it runs down the leg, this is often called sciatica.",
          "In many cases back pain eases gradually. If it lasts a long time, keeps coming back or spreads into the leg, a doctor finds the cause and decides whether tests such as an MRI scan are needed.",
        ],
        helps: [
          "Easing pain with exercises and manual techniques",
          "Getting the spine moving again",
          "Strengthening the deep muscles of the abdomen and back",
          "Sitting, standing and lifting in ways that spare the back",
          "Finding the movements and positions that make the symptoms worse",
          "Exercises you continue on your own between visits",
        ],
        home:
          "When the pain is bad, getting into a car and to a clinic is often hard in itself. At home the physiotherapist sees your bed, chair and desk, and shows you how to change the habits that make the pain worse, right where you repeat them every day.",
        plan:
          "At the first visit the physiotherapist asks about the pain, assesses how you move, and reads the doctor's conclusion and any test results you have. Exercises and load are adapted to your condition, and after an operation to the surgeon's instructions.",
        caution:
          "Call 112 straight away if you notice numbness in the groin or between the legs, trouble controlling your bladder or bowels, or leg weakness that is quickly getting worse. See a doctor before starting exercises if the pain began after a fall or injury, comes with a fever or unexplained weight loss, or gets worse at night and at rest.",
        faq: [
          {
            question: "Do I need an MRI or a doctor's conclusion first?",
            answer:
              "If you have test results or a doctor's conclusion, have them ready for the visit. If you haven't seen a doctor yet, describe the pain when you call. If anything suggests you should see a doctor first, we'll tell you.",
          },
          {
            question: "Should I lie down while my back hurts?",
            answer:
              "Long bed rest usually isn't recommended for back pain: doctors more often advise staying gently active within what the pain allows. The physiotherapist shows you which movements are safe for you. Follow your own doctor's advice too.",
          },
          {
            question: "Which methods are used?",
            answer:
              "The specialist chooses them after the assessment. A programme can combine therapeutic exercise, manual techniques, therapeutic massage and kinesio taping, together with exercises you do between visits.",
          },
        ],
      },
    },
  },
  {
    slug: "parkinsonis-daavadeba",
    copy: {
      ka: {
        conditionTitle: "პარკინსონის დაავადება და ნევროლოგიური დაავადებები",
        title: "პარკინსონის დაავადება: რეაბილიტაცია სახლში, თბილისში",
        description:
          "პარკინსონის დაავადება და სხვა ნევროლოგიური მდგომარეობები: ბინაზე ფიზიოთერაპია თბილისში სიარულისთვის, წონასწორობისთვის და დაცემის პრევენციისთვის.",
        focus:
          "პარკინსონის დაავადების დროს ფიზიოთერაპევტი პაციენტთან მუშაობს სიარულზე, წონასწორობაზე, დაცემის პრევენციასა და ყოველდღიურ მოძრაობებზე: ადგომაზე, საწოლში გადაბრუნებასა და შემობრუნებაზე. ასევე ვმუშაობთ გაფანტული სკლეროზისა და სხვა ნევროლოგიური მდგომარეობების დროს.",
        aboutHeading: "რა არის პარკინსონის დაავადება",
        about: [
          "პარკინსონის დაავადება ნერვული სისტემის ქრონიკული დაავადებაა, რომელიც დროთა განმავლობაში ნელა პროგრესირებს. ის შეიძლება გამოვლინდეს მოძრაობის შენელებით, კუნთების სიხისტით, კანკალით, პატარა ნაბიჯებითა და წონასწორობის დარღვევით. ზოგჯერ სიარულისას პაციენტს ეჩვენება, რომ ფეხები იატაკზეა მიწებებული. ამას მოძრაობის გაყინვას უწოდებენ.",
          "მკურნალობას, მათ შორის მედიკამენტებს, ნევროლოგი ნიშნავს. ფიზიოთერაპია მედიკამენტებს არ ცვლის: ის მკურნალობის ნაწილია, რომელიც მოძრაობაზე, უსაფრთხოებასა და დამოუკიდებლობაზე მუშაობს.",
        ],
        helps: [
          "სიარული, ნაბიჯის სიგრძე და შემობრუნება",
          "ხერხები, რომლებიც გეხმარებათ, როცა ფეხები თითქოს იატაკზე ეწებება",
          "წონასწორობა და დაცემის რისკის შემცირება",
          "სკამიდან და საწოლიდან ადგომა, საწოლში გადაბრუნება",
          "ტანადობა, მოქნილობა და კუნთების ძალა",
          "ოჯახის წევრისთვის იმის ჩვენება, როგორ დაეხმაროს პაციენტს უსაფრთხოდ",
        ],
        home:
          "პარკინსონის დაავადების დროს სიარული ხშირად ყველაზე მეტად ვიწრო ადგილებში, კართან და შემობრუნებისას ჭირს. სახლში ფიზიოთერაპევტი პაციენტს სწორედ ამ ადგილებში ავარჯიშებს, ხედავს დაცემის საფრთხეებს და გირჩევთ, რა შეიძლება შეიცვალოს ბინაში.",
        plan:
          "პირველ ვიზიტზე ფიზიოთერაპევტი აფასებს სიარულს, წონასწორობასა და ყოველდღიურ მოძრაობებს და ეცნობა ნევროლოგის რეკომენდაციებს. ვარჯიშები პაციენტის მდგომარეობას ერგება და დროთა განმავლობაში იცვლება.",
        caution:
          "ბინაზე ფიზიოთერაპია გეგმური მომსახურებაა. თუ პაციენტი დაეცა და თავი დაარტყა, ვერ დგება ან ძლიერი ტკივილი აქვს, ან თუ უეცრად გამოჩნდა სხეულის ერთი მხარის სისუსტე, სახის ასიმეტრია ან მეტყველების დარღვევა, დარეკეთ 112-ზე. თუ სიმპტომები შესამჩნევად შეიცვალა ან ყლაპვა გაუძნელდა, მიმართეთ ნევროლოგს.",
        faq: [
          {
            question: "ცვლის თუ არა ფიზიოთერაპია მედიკამენტებს?",
            answer:
              "არა. მედიკამენტებს ნევროლოგი ნიშნავს და ცვლის. ფიზიოთერაპია მკურნალობის ნაწილია და მოძრაობაზე, წონასწორობასა და ყოველდღიურ აქტივობებზე მუშაობს.",
          },
          {
            question: "დღის რომელ დროს ჯობია ვარჯიში?",
            answer:
              "ბევრი პაციენტი მედიკამენტის მიღებიდან გარკვეული დროის შემდეგ უფრო თავისუფლად მოძრაობს. ვიზიტის დროს შეგვიძლია შევუთანხმოთ იმ საათებს, როცა პაციენტი თავს ჩვეულებრივ უკეთ გრძნობს.",
          },
          {
            question: "ეხმარებით თუ არა სხვა ნევროლოგიური დაავადებების დროსაც?",
            answer:
              "დიახ, მაგალითად გაფანტული სკლეროზის დროს. პროგრამა ნევროლოგის რეკომენდაციებს და პაციენტის მდგომარეობას ერგება. თუ დარწმუნებული არ ხართ, დაგვირეკეთ და გეტყვით, შეგვიძლია თუ არა დახმარება.",
          },
        ],
      },
      ru: {
        conditionTitle: "Болезнь Паркинсона и другие неврологические состояния",
        title: "Болезнь Паркинсона: реабилитация на дому в Тбилиси",
        description:
          "Болезнь Паркинсона и другие неврологические состояния: физиотерапия на дому в Тбилиси для ходьбы, равновесия и профилактики падений.",
        focus:
          "При болезни Паркинсона физиотерапевт работает с пациентом над ходьбой, равновесием, профилактикой падений и повседневными движениями: вставанием, поворотами в кровати и разворотами. Мы также работаем при рассеянном склерозе и других неврологических состояниях.",
        aboutHeading: "Что такое болезнь Паркинсона",
        about: [
          "Болезнь Паркинсона является хроническим заболеванием нервной системы, которое медленно прогрессирует со временем. Она может проявляться замедленностью движений, скованностью мышц, дрожанием, мелкими шагами и нарушением равновесия. Иногда при ходьбе кажется, что ноги прилипли к полу. Это называют застыванием.",
          "Лечение, в том числе лекарства, назначает невролог. Физиотерапия не заменяет лекарства: это часть лечения, которая работает над движением, безопасностью и самостоятельностью.",
        ],
        helps: [
          "Ходьба, длина шага и развороты",
          "Приёмы, которые помогают, когда ноги словно прилипают к полу",
          "Равновесие и снижение риска падений",
          "Вставание со стула и с кровати, повороты в кровати",
          "Осанка, гибкость и мышечная сила",
          "Обучение родственников безопасной помощи пациенту",
        ],
        home:
          "При болезни Паркинсона ходить часто труднее всего в узких местах, в дверных проёмах и при разворотах. Дома физиотерапевт тренирует пациента именно в этих местах, видит опасности падения и подсказывает, что можно изменить в квартире.",
        plan:
          "На первом визите физиотерапевт оценивает ходьбу, равновесие и повседневные движения и знакомится с рекомендациями невролога. Упражнения подбирают с учётом состояния пациента и меняют со временем.",
        caution:
          "Физиотерапия на дому является плановой услугой. Если пациент упал и ударился головой, не может встать или чувствует сильную боль, а также если внезапно появились слабость одной стороны тела, асимметрия лица или нарушение речи, звоните 112. Если симптомы заметно изменились или стало трудно глотать, обратитесь к неврологу.",
        faq: [
          {
            question: "Заменяет ли физиотерапия лекарства?",
            answer:
              "Нет. Лекарства назначает и меняет невролог. Физиотерапия является частью лечения и работает над движением, равновесием и повседневной активностью.",
          },
          {
            question: "В какое время дня лучше заниматься?",
            answer:
              "Многие пациенты двигаются свободнее через какое-то время после приёма лекарства. Время визита можно согласовать с часами, когда пациент обычно чувствует себя лучше.",
          },
          {
            question: "Помогаете ли вы при других неврологических заболеваниях?",
            answer:
              "Да, например при рассеянном склерозе. Программу подбирают с учётом рекомендаций невролога и состояния пациента. Если не уверены, позвоните, и мы скажем, сможем ли помочь.",
          },
        ],
      },
      en: {
        conditionTitle: "Parkinson's disease and neurological conditions",
        title: "Parkinson's Disease: Rehabilitation at Home in Tbilisi",
        description:
          "Parkinson's disease and other neurological conditions: physiotherapy at home in Tbilisi for walking, balance and preventing falls.",
        focus:
          "With Parkinson's disease, the physiotherapist works with the patient on walking, balance, preventing falls and everyday movements such as standing up, turning over in bed and turning around. We also work with multiple sclerosis and other neurological conditions.",
        aboutHeading: "What Parkinson's disease is",
        about: [
          "Parkinson's disease is a long-term condition of the nervous system that slowly progresses over time. It can show as slower movement, stiff muscles, tremor, small steps and problems with balance. Sometimes the feet feel stuck to the floor when walking, which is called freezing.",
          "The neurologist prescribes the treatment, including medication. Physiotherapy doesn't replace medication: it is the part of treatment that works on movement, safety and independence.",
        ],
        helps: [
          "Walking, step length and turning",
          "Techniques that help when the feet seem stuck to the floor",
          "Balance and lowering the risk of falls",
          "Getting up from a chair or bed, and turning over in bed",
          "Posture, flexibility and muscle strength",
          "Showing family members how to help the patient safely",
        ],
        home:
          "With Parkinson's, walking is often hardest in narrow spaces, in doorways and when turning. At home the physiotherapist practises with the patient in exactly these places, spots fall hazards and suggests what could change in the flat.",
        plan:
          "At the first visit the physiotherapist assesses walking, balance and everyday movements and reads the neurologist's recommendations. The exercises are adapted to the patient's condition and change over time.",
        caution:
          "Home physiotherapy is scheduled care. Call 112 if the patient falls and hits their head, can't get up or is in severe pain, or if sudden weakness on one side of the body, a drooping face or trouble speaking appears. If the symptoms change noticeably or swallowing gets harder, contact the neurologist.",
        faq: [
          {
            question: "Does physiotherapy replace medication?",
            answer:
              "No. The neurologist prescribes and adjusts medication. Physiotherapy is part of the treatment and works on movement, balance and everyday activities.",
          },
          {
            question: "What time of day is best for the exercises?",
            answer:
              "Many patients move more freely some time after taking their medication. We can agree on a visit time when the patient usually feels better.",
          },
          {
            question: "Do you also help with other neurological conditions?",
            answer:
              "Yes, for example multiple sclerosis. The programme follows the neurologist's recommendations and the patient's condition. If you're not sure, call us and we'll tell you whether we can help.",
          },
        ],
      },
    },
  },
  {
    slug: "brtqelterpianoba",
    copy: {
      ka: {
        conditionTitle: "ბრტყელტერფიანობა ბავშვებში",
        title: "ბრტყელტერფიანობა ბავშვებში: ფიზიოთერაპია სახლში, თბილისში",
        description:
          "ბავშვის ბრტყელტერფიანობა: როდის არის ასაკის ნორმა, როდის მივმართოთ ორთოპედს და როგორ ეხმარება ფიზიოთერაპია სახლში, თამაშის ფორმით. თბილისი.",
        focus:
          "ბრტყელტერფიანობის დროს ფიზიოთერაპევტი ბავშვთან მუშაობს ტერფისა და წვივის კუნთების გაძლიერებაზე, წონასწორობასა და სწორი სიარულის ჩვევაზე. სახლში ვარჯიში თამაშის ფორმით მიმდინარეობს: სენსორული ბილიკები, ტერფის მასაჟი და ვარჯიშები.",
        aboutHeading: "რა არის ბრტყელტერფიანობა",
        about: [
          "ბრტყელტერფიანობის დროს ტერფის შიდა თაღი დაბალია ან დგომისას ქრება. პატარა ბავშვებში ტერფის თაღი ჯერ კიდევ ყალიბდება, ამიტომ ბრტყელი ტერფი ხშირად განვითარების ჩვეულებრივი ეტაპია.",
          "რბილი, მოქნილი ბრტყელტერფიანობა, რომელიც ტკივილს არ იწვევს, ხშირად მხოლოდ დაკვირვებას საჭიროებს. ორთოპედს ან პედიატრს მიმართეთ, თუ ბავშვს ტერფი ან ფეხი სტკივა, სიარულისას სწრაფად იღლება, ტერფი ხისტია ან ერთი ტერფი მეორისგან განსხვავდება. დიაგნოზს ექიმი სვამს და ის წყვეტს, სჭირდება თუ არა ბავშვს ვარჯიშები ან ორთოპედიული ჩასადები (სტელკები).",
        ],
        helps: [
          "ტერფისა და წვივის კუნთების გაძლიერება",
          "წონასწორობა და კოორდინაცია",
          "სწორი სიარულის ჩვევის ჩამოყალიბება",
          "სენსორული ბილიკები და ტერფის მასაჟი",
          "ვარჯიშები თამაშის ფორმით, რომ ბავშვს არ მოსწყინდეს",
          "მშობლისთვის იმ ვარჯიშების ჩვენება, რომლებიც ბავშვთან ერთად ვიზიტებს შორის უნდა გაიმეოროს",
        ],
        home:
          "სახლში ბავშვი ჩვეულებრივ უფრო მშვიდია და თამაშს უფრო ხალისით ერთვება. ფიზიოთერაპევტი ასევე ხედავს ფეხსაცმელსა და იატაკს, რომლებზეც ბავშვი ყოველდღიურად დადის, და ვარჯიშებს ოჯახის დღის რიტმს არგებს.",
        plan:
          "თუ გაქვთ ორთოპედის ან პედიატრის დასკვნა, პირველი ვიზიტისთვის მოამზადეთ. ფიზიოთერაპევტი აფასებს, როგორ დგას, დადის და დარბის ბავშვი, და სეანსებს ექიმის რეკომენდაციებზე დაყრდნობით გეგმავს.",
        caution:
          "თუ ტერფს უეცრად ტკივილი ან შეშუპება დაეწყო, ან ბავშვმა კოჭლობა დაიწყო, ვარჯიშების გაგრძელებამდე ექიმს მიმართეთ.",
        faq: [
          {
            question: "ნორმალურია თუ არა ბრტყელი ტერფი პატარა ბავშვთან?",
            answer:
              "ხშირად კი. ტერფის თაღი ბავშვის ზრდასთან ერთად თანდათან ყალიბდება. სჭირდება თუ არა ბავშვს მკურნალობა, ორთოპედი ან პედიატრი წყვეტს.",
          },
          {
            question: "სჭირდება თუ არა ბავშვს ორთოპედიული ჩასადები (სტელკები)?",
            answer:
              "ჩასადების საჭიროებას ორთოპედი განსაზღვრავს. ფიზიოთერაპია ექიმის რეკომენდაციებთან ერთად კუნთებზე, წონასწორობასა და სიარულზე მუშაობს.",
          },
          {
            question: "საჭიროა თუ არა წინასწარ ექიმის დიაგნოზი?",
            answer:
              "დიახ. დიაგნოზს ორთოპედი ან პედიატრი სვამს, ჩვენ კი მის რეკომენდაციებზე დაყრდნობით ვმუშაობთ. თუ ბავშვი ექიმთან ჯერ არ ყოფილა, დაიწყეთ ამით.",
          },
        ],
      },
      ru: {
        conditionTitle: "Плоскостопие у детей",
        title: "Плоскостопие у детей: физиотерапия на дому в Тбилиси",
        description:
          "Плоскостопие у ребёнка: когда это норма возраста, когда идти к ортопеду и как помогает физиотерапия на дому в игровой форме. Тбилиси.",
        focus:
          "При плоскостопии физиотерапевт работает с ребёнком над укреплением мышц стопы и голени, равновесием и правильной походкой. Дома занятия проходят в игровой форме: сенсорные дорожки, массаж стопы и упражнения.",
        aboutHeading: "Что такое плоскостопие",
        about: [
          "При плоскостопии внутренний свод стопы низкий или исчезает, когда ребёнок стоит. У маленьких детей свод стопы ещё формируется, поэтому плоская стопа часто бывает обычным этапом развития.",
          "Мягкое, гибкое плоскостопие, которое не вызывает боли, часто требует только наблюдения. Обратитесь к ортопеду или педиатру, если у ребёнка болят стопы или ноги, он быстро устаёт при ходьбе, стопа жёсткая или одна стопа отличается от другой. Диагноз ставит врач, и он решает, нужны ли упражнения или ортопедические стельки.",
        ],
        helps: [
          "Укрепление мышц стопы и голени",
          "Равновесие и координация",
          "Формирование правильной походки",
          "Сенсорные дорожки и массаж стопы",
          "Упражнения в игровой форме, чтобы ребёнку было интересно",
          "Упражнения для родителей, чтобы повторять их с ребёнком между визитами",
        ],
        home:
          "Дома ребёнок обычно спокойнее и охотнее включается в игру. Физиотерапевт также видит обувь и пол, по которым ребёнок ходит каждый день, и вписывает упражнения в распорядок семьи.",
        plan:
          "Если есть заключение ортопеда или педиатра, подготовьте его к первому визиту. Физиотерапевт оценивает, как ребёнок стоит, ходит и бегает, и планирует занятия по рекомендациям врача.",
        caution:
          "Если стопа внезапно начала болеть или опухла или ребёнок начал хромать, обратитесь к врачу, прежде чем продолжать упражнения.",
        faq: [
          {
            question: "Нормально ли плоскостопие у маленького ребёнка?",
            answer:
              "Часто да. Свод стопы формируется постепенно по мере роста ребёнка. Нужно ли лечение, решает ортопед или педиатр.",
          },
          {
            question: "Нужны ли ребёнку ортопедические стельки?",
            answer:
              "Нужны ли стельки, решает ортопед. Физиотерапия вместе с рекомендациями врача работает над мышцами, равновесием и походкой.",
          },
          {
            question: "Нужен ли сначала диагноз врача?",
            answer:
              "Да. Диагноз ставит ортопед или педиатр, а мы работаем по его рекомендациям. Если ребёнок ещё не был у врача, начните с этого.",
          },
        ],
      },
      en: {
        conditionTitle: "Flat feet in children",
        title: "Flat Feet in Children: Physiotherapy at Home in Tbilisi",
        description:
          "Flat feet in children: when it is normal for their age, when to see an orthopaedist, and how play-based physiotherapy at home in Tbilisi helps.",
        focus:
          "With flat feet, the physiotherapist works with the child on strengthening the muscles of the foot and lower leg, balance and a good walking habit. At home the sessions are play-based: sensory paths, foot massage and exercises.",
        aboutHeading: "What flat feet are",
        about: [
          "With flat feet, the inner arch of the foot is low or disappears when the child stands. In young children the arch is still forming, so flat-looking feet are often a normal stage of development.",
          "Soft, flexible flat feet that cause no pain often only need watching. See an orthopaedist or paediatrician if your child's feet or legs hurt, they tire quickly when walking, the foot is stiff, or one foot looks different from the other. The doctor makes the diagnosis and decides whether exercises or orthopaedic insoles are needed.",
        ],
        helps: [
          "Strengthening the muscles of the foot and lower leg",
          "Balance and coordination",
          "Building a good walking habit",
          "Sensory paths and foot massage",
          "Play-based exercises that keep the child interested",
          "Exercises for parents to repeat with the child between visits",
        ],
        home:
          "Children are usually calmer at home and more willing to join in the play. The physiotherapist also sees the shoes and floors the child walks on every day, and fits the exercises into the family's routine.",
        plan:
          "If you have the orthopaedist's or paediatrician's conclusion, have it ready for the first visit. The physiotherapist assesses how the child stands, walks and runs, and plans the sessions from the doctor's recommendations.",
        caution:
          "If a foot suddenly starts to hurt or swell, or the child starts to limp, see a doctor before carrying on with the exercises.",
        faq: [
          {
            question: "Are flat feet normal in a young child?",
            answer:
              "Often, yes. The arch of the foot forms gradually as a child grows. An orthopaedist or paediatrician decides whether your child needs treatment.",
          },
          {
            question: "Does my child need orthopaedic insoles?",
            answer:
              "The orthopaedist decides whether insoles are needed. Physiotherapy works on the muscles, balance and walking, alongside the doctor's recommendations.",
          },
          {
            question: "Do we need a doctor's diagnosis first?",
            answer:
              "Yes. An orthopaedist or paediatrician makes the diagnosis, and we work from their recommendations. If your child hasn't seen a doctor yet, start there.",
          },
        ],
      },
    },
  },
  {
    slug: "bavshvis-tanadoba",
    copy: {
      ka: {
        conditionTitle: "ტანადობა და სკოლიოზი სკოლის ასაკის ბავშვებში",
        title: "ბავშვის ტანადობა და სკოლიოზი 6-დან 17 წლამდე: ფიზიოთერაპია სახლში, თბილისში",
        description:
          "სკოლის ასაკის ბავშვისა და მოზარდის ტანადობის დარღვევა და სკოლიოზი: რას უნდა მიაქციოს მშობელმა ყურადღება და როგორ ეხმარება ფიზიოთერაპია ბინაზე, თბილისში.",
        focus:
          "6-დან 17 წლამდე ბავშვებთან ფიზიოთერაპევტი მუშაობს ზურგისა და მუცლის კუნთების ძალაზე, ტანადობასა და სხეულის სიმეტრიაზე, ასევე სასკოლო ჩვევებზე: როგორ ზის ბავშვი მერხთან და გაკვეთილების მომზადებისას, როგორ ატარებს ზურგჩანთას და რამდენ ხანს ზის ეკრანთან. ვარჯიშებს ბავშვის ასაკსა და ინტერესებს ვარგებთ, მშობელი კი სწავლობს, როგორ დაეხმაროს მას ვიზიტებს შორის.",
        aboutHeading: "რას უნდა მიაქციოს მშობელმა ყურადღება",
        about: [
          "სკოლის ასაკში ბავშვი სწრაფად იზრდება და დღის დიდ ნაწილს ჯდომაში ატარებს: სკოლაში, გაკვეთილების მომზადებისას და ეკრანთან. ამ დროს ხშირია მოხრილი ზურგი და წინ წამოწეული მხრები. ეს ტანადობის დარღვევაა, რომელიც ხშირად კუნთების სისუსტესა და ჩვევებს უკავშირდება და სკოლიოზი არ არის.",
          "სკოლიოზის დროს ხერხემალი გვერდზეა გამრუდებული. შეიძლება შეამჩნიოთ, რომ ერთი მხარი ან ბეჭი მეორეზე მაღლაა, წელის ხაზი ორივე მხარეს ერთნაირი არ არის, ან წინ დახრისას ზურგის ერთი მხარე უფრო ამოწეულია. ასეთ შემთხვევაში ბავშვი ორთოპედს აჩვენეთ. დიაგნოზს ორთოპედი სვამს, ჩვეულებრივ რენტგენის სურათის მიხედვით. ის აკვირდება გამრუდებას ზრდის პერიოდში და წყვეტს, საჭიროა თუ არა კორსეტი ან სხვა მკურნალობა.",
        ],
        helps: [
          "ზურგის, მუცლისა და დუნდულის კუნთების გაძლიერება",
          "ტანადობა და სხეულის სიმეტრიის შეგრძნება",
          "სპეციალური ვარჯიშები ორთოპედის რეკომენდაციების გათვალისწინებით",
          "სუნთქვითი ვარჯიშები",
          "სწორი ჯდომა მერხთან და გაკვეთილების მომზადებისას, ზურგჩანთის ტარება და შესვენებები ეკრანთან",
          "ვარჯიშების მოკლე კომპლექსი, რომელსაც ბავშვი ვიზიტებს შორის მშობლის დახმარებით გააკეთებს",
        ],
        home:
          "სახლში ფიზიოთერაპევტი ხედავს მაგიდას, სკამსა და ზურგჩანთას, რომლებსაც ბავშვი ყოველდღე იყენებს, და იქვე გირჩევთ, რა შეცვალოთ. სკოლისა და წრეების შემდეგ კლინიკაში სიარული აღარ გიწევთ, ხოლო ვარჯიშს, რომელიც ბავშვმა საკუთარ ოთახში ისწავლა, მარტოც უფრო ადვილად აგრძელებს. მშობელს შეუძლია სეანსს დაესწროს და ისწავლოს, როგორ დაეხმაროს შვილს.",
        plan:
          "თუ გაქვთ ორთოპედის ან პედიატრის დასკვნა ან რენტგენის სურათი, პირველი ვიზიტისთვის მოამზადეთ. ფიზიოთერაპევტი აფასებს ბავშვის ტანადობას, მოძრაობასა და კუნთების ძალას და ვარჯიშებს ექიმის რეკომენდაციებზე დაყრდნობით გეგმავს. სკოლიოზის დროს გამრუდებას ზრდის პერიოდში ორთოპედი აკვირდება.",
        caution:
          "ვარჯიშების გაგრძელებამდე ექიმს მიმართეთ, თუ ბავშვს ზურგი ძლიერ სტკივა ან ტკივილი ღამით აღვიძებს, ფეხებში დაბუჟება ან სისუსტე გაჩნდა, ან ზურგის ფორმა სწრაფად და შესამჩნევად იცვლება.",
        faq: [
          {
            question: "რა ასაკის ბავშვებთან მუშაობთ ტანადობისა და სკოლიოზის დროს?",
            answer:
              "ამ გვერდზე აღწერილ ვარჯიშებს 6-დან 17 წლამდე ბავშვებთან ვატარებთ. ჩვილებთან და 6 წლამდე ბავშვებთან თამაშზე დაფუძნებული ვარჯიშებით ვმუშაობთ, რომლებიც ბავშვის ფიზიოთერაპიის გვერდზეა აღწერილი.",
          },
          {
            question: "შეიძლება თუ არა ვარჯიშებით ხერხემლის გასწორება?",
            answer:
              "ეს ინდივიდუალურია და გამრუდების გასწორებას წინასწარ ვერ დაგპირდებით. გამრუდებას ორთოპედი ზომავს და აკვირდება, ის განსაზღვრავს მკურნალობის გეგმასაც. ვარჯიშები ამ გეგმის ნაწილია და კუნთებზე, ტანადობასა და ყოველდღიურ კომფორტზე მუშაობს.",
          },
          {
            question: "შეუძლია თუ არა სკოლიოზიან ბავშვს სპორტზე სიარული?",
            answer:
              "ეს გამრუდების ხარისხსა და ორთოპედის რეკომენდაციებზეა დამოკიდებული. რომელი სპორტი და რა დატვირთვაა მისაღები, ორთოპედი გეტყვით, ფიზიოთერაპევტი კი ვარჯიშებს ბავშვის სპორტულ დატვირთვას არგებს.",
          },
        ],
        article: {
          slug: "mozardis-zurgi-da-poza",
          title: "მოზარდის ხერხემალი და პოზა: როგორ ეხმარება ფიზიოთერაპია",
        },
      },
      ru: {
        conditionTitle: "Осанка и сколиоз у детей школьного возраста",
        title: "Осанка и сколиоз у детей от 6 до 17 лет: физиотерапия на дому в Тбилиси",
        description:
          "Нарушения осанки и сколиоз у школьников и подростков: на что обратить внимание родителям и как помогает физиотерапия на дому в Тбилиси.",
        focus:
          "С детьми от 6 до 17 лет физиотерапевт работает над силой мышц спины и живота, осанкой и симметрией тела, а также над школьными привычками: как ребёнок сидит за партой и за уроками, как носит рюкзак и сколько времени проводит у экрана. Упражнения подбираем по возрасту и интересам ребёнка, а родитель учится помогать ему между визитами.",
        aboutHeading: "На что обратить внимание родителям",
        about: [
          "В школьном возрасте ребёнок быстро растёт и проводит большую часть дня сидя: в школе, за уроками и у экрана. В это время часто появляются сутулость и выдвинутые вперёд плечи. Это нарушение осанки, которое часто связано со слабостью мышц и привычками и сколиозом не является.",
          "При сколиозе позвоночник искривлён в сторону. Можно заметить, что одно плечо или лопатка выше другой, линия талии с двух сторон разная или при наклоне вперёд одна сторона спины выступает сильнее. В этом случае покажите ребёнка ортопеду. Диагноз ставит ортопед, обычно по рентгеновскому снимку. Он наблюдает за искривлением в период роста и решает, нужен ли корсет или другое лечение.",
        ],
        helps: [
          "Укрепление мышц спины, живота и ягодиц",
          "Осанка и ощущение симметрии тела",
          "Специальные упражнения с учётом рекомендаций ортопеда",
          "Дыхательные упражнения",
          "Как правильно сидеть за партой и за уроками, носить рюкзак и делать перерывы у экрана",
          "Короткий комплекс упражнений, который ребёнок выполняет между визитами с помощью родителя",
        ],
        home:
          "Дома физиотерапевт видит стол, стул и рюкзак, которыми ребёнок пользуется каждый день, и сразу подсказывает, что изменить. После школы и кружков не нужно ехать в клинику, а упражнение, выученное в своей комнате, ребёнку проще продолжать самостоятельно. Родитель может присутствовать на занятии и научиться помогать.",
        plan:
          "Если есть заключение ортопеда или педиатра или рентгеновский снимок, подготовьте их к первому визиту. Физиотерапевт оценивает осанку, движения и силу мышц ребёнка и планирует упражнения по рекомендациям врача. При сколиозе за искривлением в период роста наблюдает ортопед.",
        caution:
          "Обратитесь к врачу, прежде чем продолжать упражнения, если у ребёнка сильно болит спина или боль будит его ночью, появилось онемение или слабость в ногах или форма спины быстро и заметно меняется.",
        faq: [
          {
            question: "С детьми какого возраста вы работаете при нарушениях осанки и сколиозе?",
            answer:
              "Упражнения, описанные на этой странице, мы проводим с детьми от 6 до 17 лет. С малышами и детьми до 6 лет работаем игровыми упражнениями, которые описаны на странице детской физиотерапии.",
          },
          {
            question: "Можно ли выпрямить позвоночник упражнениями?",
            answer:
              "Это индивидуально, и заранее обещать исправление искривления мы не можем. Искривление измеряет и наблюдает ортопед, он же определяет план лечения. Упражнения являются частью этого плана и работают над мышцами, осанкой и повседневным комфортом.",
          },
          {
            question: "Можно ли ребёнку со сколиозом заниматься спортом?",
            answer:
              "Это зависит от степени искривления и рекомендаций ортопеда. Какой спорт и какая нагрузка допустимы, скажет ортопед, а физиотерапевт подстраивает упражнения под спортивную нагрузку ребёнка.",
          },
        ],
      },
      en: {
        conditionTitle: "Posture and scoliosis in school-age children",
        title: "Posture and Scoliosis in Children Aged 6 to 17: Physiotherapy at Home in Tbilisi",
        description:
          "Posture problems and scoliosis in school-age children and teenagers: what parents should look out for, and how physiotherapy at home in Tbilisi helps.",
        focus:
          "With children aged 6 to 17, the physiotherapist works on back and abdominal muscle strength, posture and body symmetry, and on school habits: how the child sits at a desk and over homework, how they carry a school bag and how long they spend at a screen. We fit the exercises to the child's age and interests, and the parent learns how to help between visits.",
        aboutHeading: "What parents should look out for",
        about: [
          "School-age children grow fast and spend much of the day sitting: at school, over homework and at a screen. A rounded back and shoulders that sit forward are common at this age. That is a posture problem, often linked to weak muscles and habits, and it isn't scoliosis.",
          "With scoliosis the spine curves to the side. You may notice that one shoulder or shoulder blade sits higher than the other, the waistline differs between the two sides, or one side of the back sticks out more when bending forward. If so, have your child seen by an orthopaedist. An orthopaedist makes the diagnosis, usually from an X-ray. They watch the curve while the child is still growing and decide whether a brace or other treatment is needed.",
        ],
        helps: [
          "Strengthening the back, abdominal and gluteal muscles",
          "Posture and a sense of body symmetry",
          "Specific exercises that follow the orthopaedist's recommendations",
          "Breathing exercises",
          "Sitting well at a desk and over homework, carrying a school bag, and screen breaks",
          "A short set of exercises the child does between visits, with a parent's help",
        ],
        home:
          "At home the physiotherapist sees the desk, chair and school bag the child uses every day, and suggests changes on the spot. There is no trip to a clinic after school and clubs, and an exercise learned in the child's own room is easier to keep doing on their own. A parent can attend the session and learn how to help.",
        plan:
          "If you have the orthopaedist's or paediatrician's conclusion or an X-ray, have it ready for the first visit. The physiotherapist assesses the child's posture, movement and muscle strength, and plans the exercises from the doctor's recommendations. With scoliosis, the orthopaedist monitors the curve while the child grows.",
        caution:
          "See a doctor before carrying on with the exercises if the child's back pain is severe or wakes them at night, numbness or weakness appears in the legs, or the shape of the back changes quickly and noticeably.",
        faq: [
          {
            question: "What ages do you work with for posture problems and scoliosis?",
            answer:
              "The exercises on this page are for children aged 6 to 17. With babies and children under 6 we use play-based exercise, described on the children's physiotherapy page.",
          },
          {
            question: "Can exercises straighten the spine?",
            answer:
              "It differs from child to child, and we can't promise in advance that the curve will be corrected. The orthopaedist measures and monitors the curve and sets the treatment plan. Exercises are part of that plan and work on the muscles, posture and everyday comfort.",
          },
          {
            question: "Can a child with scoliosis do sport?",
            answer:
              "It depends on the curve and on the orthopaedist's recommendations. The orthopaedist will tell you which sports and how much load are fine, and the physiotherapist fits the exercises around the child's sport.",
          },
        ],
      },
    },
  },
  {
    slug: "skoliozi",
    copy: {
      ka: {
        conditionTitle: "ტანადობის დარღვევა და სკოლიოზი ზრდასრულებში",
        title: "სკოლიოზი და ტანადობის დარღვევა ზრდასრულებში: ფიზიოთერაპია სახლში, თბილისში",
        description:
          "სკოლიოზი და ტანადობის დარღვევა ზრდასრულებში: რას აკეთებს ფიზიოთერაპია ბინაზე, თბილისში, და რა როლი აქვს ორთოპედს.",
        focus:
          "სკოლიოზისა და ტანადობის დარღვევის დროს ფიზიოთერაპევტი მუშაობს ზურგის კუნთების ძალაზე, ტანადობასა და სხეულის სიმეტრიაზე, ასევე იმ ყოველდღიურ ჩვევებზე, რომლებიც ზურგს ტვირთავს, მაგალითად ჯდომასა და ჩანთის ტარებაზე. ეს გვერდი ზრდასრულებისთვისაა, 6-დან 17 წლამდე ბავშვებისთვის ცალკე გვერდი გვაქვს.",
        aboutHeading: "რა არის სკოლიოზი",
        about: [
          "სკოლიოზის დროს ხერხემალი გვერდზეა გამრუდებული და ხშირად საკუთარი ღერძის გარშემოც არის შემობრუნებული. შეიძლება შეამჩნიოთ, რომ ერთი მხარი ან ბეჭი მეორეზე მაღლაა, ან წინ დახრისას ზურგის ერთი მხარე უფრო ამოწეულია. ტანადობის დარღვევა, მაგალითად მოხრილი ზურგი, ხშირად კუნთების სისუსტესა და ჩვევებს უკავშირდება და სკოლიოზი არ არის.",
          "დიაგნოზს ორთოპედი სვამს, ჩვეულებრივ რენტგენის სურათის მიხედვით. ის ზომავს გამრუდების ხარისხს, აკვირდება მას, განსაკუთრებით ზრდის პერიოდში, და წყვეტს, საჭიროა თუ არა კორსეტი ან სხვა მკურნალობა.",
        ],
        helps: [
          "ზურგისა და მუცლის კუნთების გაძლიერება",
          "ტანადობა და სხეულის სიმეტრიის შეგრძნება",
          "სპეციალური ვარჯიშები ორთოპედის რეკომენდაციების გათვალისწინებით",
          "სუნთქვითი ვარჯიშები",
          "სწორი ჯდომა სწავლისა და მუშაობის დროს და ჩანთის ტარება",
          "ვარჯიშები, რომლებსაც ვიზიტებს შორის დამოუკიდებლად გააგრძელებთ",
        ],
        home:
          "ტანადობაზე დიდ გავლენას ყოველდღიური ჩვევები ახდენს. სახლში ფიზიოთერაპევტი ხედავს მაგიდას, სკამსა და საწოლს, სადაც პაციენტი სწავლობს ან მუშაობს, და ვარჯიშებს ისე არჩევს, რომ ისინი დღის რიტმში ჩაჯდეს.",
        plan:
          "თუ გაქვთ ორთოპედის დასკვნა ან რენტგენის სურათი, პირველი ვიზიტისთვის მოამზადეთ. ფიზიოთერაპევტი აფასებს ტანადობას, მოძრაობასა და კუნთების ძალას და ვარჯიშებს ექიმის რეკომენდაციებზე დაყრდნობით გეგმავს.",
        caution:
          "ვარჯიშების გაგრძელებამდე ექიმს მიმართეთ, თუ ზურგის ტკივილი ძლიერია ან ღამით გაღვიძებთ, ფეხებში დაბუჟება ან სისუსტე გაჩნდა, ან ზურგის ფორმა სწრაფად და შესამჩნევად იცვლება.",
        faq: [
          {
            question: "შეიძლება თუ არა ვარჯიშებით ხერხემლის გასწორება?",
            answer:
              "ეს ინდივიდუალურია და გამრუდების გასწორებას წინასწარ ვერ დაგპირდებით. გამრუდებას ორთოპედი ზომავს და აკვირდება, ის განსაზღვრავს მკურნალობის გეგმასაც. ვარჯიშები ამ გეგმის ნაწილია და კუნთებზე, ტანადობასა და ყოველდღიურ კომფორტზე მუშაობს.",
          },
          {
            question: "საჭიროა თუ არა წინასწარ ორთოპედის დიაგნოზი?",
            answer:
              "დიახ. სკოლიოზის დიაგნოზს ორთოპედი სვამს, ჩვენ კი მის რეკომენდაციებზე დაყრდნობით ვმუშაობთ. თუ ექიმთან ჯერ არ ყოფილხართ, დაიწყეთ ამით.",
          },
          {
            question: "თუ კორსეტს ვატარებთ, ვარჯიში მაინც საჭიროა?",
            answer:
              "კორსეტის ტარების რეჟიმს ორთოპედი განსაზღვრავს. ვარჯიშები შეიძლება მის პარალელურად ჩატარდეს, ექიმის თანხმობით.",
          },
        ],
      },
      ru: {
        conditionTitle: "Нарушения осанки и сколиоз у взрослых",
        title: "Сколиоз и нарушения осанки у взрослых: физиотерапия на дому в Тбилиси",
        description:
          "Сколиоз и нарушения осанки у взрослых: что делает физиотерапия на дому в Тбилиси и какую роль играет ортопед.",
        focus:
          "При сколиозе и нарушениях осанки физиотерапевт работает над силой мышц спины, осанкой и симметрией тела, а также над повседневными привычками, которые нагружают спину, например над тем, как сидеть и носить сумку. Эта страница для взрослых, для детей от 6 до 17 лет есть отдельная страница.",
        aboutHeading: "Что такое сколиоз",
        about: [
          "При сколиозе позвоночник искривлён в сторону и часто повёрнут вокруг своей оси. Можно заметить, что одно плечо или лопатка выше другой или при наклоне вперёд одна сторона спины выступает сильнее. Нарушение осанки, например сутулость, часто связано со слабостью мышц и привычками и сколиозом не является.",
          "Диагноз ставит ортопед, обычно по рентгеновскому снимку. Он измеряет степень искривления, наблюдает за ней, особенно в период роста, и решает, нужен ли корсет или другое лечение.",
        ],
        helps: [
          "Укрепление мышц спины и живота",
          "Осанка и ощущение симметрии тела",
          "Специальные упражнения с учётом рекомендаций ортопеда",
          "Дыхательные упражнения",
          "Как правильно сидеть за учёбой и работой и носить сумку",
          "Упражнения, которые вы продолжаете самостоятельно между визитами",
        ],
        home:
          "На осанку сильно влияют повседневные привычки. Дома физиотерапевт видит стол, стул и кровать, где пациент учится или работает, и подбирает упражнения так, чтобы они вписались в распорядок дня.",
        plan:
          "Если есть заключение ортопеда или рентгеновский снимок, подготовьте их к первому визиту. Физиотерапевт оценивает осанку, движения и силу мышц и планирует упражнения по рекомендациям врача.",
        caution:
          "Обратитесь к врачу, прежде чем продолжать упражнения, если боль в спине сильная или будит ночью, появилось онемение или слабость в ногах или форма спины быстро и заметно меняется.",
        faq: [
          {
            question: "Можно ли выпрямить позвоночник упражнениями?",
            answer:
              "Это индивидуально, и заранее обещать исправление искривления мы не можем. Искривление измеряет и наблюдает ортопед, он же определяет план лечения. Упражнения являются частью этого плана и работают над мышцами, осанкой и повседневным комфортом.",
          },
          {
            question: "Нужен ли сначала диагноз ортопеда?",
            answer:
              "Да. Диагноз сколиоза ставит ортопед, а мы работаем по его рекомендациям. Если вы ещё не были у врача, начните с этого.",
          },
          {
            question: "Нужны ли упражнения, если мы носим корсет?",
            answer:
              "Режим ношения корсета определяет ортопед. Упражнения можно проводить параллельно, с согласия врача.",
          },
        ],
      },
      en: {
        conditionTitle: "Posture problems and scoliosis in adults",
        title: "Scoliosis and Posture Problems in Adults: Physiotherapy at Home in Tbilisi",
        description:
          "Scoliosis and posture problems in adults: what physiotherapy at home in Tbilisi does, and the orthopaedist's role.",
        focus:
          "With scoliosis and posture problems, the physiotherapist works on back muscle strength, posture and body symmetry, and on everyday habits that load the back, such as how you sit and carry a bag. This page is for adults; children aged 6 to 17 have a page of their own.",
        aboutHeading: "What scoliosis is",
        about: [
          "With scoliosis the spine curves to the side and is often rotated as well. You may notice that one shoulder or shoulder blade sits higher than the other, or that one side of the back sticks out more when bending forward. A posture problem, such as a rounded back, is often linked to weak muscles and habits and isn't scoliosis.",
          "An orthopaedist makes the diagnosis, usually from an X-ray. They measure the curve, watch it over time, especially while a child is still growing, and decide whether a brace or other treatment is needed.",
        ],
        helps: [
          "Strengthening the back and abdominal muscles",
          "Posture and a sense of body symmetry",
          "Specific exercises that follow the orthopaedist's recommendations",
          "Breathing exercises",
          "Sitting well while studying or working, and carrying a bag",
          "Exercises you continue on your own between visits",
        ],
        home:
          "Everyday habits have a big effect on posture. At home the physiotherapist sees the desk, chair and bed where the patient studies or works, and chooses exercises that fit into the day.",
        plan:
          "If you have the orthopaedist's conclusion or an X-ray, have it ready for the first visit. The physiotherapist assesses posture, movement and muscle strength, and plans the exercises from the doctor's recommendations.",
        caution:
          "See a doctor before carrying on with the exercises if back pain is severe or wakes you at night, numbness or weakness appears in the legs, or the shape of the back changes quickly and noticeably.",
        faq: [
          {
            question: "Can exercises straighten the spine?",
            answer:
              "It differs from person to person, and we can't promise in advance that the curve will be corrected. The orthopaedist measures and monitors the curve and sets the treatment plan. Exercises are part of that plan and work on the muscles, posture and everyday comfort.",
          },
          {
            question: "Do we need an orthopaedist's diagnosis first?",
            answer:
              "Yes. An orthopaedist diagnoses scoliosis, and we work from their recommendations. If you haven't seen a doctor yet, start there.",
          },
          {
            question: "Do we still need exercises if a brace is worn?",
            answer:
              "The orthopaedist decides how the brace is worn. Exercises can be done alongside it, with the doctor's agreement.",
          },
        ],
      },
    },
  },
  {
    slug: "artrozi",
    copy: {
      ka: {
        conditionTitle: "ართროზი და სახსრების ტკივილი",
        title: "ართროზი და სახსრების ტკივილი: ფიზიოთერაპია სახლში, თბილისში",
        description:
          "მუხლის, მენჯ-ბარძაყისა და მხრის ართროზი: ფიზიოთერაპია ბინაზე თბილისში. ვარჯიშები ტკივილის შესამსუბუქებლად, სახსრის მოძრაობისა და სიარულისთვის.",
        focus:
          "ართროზის დროს ფიზიოთერაპევტი პაციენტთან მუშაობს სახსრის გარშემო კუნთების გაძლიერებაზე, მოძრაობის შენარჩუნებასა და ყოველდღიური მოძრაობების გაადვილებაზე. მიზანია, რომ ადამიანმა ნაკლები ტკივილით იაროს, დაჯდეს, ადგეს და კიბეზე ავიდეს.",
        aboutHeading: "რა არის ართროზი",
        about: [
          "ართროზი (ოსტეოართრიტი) სახსრის ქრონიკული მდგომარეობაა, რომლის დროსაც სახსრის ხრტილი თანდათან თხელდება და სახსარში ცვლილებები ვითარდება. ყველაზე ხშირად მუხლი, მენჯ-ბარძაყის სახსარი, მტევნის სახსრები და ხერხემალი ზიანდება. ჩვეულებრივი ნიშნებია ტკივილი მოძრაობისას, დილით სიხისტე და მოძრაობის შეზღუდვა.",
          "ართროზი ასაკთან ერთად უფრო ხშირია, მაგრამ მას შეიძლება ხელი შეუწყოს ძველმა ტრავმამ, ჭარბმა წონამ ან სახსრის გადატვირთვამ. ვარჯიში ართროზის მართვის ერთ-ერთი მთავარი ნაწილია, ხოლო დიაგნოზსა და მედიკამენტურ მკურნალობას ექიმი განსაზღვრავს.",
        ],
        helps: [
          "ბარძაყის, წვივისა და მენჯის კუნთების გაძლიერება, რომლებიც სახსარს იცავს",
          "სახსრის მოძრაობის შენარჩუნება და სიხისტის შემცირება",
          "სიარული, სკამიდან ადგომა და კიბეზე ასვლა-ჩამოსვლა ნაკლები დატვირთვით",
          "წონასწორობა და დაცემის რისკის შემცირება",
          "ისეთი ვარჯიშების შერჩევა, რომლებიც ტკივილს არ ამწვავებს",
          "სახლში შესასრულებელი ვარჯიშების პროგრამა, რომელსაც ვიზიტებს შორის აგრძელებთ",
        ],
        home:
          "ართროზის დროს ყველაზე რთული ხშირად ყოველდღიური მოძრაობებია: დაბალი სკამიდან ადგომა, კიბე, აბაზანაში შესვლა. სახლში ფიზიოთერაპევტი ხედავს, სად გიჭირთ, და ვარჯიშებს ისე არჩევს, რომ მათი შესრულება ყოველდღე შეძლოთ საკუთარ სახლში, სპეციალური აღჭურვილობის გარეშე.",
        plan:
          "პირველ ვიზიტზე ფიზიოთერაპევტი აფასებს სახსრის მოძრაობას, კუნთების ძალასა და სიარულს და გეცნობათ ექიმის დასკვნასა და რენტგენის შედეგებს, თუ გაქვთ. დატვირთვა თანდათან იზრდება, თქვენი შეგრძნებებისა და ექიმის მითითებების გათვალისწინებით.",
        caution:
          "თუ სახსარი უეცრად შესივდა, გაწითლდა და გაცხელდა, განსაკუთრებით სიცხესთან ერთად, ან დაცემის შემდეგ ფეხს ვეღარ ადგამთ, ჯერ ექიმს მიმართეთ. ძლიერი ტრავმის ან უეცარი, აუტანელი ტკივილის დროს დარეკეთ 112-ზე.",
        faq: [
          {
            question: "ართროზის დროს ვარჯიში ზიანს ხომ არ მიაყენებს სახსარს?",
            answer:
              "სწორად შერჩეული ვარჯიში ართროზის მართვის ერთ-ერთი მთავარი ნაწილია. ფიზიოთერაპევტი ვარჯიშებს თქვენს მდგომარეობას არგებს და დატვირთვას თანდათან ზრდის. ვარჯიშის შემდეგ მცირე დისკომფორტი შეიძლება იგრძნოთ, მაგრამ თუ ტკივილი ძლიერდება ან დიდხანს გრძელდება, ფიზიოთერაპევტს უთხარით.",
          },
          {
            question: "რომელ სახსრებზე მუშაობთ?",
            answer:
              "ყველაზე ხშირად მუხლის, მენჯ-ბარძაყისა და მხრის სახსრებზე. პირველ ვიზიტზე ფიზიოთერაპევტი აფასებს, რომელი სახსარი და რომელი მოძრაობა გიჭირთ ყველაზე მეტად.",
          },
          {
            question: "თუ ენდოპროთეზირება მაქვს დაგეგმილი, შეიძლება თუ არა ვარჯიში ოპერაციამდე?",
            answer:
              "დიახ, თუ ქირურგი არ არის წინააღმდეგი. ოპერაციამდე ვარჯიში კუნთებს ამზადებს, ხოლო ოპერაციის შემდეგ რეაბილიტაციას ცალკე გვერდზე აღვწერთ: ენდოპროთეზირების შემდგომი რეაბილიტაცია.",
          },
        ],
      },
      ru: {
        conditionTitle: "Артроз и боль в суставах",
        title: "Артроз и боль в суставах: физиотерапия на дому в Тбилиси",
        description:
          "Артроз коленного, тазобедренного и плечевого сустава: физиотерапия на дому в Тбилиси. Упражнения для облегчения боли, подвижности сустава и ходьбы.",
        focus:
          "При артрозе физиотерапевт работает с пациентом над укреплением мышц вокруг сустава, сохранением подвижности и облегчением повседневных движений. Цель в том, чтобы человек мог ходить, садиться, вставать и подниматься по лестнице с меньшей болью.",
        aboutHeading: "Что такое артроз",
        about: [
          "Артроз (остеоартрит) является хроническим состоянием сустава, при котором суставной хрящ постепенно истончается и в суставе развиваются изменения. Чаще всего страдают колено, тазобедренный сустав, суставы кисти и позвоночник. Обычные признаки: боль при движении, утренняя скованность и ограничение движений.",
          "С возрастом артроз встречается чаще, но ему могут способствовать старая травма, лишний вес или перегрузка сустава. Упражнения являются одной из главных частей лечения артроза, а диагноз и лекарственное лечение определяет врач.",
        ],
        helps: [
          "Укрепление мышц бедра, голени и таза, которые защищают сустав",
          "Сохранение подвижности сустава и уменьшение скованности",
          "Ходьба, вставание со стула и лестница с меньшей нагрузкой",
          "Равновесие и снижение риска падений",
          "Подбор упражнений, которые не усиливают боль",
          "Программа упражнений на дом, которую вы продолжаете между визитами",
        ],
        home:
          "При артрозе труднее всего часто даются повседневные движения: встать с низкого стула, подняться по лестнице, зайти в ванну. Дома физиотерапевт видит, где вам трудно, и подбирает упражнения так, чтобы вы могли выполнять их каждый день у себя дома без специального оборудования.",
        plan:
          "На первом визите физиотерапевт оценивает подвижность сустава, силу мышц и ходьбу и знакомится с заключением врача и рентгеновскими снимками, если они есть. Нагрузку увеличивают постепенно, с учётом ваших ощущений и указаний врача.",
        caution:
          "Если сустав внезапно опух, покраснел и стал горячим, особенно вместе с температурой, или после падения вы не можете наступить на ногу, сначала обратитесь к врачу. При сильной травме или внезапной нестерпимой боли звоните 112.",
        faq: [
          {
            question: "Не навредят ли упражнения суставу при артрозе?",
            answer:
              "Правильно подобранные упражнения являются одной из главных частей лечения артроза. Физиотерапевт подбирает их под ваше состояние и постепенно увеличивает нагрузку. После занятия возможен небольшой дискомфорт, но если боль усиливается или долго не проходит, скажите физиотерапевту.",
          },
          {
            question: "С какими суставами вы работаете?",
            answer:
              "Чаще всего с коленным, тазобедренным и плечевым суставами. На первом визите физиотерапевт оценит, какой сустав и какие движения даются вам труднее всего.",
          },
          {
            question: "Если мне предстоит эндопротезирование, можно ли заниматься до операции?",
            answer:
              "Да, если хирург не возражает. Упражнения до операции готовят мышцы, а реабилитацию после операции мы описываем на отдельной странице о восстановлении после замены сустава.",
          },
        ],
      },
      en: {
        conditionTitle: "Arthrosis and joint pain",
        title: "Arthrosis and Joint Pain: Physiotherapy at Home in Tbilisi",
        description:
          "Knee, hip and shoulder arthrosis: physiotherapy at home in Tbilisi. Exercise to ease pain, keep the joint moving and make walking easier.",
        focus:
          "With arthrosis, the physiotherapist works with the patient on strengthening the muscles around the joint, keeping it moving and making everyday movements easier. The aim is to walk, sit down, stand up and climb stairs with less pain.",
        aboutHeading: "What arthrosis is",
        about: [
          "Arthrosis (osteoarthritis) is a long-term joint condition in which the joint cartilage gradually thins and the joint changes. It most often affects the knee, the hip, the joints of the hand and the spine. Usual signs are pain on movement, stiffness in the morning and reduced movement.",
          "Arthrosis becomes more common with age, but an old injury, extra weight or overloading the joint can contribute. Exercise is one of the main parts of managing arthrosis, while the diagnosis and any medication are decided by the doctor.",
        ],
        helps: [
          "Strengthening the thigh, calf and hip muscles that protect the joint",
          "Keeping the joint moving and reducing stiffness",
          "Walking, standing up from a chair and using stairs with less strain",
          "Balance and a lower risk of falls",
          "Choosing exercises that don't make the pain worse",
          "A home exercise programme to continue between visits",
        ],
        home:
          "With arthrosis, the hardest things are often everyday movements: getting up from a low chair, the stairs, getting into the bath. At home the physiotherapist sees where you struggle and picks exercises you can do every day in your own home, without special equipment.",
        plan:
          "At the first visit the physiotherapist assesses the joint's movement, muscle strength and walking, and reads the doctor's report and any X-rays you have. The load increases gradually, guided by how you feel and by the doctor's advice.",
        caution:
          "If a joint suddenly becomes swollen, red and hot, especially with a fever, or you can't put weight on the leg after a fall, see a doctor first. After a serious injury or with sudden, unbearable pain, call 112.",
        faq: [
          {
            question: "Can exercise harm a joint with arthrosis?",
            answer:
              "Well-chosen exercise is one of the main parts of managing arthrosis. The physiotherapist fits the exercises to your condition and increases the load gradually. Some mild discomfort after exercise can happen, but if the pain gets worse or lasts a long time, tell the physiotherapist.",
          },
          {
            question: "Which joints do you work with?",
            answer:
              "Most often the knee, hip and shoulder. At the first visit the physiotherapist assesses which joint and which movements are hardest for you.",
          },
          {
            question: "If I'm waiting for a joint replacement, can I exercise before the operation?",
            answer:
              "Yes, if the surgeon agrees. Exercise before the operation prepares the muscles, and rehabilitation after it is described on a separate page about recovery after joint replacement.",
          },
        ],
      },
    },
  },
  {
    slug: "bavshvis-fizioterapia",
    copy: {
      ka: {
        conditionTitle: "ბავშვის ფიზიოთერაპია სახლში",
        title: "ბავშვის ფიზიოთერაპია სახლში, თბილისში: ჩვილები და პატარა ბავშვები",
        description:
          "ჩვილისა და პატარა ბავშვის ფიზიოთერაპია ბინაზე, თბილისში: თავის დაჭერა, გადაბრუნება, ჯდომა, ცოცვა და პირველი ნაბიჯები, თამაშის ფორმით.",
        focus:
          "ბავშვის ფიზიოთერაპია ჩვილებსა და პატარა ბავშვებში მოძრაობის განვითარებას უჭერს მხარს: თავის დაჭერას, გადაბრუნებას, ჯდომას, ცოცვასა და პირველ ნაბიჯებს. ვარჯიში თამაშის ფორმით მიმდინარეობს, ხოლო მშობელი სწავლობს, როგორ დაეხმაროს ბავშვს ყოველდღე.",
        aboutHeading: "როდის შეიძლება დასჭირდეს ბავშვს ფიზიოთერაპია",
        about: [
          "თითოეული ბავშვი თავისი ტემპით ვითარდება. ზოგჯერ პედიატრი ან ბავშვთა ნევროლოგი შენიშნავს, რომ ბავშვი ახალ მოძრაობებს ასაკისთვის მოსალოდნელზე გვიან სწავლობს, მისი კუნთები ზედმეტად მოდუნებული ან დაჭიმულია, ან სხეულის ერთ მხარეს მეორეზე მეტად იყენებს, მაგალითად თავს მუდამ ერთ მხარეს აბრუნებს.",
          "ასეთ შემთხვევაში ექიმმა შეიძლება ფიზიოთერაპია გირჩიოთ. დიაგნოზს და გამოკვლევებს ექიმი განსაზღვრავს, ფიზიოთერაპევტი კი მის რეკომენდაციებზე დაყრდნობით მუშაობს.",
        ],
        helps: [
          "თავის დაჭერა და მუცელზე წოლა",
          "გადაბრუნება, ჯდომა და ცოცვა",
          "ფეხზე დადგომა და პირველი ნაბიჯები",
          "წონასწორობა და მოძრაობების კოორდინაცია",
          "სხეულის ორივე მხარის თანაბარი გამოყენება",
          "მშობლისთვის იმის ჩვენება, როგორ ეჭიროს, აჩვენოს სათამაშო და ივარჯიშოს ბავშვთან ყოველდღიურად",
        ],
        home:
          "სახლში ბავშვი უფრო მშვიდადაა: ნაცნობ ოთახში, საკუთარ სათამაშოებთან და მშობლის გვერდით. ფიზიოთერაპევტი ხედავს, სად თამაშობს და სძინავს ბავშვს, და ურჩევს მშობელს, როგორ გამოიყენოს ყოველდღიური მომენტები, მაგალითად ჩაცმა და თამაში, ვარჯიშისთვის. მშობელს გზაში დრო არ ეკარგება და ბავშვს ძილის რეჟიმი არ ერღვევა.",
        plan:
          "პირველ ვიზიტზე ფიზიოთერაპევტი ეცნობა პედიატრის ან ნევროლოგის დასკვნას, აკვირდება ბავშვის მოძრაობას თამაშის დროს და მშობელთან ერთად ადგენს მიზნებს. სეანსის დრო ბავშვის ძილისა და კვების რეჟიმს ერგება.",
        caution:
          "ბინაზე ფიზიოთერაპია გეგმური მომსახურებაა. თუ ბავშვმა უკვე ნასწავლი უნარები დაკარგა, მიმართეთ პედიატრს. კრუნჩხვის, სუნთქვის გაძნელების, ძალიან მაღალი სიცხის ან უჩვეულო მოდუნების დროს დაუყოვნებლივ დარეკეთ 112-ზე.",
        faq: [
          {
            question: "საჭიროა თუ არა ექიმის მიმართვა ბავშვის ფიზიოთერაპიისთვის?",
            answer:
              "გირჩევთ, ჯერ პედიატრს ან ბავშვთა ნევროლოგს მიმართოთ. ის შეაფასებს ბავშვის განვითარებას და გეტყვით, საჭიროა თუ არა ფიზიოთერაპია. თუ დასკვნა გაქვთ, პირველ ვიზიტზე მოამზადეთ.",
          },
          {
            question: "რამდენი თვის ბავშვთან შეიძლება ვარჯიში?",
            answer:
              "ფიზიოთერაპია ჩვილობის ასაკიდანვე შეიძლება, თუ ექიმმა ურჩია. ვარჯიშები ბავშვის ასაკსა და განვითარების ეტაპს ერგება და თამაშის ფორმით ტარდება.",
          },
          {
            question: "რა უნდა გააკეთოს მშობელმა ვიზიტებს შორის?",
            answer:
              "ფიზიოთერაპევტი გაჩვენებთ რამდენიმე მარტივ ვარჯიშს, რომლებიც ყოველდღიურ თამაშსა და მოვლაში ჯდება. ბავშვისთვის ყველაზე მეტად სწორედ ყოველდღიური პრაქტიკა მნიშვნელოვანია.",
          },
        ],
      },
      ru: {
        conditionTitle: "Детская физиотерапия на дому",
        title: "Детская физиотерапия на дому в Тбилиси: малыши и маленькие дети",
        description:
          "Физиотерапия для малышей и маленьких детей на дому в Тбилиси: удержание головы, перевороты, сидение, ползание и первые шаги в игровой форме.",
        focus:
          "Детская физиотерапия поддерживает двигательное развитие малышей и маленьких детей: удержание головы, перевороты, сидение, ползание и первые шаги. Занятия проходят в игровой форме, а родители учатся помогать ребёнку каждый день.",
        aboutHeading: "Когда ребёнку может понадобиться физиотерапия",
        about: [
          "Каждый ребёнок развивается в своём темпе. Иногда педиатр или детский невролог замечает, что ребёнок осваивает новые движения позже, чем ожидается для его возраста, мышцы слишком расслаблены или напряжены, или он пользуется одной стороной тела больше другой, например всё время поворачивает голову в одну сторону.",
          "В таких случаях врач может порекомендовать физиотерапию. Диагноз и обследования определяет врач, а физиотерапевт работает по его рекомендациям.",
        ],
        helps: [
          "Удержание головы и лежание на животе",
          "Перевороты, сидение и ползание",
          "Вставание на ножки и первые шаги",
          "Равновесие и координация движений",
          "Равномерное использование обеих сторон тела",
          "Обучение родителей тому, как держать ребёнка, показывать игрушку и заниматься с ним каждый день",
        ],
        home:
          "Дома ребёнок спокойнее: в знакомой комнате, со своими игрушками и рядом с родителем. Физиотерапевт видит, где ребёнок играет и спит, и подсказывает родителям, как использовать повседневные моменты, например одевание и игру, для занятий. Родителям не нужно тратить время на дорогу, а у ребёнка не сбивается режим сна.",
        plan:
          "На первом визите физиотерапевт знакомится с заключением педиатра или невролога, наблюдает за движениями ребёнка во время игры и вместе с родителями ставит цели. Время занятия подстраивают под режим сна и кормления.",
        caution:
          "Физиотерапия на дому является плановой услугой. Если ребёнок потерял уже освоенные навыки, обратитесь к педиатру. При судорогах, затруднённом дыхании, очень высокой температуре или необычной вялости сразу звоните 112.",
        faq: [
          {
            question: "Нужно ли направление врача для детской физиотерапии?",
            answer:
              "Советуем сначала обратиться к педиатру или детскому неврологу. Он оценит развитие ребёнка и скажет, нужна ли физиотерапия. Если есть заключение, подготовьте его к первому визиту.",
          },
          {
            question: "С какого возраста можно заниматься?",
            answer:
              "Физиотерапия возможна уже в младенчестве, если её рекомендовал врач. Упражнения подбирают по возрасту и этапу развития ребёнка и проводят в игровой форме.",
          },
          {
            question: "Что делать родителям между визитами?",
            answer:
              "Физиотерапевт покажет несколько простых упражнений, которые легко встроить в игру и уход. Для ребёнка важнее всего именно ежедневная практика.",
          },
        ],
      },
      en: {
        conditionTitle: "Physiotherapy for babies and children at home",
        title: "Physiotherapy for Babies and Young Children at Home in Tbilisi",
        description:
          "Home physiotherapy for babies and young children in Tbilisi: head control, rolling, sitting, crawling and first steps, through play.",
        focus:
          "Children's physiotherapy supports movement development in babies and young children: head control, rolling, sitting, crawling and first steps. Sessions are play-based, and parents learn how to help their child every day.",
        aboutHeading: "When a child may need physiotherapy",
        about: [
          "Every child develops at their own pace. Sometimes a paediatrician or child neurologist notices that a child learns new movements later than expected for their age, that their muscles are too floppy or too tight, or that they use one side of the body more than the other, for example always turning the head the same way.",
          "In those cases the doctor may recommend physiotherapy. The doctor decides on the diagnosis and any tests, and the physiotherapist works from their recommendations.",
        ],
        helps: [
          "Head control and lying on the tummy",
          "Rolling, sitting and crawling",
          "Standing and first steps",
          "Balance and coordination",
          "Using both sides of the body evenly",
          "Showing parents how to hold the child, offer toys and practise together every day",
        ],
        home:
          "At home a child is calmer: in a familiar room, with their own toys and a parent beside them. The physiotherapist sees where the child plays and sleeps, and shows parents how to use everyday moments, like dressing and play, for practice. Parents don't lose time travelling, and the child's sleep routine stays the same.",
        plan:
          "At the first visit the physiotherapist reads the paediatrician's or neurologist's report, watches how the child moves during play and sets goals together with the parents. Sessions are timed around the child's sleep and feeding.",
        caution:
          "Physiotherapy at home is a planned service. If a child loses skills they had already learned, see the paediatrician. With seizures, difficulty breathing, a very high fever or unusual floppiness or drowsiness, call 112 straight away.",
        faq: [
          {
            question: "Do we need a doctor's referral for children's physiotherapy?",
            answer:
              "We suggest seeing a paediatrician or child neurologist first. They will assess the child's development and tell you whether physiotherapy is needed. If you have their report, have it ready for the first visit.",
          },
          {
            question: "From what age can a child have physiotherapy?",
            answer:
              "Physiotherapy can start in infancy if the doctor recommends it. Exercises are matched to the child's age and stage of development and done through play.",
          },
          {
            question: "What should parents do between visits?",
            answer:
              "The physiotherapist shows you a few simple exercises that fit into everyday play and care. For a child, daily practice matters most.",
          },
        ],
      },
    },
  },
  {
    slug: "gapantuli-sklerozi",
    copy: {
      ka: {
        conditionTitle: "გაფანტული სკლეროზი",
        title: "გაფანტული სკლეროზი: რეაბილიტაცია და ფიზიოთერაპია სახლში, თბილისში",
        description:
          "გაფანტული სკლეროზის დროს ფიზიოთერაპია ბინაზე, თბილისში: სიარული, წონასწორობა, ძალა, დაღლილობის მართვა და დაცემის პრევენცია.",
        focus:
          "გაფანტული სკლეროზის დროს ფიზიოთერაპევტი პაციენტთან მუშაობს სიარულზე, წონასწორობაზე, კუნთების ძალასა და ყოველდღიური აქტივობის შენარჩუნებაზე. ვარჯიშები ისე იგეგმება, რომ პაციენტი ზედმეტად არ დაიღალოს და ენერგია დღის საქმეებისთვისაც დარჩეს.",
        aboutHeading: "რა არის გაფანტული სკლეროზი",
        about: [
          "გაფანტული სკლეროზი (მრავლობითი სკლეროზი) ცენტრალური ნერვული სისტემის ქრონიკული დაავადებაა, რომლის დროსაც იმუნური სისტემა ნერვული ბოჭკოების გარსს აზიანებს. ნიშნები ადამიანიდან ადამიანზე განსხვავდება: შეიძლება იყოს ფეხების სისუსტე, დაბუჟება, წონასწორობის დარღვევა, კუნთების დაჭიმულობა (სპასტიკა) და ძლიერი დაღლილობა.",
          "დაავადება ხშირად ტალღისებურად მიმდინარეობს: გამწვავების პერიოდებს შედარებით მშვიდი პერიოდები ცვლის. მკურნალობას ნევროლოგი ნიშნავს, ფიზიოთერაპია კი გეხმარებათ, შეინარჩუნოთ მოძრაობა და დამოუკიდებლობა.",
        ],
        helps: [
          "სიარული და, საჭიროების შემთხვევაში, დამხმარე საშუალების შერჩევა და მისი სწორად გამოყენება",
          "წონასწორობა და დაცემის რისკის შემცირება",
          "ფეხებისა და ტანის კუნთების ძალა",
          "დაჭიმული კუნთების გაჭიმვა და სახსრების მოძრაობის შენარჩუნება",
          "დაღლილობის მართვა: ვარჯიშისა და დასვენების გონივრული განაწილება დღის განმავლობაში",
          "საწოლიდან, სკამიდან და უნიტაზიდან უსაფრთხოდ ადგომა",
        ],
        home:
          "გაფანტული სკლეროზის დროს გზა კლინიკამდე და უკან შეიძლება იმდენად დამღლელი იყოს, რომ ვარჯიშისთვის ძალა აღარ დარჩეს. სახლში ფიზიოთერაპევტი ვარჯიშს იქ ატარებს, სადაც პაციენტი ცხოვრობს, ხედავს დაცემის საფრთხეებს და ვარჯიშებს ისე არჩევს, რომ მათი შესრულება დამოუკიდებლადაც შეძლოს.",
        plan:
          "პირველ ვიზიტზე ფიზიოთერაპევტი ეცნობა ნევროლოგის დასკვნას და აფასებს სიარულს, წონასწორობასა და ძალას. დატვირთვა პაციენტის იმ დღის მდგომარეობას ერგება. ბევრს სიცხე და ცხელი ამინდი უარესად აგრძნობინებს თავს, ამიტომ ვარჯიში გრილ ოთახში და დასვენების პაუზებით ტარდება.",
        caution:
          "თუ ახალი ნიშნები გამოჩნდა ან ძველი მკვეთრად გაუარესდა, მაგალითად მხედველობა დაგიქვეითდათ, ახალი სისუსტე ან დაბუჟება გაჩნდა და დღეზე მეტხანს გრძელდება, ნევროლოგს მიმართეთ. სხეულის ერთი მხარის უეცარი სისუსტის, მეტყველების დარღვევის ან სუნთქვის გაძნელების დროს დარეკეთ 112-ზე.",
        faq: [
          {
            question: "შეიძლება თუ არა ვარჯიში გამწვავების დროს?",
            answer:
              "გამწვავების დროს დატვირთვა ჩვეულებრივ მცირდება ან ვარჯიში დროებით ჩერდება. რა და როდის შეიძლება, ნევროლოგთან შეათანხმეთ. ფიზიოთერაპევტი პროგრამას თქვენს მდგომარეობას არგებს.",
          },
          {
            question: "დაღლილობა ხომ არ გაძლიერდება ვარჯიშისგან?",
            answer:
              "სწორად დაგეგმილი ვარჯიში დაღლილობას არ უნდა ამძაფრებდეს. ფიზიოთერაპევტი ვარჯიშს მოკლე ნაწილებად ყოფს, პაუზებს ითვალისწინებს და გასწავლით, როგორ განაწილოთ ენერგია დღის განმავლობაში.",
          },
          {
            question: "როგორ შევინარჩუნოთ სიარული?",
            answer:
              "რეგულარული ვარჯიში ძალაზე, წონასწორობასა და სიარულზე ეხმარება მოძრაობის შენარჩუნებას. თუ საჭიროა, ფიზიოთერაპევტი შეგირჩევთ ხელჯოხს ან სხვა დამხმარე საშუალებას და გასწავლით მისით სიარულს.",
          },
        ],
      },
      ru: {
        conditionTitle: "Рассеянный склероз",
        title: "Рассеянный склероз: реабилитация и физиотерапия на дому в Тбилиси",
        description:
          "Физиотерапия на дому в Тбилиси при рассеянном склерозе: ходьба, равновесие, сила, управление усталостью и профилактика падений.",
        focus:
          "При рассеянном склерозе физиотерапевт работает с пациентом над ходьбой, равновесием, мышечной силой и сохранением повседневной активности. Занятия планируют так, чтобы пациент не переутомлялся и у него оставались силы на дела в течение дня.",
        aboutHeading: "Что такое рассеянный склероз",
        about: [
          "Рассеянный склероз является хроническим заболеванием центральной нервной системы, при котором иммунная система повреждает оболочку нервных волокон. Проявления у всех разные: слабость в ногах, онемение, нарушение равновесия, напряжение мышц (спастичность) и сильная усталость.",
          "Заболевание часто протекает волнообразно: периоды обострения сменяются относительно спокойными периодами. Лечение назначает невролог, а физиотерапия помогает сохранить движения и самостоятельность.",
        ],
        helps: [
          "Ходьба и, если нужно, подбор средства опоры и обучение правильно им пользоваться",
          "Равновесие и снижение риска падений",
          "Сила мышц ног и корпуса",
          "Растяжение напряжённых мышц и сохранение подвижности суставов",
          "Управление усталостью: разумное распределение нагрузки и отдыха в течение дня",
          "Безопасное вставание с кровати, стула и унитаза",
        ],
        home:
          "При рассеянном склерозе дорога в клинику и обратно может так утомить, что на сами занятия не останется сил. Дома физиотерапевт занимается там, где пациент живёт, видит, где есть риск упасть, и подбирает упражнения так, чтобы их можно было выполнять и самостоятельно.",
        plan:
          "На первом визите физиотерапевт знакомится с заключением невролога и оценивает ходьбу, равновесие и силу. Нагрузку подстраивают под самочувствие пациента в этот день. Многим хуже от жары и высокой температуры, поэтому занятия проводят в прохладной комнате и с паузами на отдых.",
        caution:
          "Если появились новые симптомы или старые резко усилились, например ухудшилось зрение, появились новая слабость или онемение и держатся дольше суток, обратитесь к неврологу. При внезапной слабости одной стороны тела, нарушении речи или затруднённом дыхании звоните 112.",
        faq: [
          {
            question: "Можно ли заниматься во время обострения?",
            answer:
              "Во время обострения нагрузку обычно снижают или занятия временно прекращают. Что и когда можно, согласуйте с неврологом. Физиотерапевт подстроит программу под ваше состояние.",
          },
          {
            question: "Не усилится ли усталость от занятий?",
            answer:
              "Правильно спланированные занятия не должны усиливать усталость. Физиотерапевт делит занятие на короткие части, предусматривает паузы и учит распределять силы в течение дня.",
          },
          {
            question: "Как сохранить способность ходить?",
            answer:
              "Регулярные упражнения на силу, равновесие и ходьбу помогают сохранять подвижность. Если нужно, физиотерапевт подберёт трость или другое средство опоры и научит ходить с ним.",
          },
        ],
      },
      en: {
        conditionTitle: "Multiple sclerosis",
        title: "Multiple Sclerosis: Rehabilitation and Physiotherapy at Home in Tbilisi",
        description:
          "Home physiotherapy for multiple sclerosis in Tbilisi: walking, balance, strength, managing fatigue and preventing falls.",
        focus:
          "With multiple sclerosis, the physiotherapist works with the patient on walking, balance, muscle strength and keeping up everyday activity. Sessions are planned so the patient doesn't become overtired and still has energy left for the day.",
        aboutHeading: "What multiple sclerosis is",
        about: [
          "Multiple sclerosis is a long-term condition of the central nervous system in which the immune system damages the coating of nerve fibres. Symptoms differ from person to person: weak legs, numbness, problems with balance, tight muscles (spasticity) and heavy fatigue.",
          "The condition often comes in waves: relapses alternate with calmer periods. The neurologist prescribes treatment, and physiotherapy helps keep movement and independence.",
        ],
        helps: [
          "Walking and, if needed, choosing a walking aid and learning to use it well",
          "Balance and a lower risk of falls",
          "Strength in the legs and trunk",
          "Stretching tight muscles and keeping the joints moving",
          "Managing fatigue: spreading activity and rest sensibly through the day",
          "Getting up safely from the bed, a chair and the toilet",
        ],
        home:
          "With multiple sclerosis, the trip to a clinic and back can be so tiring that there's no energy left for the exercise itself. At home the physiotherapist works where the patient lives, sees where a fall could happen and chooses exercises the patient can also do on their own.",
        plan:
          "At the first visit the physiotherapist reads the neurologist's report and assesses walking, balance and strength. The load is matched to how the patient feels that day. Many people feel worse in heat or with a raised temperature, so sessions take place in a cool room with breaks for rest.",
        caution:
          "If new symptoms appear or old ones get much worse, for example your eyesight drops or new weakness or numbness lasts more than a day, see your neurologist. With sudden weakness on one side of the body, trouble speaking or difficulty breathing, call 112.",
        faq: [
          {
            question: "Can I exercise during a relapse?",
            answer:
              "During a relapse the load is usually reduced or exercise is paused for a while. Agree with your neurologist on what is possible and when. The physiotherapist adjusts the programme to your condition.",
          },
          {
            question: "Will exercise make my fatigue worse?",
            answer:
              "Well-planned exercise shouldn't make fatigue worse. The physiotherapist splits the session into short parts, builds in breaks and shows you how to spread your energy through the day.",
          },
          {
            question: "How can I keep walking?",
            answer:
              "Regular exercise for strength, balance and walking helps keep you moving. If needed, the physiotherapist helps choose a cane or another walking aid and teaches you to walk with it.",
          },
        ],
      },
    },
  },
  {
    slug: "motekhilobis-shemdeg",
    copy: {
      ka: {
        conditionTitle: "ხელისა და ფეხის მოტეხილობის შემდგომი რეაბილიტაცია",
        title: "მოტეხილობის შემდეგ რეაბილიტაცია სახლში, თბილისში: თაბაშირის მოხსნის შემდეგ",
        description:
          "ხელის, მაჯის, წვივის, კოჭის და სხვა მოტეხილობის შემდეგ რეაბილიტაცია ბინაზე, თბილისში: სახსრის მოძრაობა, კუნთების ძალა და სიარული თაბაშირის მოხსნის შემდეგ.",
        focus:
          "მოტეხილობის შემდეგ, როცა თაბაშირი ან ორთეზი მოიხსნება, სახსარი ხშირად გაშეშებულია და კუნთები დასუსტებულია. ფიზიოთერაპევტი პაციენტთან მუშაობს სახსრის მოძრაობის აღდგენაზე, კუნთების ძალაზე და ყოველდღიურ მოძრაობებში დაბრუნებაზე, ტრავმატოლოგის მიერ დაშვებულ ფარგლებში.",
        aboutHeading: "რა ხდება მოტეხილობის შემდეგ",
        about: [
          "მოტეხილი ძვალი რომ სწორად შეხორცდეს, მას ხშირად თაბაშირით, ორთეზით ან ოპერაციით აფიქსირებენ. რამდენიმე კვირის უმოძრაობის შემდეგ ახლომდებარე სახსრები იშეშება, კუნთები სუსტდება, შეიძლება დარჩეს შეშუპება და მოძრაობისას ტკივილი.",
          "ყველაზე ხშირად რეაბილიტაცია სჭირდება მაჯის, ხელის, მხრის, წვივისა და კოჭის მოტეხილობებს. ბარძაყის ყელის მოტეხილობაზე ცალკე გვერდზე ვწერთ, რადგან იქ გეგმა განსხვავებულია.",
        ],
        helps: [
          "გაშეშებული სახსრის მოძრაობის ეტაპობრივი აღდგენა",
          "დასუსტებული კუნთების ძალა",
          "შეშუპებისა და ტკივილის შემცირება ვარჯიშითა და სწორი პოზიციით",
          "ფეხის მოტეხილობის შემდეგ სიარული ყავარჯნებით და ექიმის თანხმობით ყავარჯნების გარეშე",
          "ხელის მოტეხილობის შემდეგ მტევნის მოძრაობები: ჩაჭიდება, წერა, ჩაცმა და ჭამა",
          "სახლში შესასრულებელი ვარჯიშების პროგრამა",
        ],
        home:
          "ფეხის მოტეხილობის შემდეგ, როცა ჯერ კიდევ ყავარჯნებით დადიხართ, კლინიკამდე მისვლა რთულია, განსაკუთრებით კიბით ან ლიფტის გარეშე. სახლში ფიზიოთერაპევტი ავარჯიშებს იმ მოძრაობებს, რომლებიც ყოველდღიურად გჭირდებათ, მაგალითად კიბეზე ასვლას ყავარჯნებით ან ჩაცმას, და ხედავს, სად გიჭირთ ყველაზე მეტად.",
        plan:
          "რა დატვირთვაა დასაშვები და როდის შეიძლება ვარჯიშის დაწყება, ტრავმატოლოგი განსაზღვრავს. პირველ ვიზიტზე ფიზიოთერაპევტი ეცნობა ექიმის მითითებებსა და რენტგენის შედეგებს და აფასებს სახსრის მოძრაობასა და ძალას. დატვირთვა თანდათან იზრდება.",
        caution:
          "თუ ტკივილი ძლიერდება, თითები ბუჟდება, ცივდება ან ფერს იცვლის, ან ოპერაციის ჭრილობა გაწითლდა და სიცხე მოგეცათ, მიმართეთ ტრავმატოლოგს. წვივის უეცარი შეშუპების, მკერდის ტკივილის ან სუნთქვის გაძნელების დროს დარეკეთ 112-ზე.",
        faq: [
          {
            question: "როდის შეიძლება ვარჯიშის დაწყება?",
            answer:
              "ხშირად თაბაშირის ან ორთეზის მოხსნის შემდეგ, ზოგჯერ უფრო ადრეც, მაგალითად ოპერაციის შემდეგ. ეს მოტეხილობასა და მკურნალობაზეა დამოკიდებული, ამიტომ დრო ტრავმატოლოგთან შეათანხმეთ.",
          },
          {
            question: "ნორმალურია, რომ თაბაშირის მოხსნის შემდეგ სახსარი არ იხრება?",
            answer:
              "უმოძრაობის შემდეგ სახსრის გაშეშება და კუნთების სისუსტე ხშირია. ვარჯიშით მოძრაობა ეტაპობრივად ბრუნდება. თუ ტკივილი ან შეშუპება ძლიერდება, ექიმს აცნობეთ.",
          },
          {
            question: "ოპერაციის შემდეგაც მუშაობთ?",
            answer:
              "დიახ, თუ ძვალი ფირფიტით, ხრახნებით ან სხვა მეთოდით დაფიქსირდა. ამ შემთხვევაში ფიზიოთერაპევტი ქირურგის მითითებებს მიჰყვება: რა მოძრაობები და რა დატვირთვაა დასაშვები.",
          },
        ],
      },
      ru: {
        conditionTitle: "После перелома руки или ноги",
        title: "Реабилитация после перелома на дому в Тбилиси: после снятия гипса",
        description:
          "Реабилитация на дому в Тбилиси после перелома запястья, руки, голени, лодыжки и других переломов: подвижность сустава, сила мышц и ходьба после снятия гипса.",
        focus:
          "После перелома, когда снимают гипс или ортез, сустав часто скован, а мышцы ослаблены. Физиотерапевт работает с пациентом над восстановлением подвижности сустава, силой мышц и возвращением к повседневным движениям в пределах, которые разрешил травматолог.",
        aboutHeading: "Что происходит после перелома",
        about: [
          "Чтобы сломанная кость правильно срослась, её часто фиксируют гипсом, ортезом или во время операции. После нескольких недель без движения соседние суставы становятся скованными, мышцы слабеют, могут оставаться отёк и боль при движении.",
          "Чаще всего реабилитация нужна после переломов запястья, руки, плеча, голени и лодыжки. О переломе шейки бедра мы пишем на отдельной странице, потому что там план другой.",
        ],
        helps: [
          "Постепенное восстановление подвижности скованного сустава",
          "Сила ослабленных мышц",
          "Уменьшение отёка и боли с помощью упражнений и правильного положения",
          "После перелома ноги: ходьба на костылях и, с разрешения врача, без них",
          "После перелома руки: движения кисти, захват, письмо, одевание и еда",
          "Программа упражнений на дом",
        ],
        home:
          "После перелома ноги, пока вы ещё ходите на костылях, добраться до клиники трудно, особенно по лестнице или без лифта. Дома физиотерапевт тренирует именно те движения, которые нужны вам каждый день, например подъём по лестнице на костылях или одевание, и видит, что даётся труднее всего.",
        plan:
          "Какая нагрузка допустима и когда можно начинать упражнения, определяет травматолог. На первом визите физиотерапевт знакомится с рекомендациями врача и рентгеновскими снимками и оценивает подвижность сустава и силу. Нагрузку увеличивают постепенно.",
        caution:
          "Если боль усиливается, пальцы немеют, холодеют или меняют цвет, или операционная рана покраснела и поднялась температура, обратитесь к травматологу. При внезапном отёке голени, боли в груди или затруднённом дыхании звоните 112.",
        faq: [
          {
            question: "Когда можно начинать упражнения?",
            answer:
              "Часто после снятия гипса или ортеза, иногда и раньше, например после операции. Это зависит от перелома и лечения, поэтому время согласуйте с травматологом.",
          },
          {
            question: "Нормально ли, что после снятия гипса сустав не сгибается?",
            answer:
              "Скованность сустава и слабость мышц после неподвижности встречаются часто. С упражнениями подвижность возвращается постепенно. Если боль или отёк усиливаются, сообщите врачу.",
          },
          {
            question: "Вы работаете и после операции?",
            answer:
              "Да, если кость зафиксировали пластиной, винтами или другим способом. В этом случае физиотерапевт следует указаниям хирурга о том, какие движения и какая нагрузка допустимы.",
          },
        ],
      },
      en: {
        conditionTitle: "Rehabilitation after an arm or leg fracture",
        title: "Rehabilitation after a Fracture at Home in Tbilisi: after the Cast Comes Off",
        description:
          "Home rehabilitation in Tbilisi after a wrist, arm, lower leg, ankle or other fracture: joint movement, muscle strength and walking after the cast comes off.",
        focus:
          "After a fracture, once the cast or brace comes off, the joint is often stiff and the muscles weak. The physiotherapist works with the patient on getting the joint moving again, rebuilding strength and returning to everyday movements, within the limits the trauma surgeon sets.",
        aboutHeading: "What happens after a fracture",
        about: [
          "For a broken bone to heal in the right position, it is often held still with a cast, a brace or surgery. After a few weeks without movement, the nearby joints stiffen, the muscles weaken, and some swelling and pain on movement can remain.",
          "Rehabilitation is most often needed after fractures of the wrist, arm, shoulder, lower leg and ankle. A hip fracture has its own page, because the plan there is different.",
        ],
        helps: [
          "Gradually getting a stiff joint moving again",
          "Strength in the weakened muscles",
          "Reducing swelling and pain with exercise and good positioning",
          "After a leg fracture: walking on crutches and, once the doctor agrees, without them",
          "After an arm fracture: hand movements such as gripping, writing, dressing and eating",
          "A home exercise programme",
        ],
        home:
          "After a leg fracture, while you're still on crutches, getting to a clinic is hard, especially with stairs or no lift. At home the physiotherapist practises the movements you need every day, such as climbing stairs on crutches or getting dressed, and sees what is hardest for you.",
        plan:
          "The trauma surgeon decides how much load is allowed and when exercise can start. At the first visit the physiotherapist reads the doctor's advice and X-rays and assesses the joint's movement and strength. The load increases gradually.",
        caution:
          "If the pain gets worse, the fingers or toes go numb, cold or change colour, or an operation wound becomes red and you get a fever, see your trauma surgeon. With sudden swelling of the calf, chest pain or difficulty breathing, call 112.",
        faq: [
          {
            question: "When can exercise start?",
            answer:
              "Often once the cast or brace comes off, and sometimes earlier, for example after surgery. It depends on the fracture and the treatment, so agree on the timing with your trauma surgeon.",
          },
          {
            question: "Is it normal that the joint won't bend after the cast comes off?",
            answer:
              "Stiffness and weak muscles after a period without movement are common. With exercise, movement comes back gradually. If pain or swelling gets worse, tell your doctor.",
          },
          {
            question: "Do you also work after surgery?",
            answer:
              "Yes, if the bone was fixed with a plate, screws or another method. In that case the physiotherapist follows the surgeon's instructions on which movements and how much load are allowed.",
          },
        ],
      },
    },
  },
  {
    slug: "jvaredini-iogi",
    copy: {
      ka: {
        conditionTitle: "მუხლის ტრავმა: ჯვარედინი იოგი და მენისკი",
        title: "ჯვარედინი იოგისა და მენისკის ტრავმა: რეაბილიტაცია სახლში, თბილისში",
        description:
          "მუხლის წინა ჯვარედინი იოგის რეკონსტრუქციის ან მენისკის ოპერაციის შემდეგ რეაბილიტაცია ბინაზე, თბილისში: შეშუპება, მოძრაობა, ძალა და სიარული.",
        focus:
          "მუხლის ჯვარედინი იოგის ან მენისკის ტრავმის შემდეგ ფიზიოთერაპევტი პაციენტთან მუშაობს შეშუპების შემცირებაზე, მუხლის მოძრაობის აღდგენაზე, ბარძაყის კუნთების ძალასა და სიარულზე. ოპერაციის შემდეგ პროგრამა ეტაპობრივად მიჰყვება ქირურგის მითითებებს.",
        aboutHeading: "რა არის ჯვარედინი იოგისა და მენისკის ტრავმა",
        about: [
          "წინა ჯვარედინი იოგი მუხლის შიგნით მდებარე იოგია, რომელიც სახსარს სტაბილურობას აძლევს. ის ხშირად ზიანდება სპორტის დროს, უეცარი შემობრუნების, გაჩერების ან ხტომიდან უხერხულად დახტომისას. მენისკი მუხლის შიგნით მდებარე ხრტილოვანი ბალიშია, რომელიც შეიძლება ტრავმის დროს ან ასაკთან ერთად დაზიანდეს.",
          "ზოგ შემთხვევაში ქირურგი ოპერაციას გირჩევთ, ზოგჯერ კი მკურნალობა ვარჯიშით იწყება. ორივე შემთხვევაში ფიზიოთერაპია მკურნალობის მნიშვნელოვანი ნაწილია.",
        ],
        helps: [
          "შეშუპებისა და ტკივილის შემცირება ოპერაციის ან ტრავმის შემდეგ",
          "მუხლის სრული გაშლა და მოხრა",
          "ბარძაყისა და წვივის კუნთების ძალა, განსაკუთრებით ბარძაყის წინა კუნთის",
          "სიარული ყავარჯნებით და მათზე უარის თქმა ქირურგის თანხმობით",
          "წონასწორობა და მუხლის კონტროლი ცალ ფეხზე დგომისას",
          "მომზადება იმ ეტაპისთვის, როცა ექიმი სირბილსა და სპორტში დაბრუნებას დაუშვებს",
        ],
        home:
          "ოპერაციის შემდეგ პირველ კვირებში, როცა ყავარჯნებით დადიხართ და მუხლი შესიებულია, სახლიდან გასვლა რთულია, თუმცა სწორედ ეს პერიოდი ძალიან მნიშვნელოვანია მოძრაობის აღდგენისთვის. სახლში ფიზიოთერაპევტი გეხმარებათ, ეს ადრეული ეტაპი სწორად და უსაფრთხოდ გაიაროთ.",
        plan:
          "რეაბილიტაციის ეტაპებსა და დასაშვებ დატვირთვას ქირურგი განსაზღვრავს. პირველ ვიზიტზე ფიზიოთერაპევტი ეცნობა ოპერაციის აღწერას და ექიმის მითითებებს, აფასებს მუხლის მოძრაობას, შეშუპებასა და სიარულს. ბოლო ეტაპებზე, როცა სპორტული ვარჯიში საჭიროა, ფიზიოთერაპევტი გეტყვით, საჭიროა თუ არა სპორტული დარბაზი.",
        caution:
          "თუ მუხლი უეცრად ძლიერ შესივდა, \"დაიკეტა\" და ვეღარ შლით, ჭრილობა გაწითლდა, ან სიცხე მოგეცათ, მიმართეთ ქირურგს. წვივის უეცარი შეშუპების და ტკივილის, მკერდის ტკივილის ან სუნთქვის გაძნელების დროს დარეკეთ 112-ზე.",
        faq: [
          {
            question: "როდის უნდა დაიწყოს რეაბილიტაცია ოპერაციის შემდეგ?",
            answer:
              "ხშირად ოპერაციიდან მალევე, ქირურგის მითითებით. ადრეულ ეტაპზე ძირითადი მიზანია შეშუპების შემცირება და მუხლის მოძრაობის აღდგენა. დაწყების დრო ქირურგთან შეათანხმეთ.",
          },
          {
            question: "ოპერაციის გარეშეც მუშაობთ?",
            answer:
              "დიახ. თუ ექიმმა მკურნალობის დაწყება ვარჯიშით გირჩიათ, ფიზიოთერაპევტი მუშაობს ძალაზე, წონასწორობასა და მუხლის კონტროლზე და ექიმის რეკომენდაციებს მიჰყვება.",
          },
          {
            question: "როდის შევძლებ სპორტში დაბრუნებას?",
            answer:
              "ეს თითოეულ ადამიანთან განსხვავებულია და ქირურგი წყვეტს. ფიზიოთერაპევტი ამოწმებს ძალასა და მუხლის კონტროლს და გამზადებთ ამ ეტაპისთვის.",
          },
        ],
      },
      ru: {
        conditionTitle: "Травма колена: крестообразная связка и мениск",
        title: "Травма крестообразной связки и мениска: реабилитация на дому в Тбилиси",
        description:
          "Реабилитация на дому в Тбилиси после реконструкции передней крестообразной связки колена или операции на мениске: отёк, подвижность, сила и ходьба.",
        focus:
          "После травмы крестообразной связки или мениска физиотерапевт работает с пациентом над уменьшением отёка, восстановлением подвижности колена, силой мышц бедра и ходьбой. После операции программа идёт по этапам, по указаниям хирурга.",
        aboutHeading: "Что такое травма крестообразной связки и мениска",
        about: [
          "Передняя крестообразная связка находится внутри колена и придаёт суставу устойчивость. Она часто повреждается во время спорта, при резком повороте, остановке или неудачном приземлении после прыжка. Мениск является хрящевой прокладкой внутри колена, которая может повредиться при травме или с возрастом.",
          "В одних случаях хирург рекомендует операцию, в других лечение начинают с упражнений. В обоих случаях физиотерапия является важной частью лечения.",
        ],
        helps: [
          "Уменьшение отёка и боли после операции или травмы",
          "Полное разгибание и сгибание колена",
          "Сила мышц бедра и голени, особенно передней мышцы бедра",
          "Ходьба на костылях и отказ от них с согласия хирурга",
          "Равновесие и контроль колена при стоянии на одной ноге",
          "Подготовка к этапу, когда врач разрешит бег и возвращение в спорт",
        ],
        home:
          "В первые недели после операции, когда вы ходите на костылях, а колено отекает, выходить из дома трудно, хотя именно этот период очень важен для восстановления подвижности. Дома физиотерапевт помогает пройти этот ранний этап правильно и безопасно.",
        plan:
          "Этапы реабилитации и допустимую нагрузку определяет хирург. На первом визите физиотерапевт знакомится с описанием операции и рекомендациями врача, оценивает подвижность колена, отёк и ходьбу. На последних этапах, когда нужны спортивные упражнения, физиотерапевт скажет, нужен ли спортивный зал.",
        caution:
          "Если колено внезапно сильно опухло, \"заклинило\" и не разгибается, рана покраснела или поднялась температура, обратитесь к хирургу. При внезапном отёке и боли в голени, боли в груди или затруднённом дыхании звоните 112.",
        faq: [
          {
            question: "Когда начинать реабилитацию после операции?",
            answer:
              "Часто вскоре после операции, по указанию хирурга. На раннем этапе главные цели заключаются в уменьшении отёка и восстановлении подвижности колена. Время начала согласуйте с хирургом.",
          },
          {
            question: "Вы работаете и без операции?",
            answer:
              "Да. Если врач рекомендовал начать лечение с упражнений, физиотерапевт работает над силой, равновесием и контролем колена и следует рекомендациям врача.",
          },
          {
            question: "Когда я смогу вернуться в спорт?",
            answer:
              "У всех по-разному, и решает хирург. Физиотерапевт проверяет силу и контроль колена и готовит вас к этому этапу.",
          },
        ],
      },
      en: {
        conditionTitle: "Knee injury: cruciate ligament and meniscus",
        title: "Cruciate Ligament and Meniscus Injury: Rehabilitation at Home in Tbilisi",
        description:
          "Home rehabilitation in Tbilisi after ACL reconstruction or meniscus surgery: swelling, knee movement, strength and walking.",
        focus:
          "After a cruciate ligament or meniscus injury, the physiotherapist works with the patient on reducing swelling, getting the knee moving again, thigh strength and walking. After surgery the programme moves in stages, following the surgeon's instructions.",
        aboutHeading: "What a cruciate ligament or meniscus injury is",
        about: [
          "The anterior cruciate ligament (ACL) sits inside the knee and keeps the joint stable. It is often injured in sport, during a sudden turn or stop, or when landing badly from a jump. The meniscus is a cushion of cartilage inside the knee that can tear in an injury or with age.",
          "Sometimes the surgeon recommends an operation, and sometimes treatment starts with exercise. Either way, physiotherapy is an important part of the treatment.",
        ],
        helps: [
          "Reducing swelling and pain after surgery or injury",
          "Fully straightening and bending the knee",
          "Thigh and calf strength, especially the front thigh muscle",
          "Walking on crutches and coming off them once the surgeon agrees",
          "Balance and knee control when standing on one leg",
          "Preparing for the stage when the doctor allows running and a return to sport",
        ],
        home:
          "In the first weeks after surgery, on crutches and with a swollen knee, leaving the house is hard, yet this is a very important period for getting movement back. At home the physiotherapist helps you through this early stage correctly and safely.",
        plan:
          "The surgeon decides on the stages of rehabilitation and the load allowed. At the first visit the physiotherapist reads the operation notes and the doctor's advice and assesses knee movement, swelling and walking. In the later stages, when sport-specific training is needed, the physiotherapist will tell you whether a gym is needed.",
        caution:
          "If the knee suddenly swells a lot, locks and won't straighten, the wound turns red or you get a fever, see your surgeon. With sudden swelling and pain in the calf, chest pain or difficulty breathing, call 112.",
        faq: [
          {
            question: "When should rehabilitation start after surgery?",
            answer:
              "Often soon after the operation, as the surgeon advises. In the early stage the main aims are to reduce swelling and get the knee moving. Agree on the start with your surgeon.",
          },
          {
            question: "Do you also work without surgery?",
            answer:
              "Yes. If the doctor recommended starting with exercise, the physiotherapist works on strength, balance and knee control and follows the doctor's advice.",
          },
          {
            question: "When can I go back to sport?",
            answer:
              "It differs for everyone, and the surgeon decides. The physiotherapist checks strength and knee control and prepares you for that stage.",
          },
        ],
      },
    },
  },
  {
    slug: "mkhris-tkivili",
    copy: {
      ka: {
        conditionTitle: "მხრის ტკივილი და მხრის სახსრის შეზღუდული მოძრაობა",
        title: "მხრის ტკივილი და \"გაყინული მხარი\": ფიზიოთერაპია სახლში, თბილისში",
        description:
          "მხრის ტკივილი, \"გაყინული მხარი\" (ადჰეზიური კაფსულიტი) და მხრის სახსრის შეზღუდული მოძრაობა: ფიზიოთერაპია ბინაზე, თბილისში.",
        focus:
          "მხრის ტკივილის დროს ფიზიოთერაპევტი პაციენტთან მუშაობს ტკივილის შემსუბუქებაზე, მხრის მოძრაობის აღდგენასა და იმ კუნთების გაძლიერებაზე, რომლებიც მხარს აკონტროლებს. მიზანია, რომ ადამიანმა ისევ შეძლოს ხელის აწევა, ჩაცმა, თმის დავარცხნა და თაროდან ნივთის აღება.",
        aboutHeading: "რატომ სტკივა მხარი",
        about: [
          "მხრის ტკივილის ხშირი მიზეზებია მხრის კუნთებისა და მყესების გადატვირთვა ან დაზიანება (მაგალითად, როტატორული მანჟეტის დაზიანება), სახსრის ართროზი და \"გაყინული მხარი\", ანუ ადჰეზიური კაფსულიტი. გაყინული მხრის დროს სახსრის გარსი იჭიმება და ტკივილთან ერთად მხრის მოძრაობა თანდათან იზღუდება.",
          "მიზეზს ექიმი ადგენს, საჭიროების შემთხვევაში ულტრაბგერითი ან სხვა გამოკვლევით. ფიზიოთერაპია ექიმის დასკვნაზე დაყრდნობით იგეგმება.",
        ],
        helps: [
          "მხრის მოძრაობის ეტაპობრივი აღდგენა ტკივილის ფარგლებში",
          "მხრისა და ბეჭის კუნთების გაძლიერება",
          "ტკივილის შემსუბუქება ვარჯიშით და მანუალური ტექნიკებით",
          "ყოველდღიური მოძრაობები: ჩაცმა, დაბანა, თმის დავარცხნა, ხელის აწევა",
          "ძილის დროს მხრის სწორი პოზიცია",
          "იმ ჩვევების კორექცია, რომლებიც მხარს ტვირთავს, მაგალითად ტანადობა კომპიუტერთან",
        ],
        home:
          "მხრის ტკივილი ხშირად ხელს გიშლით ყოველდღიურ საქმეებში სახლში: ჩაცმაში, ზედა თაროსთან, ძილისას. ფიზიოთერაპევტი სახლში ხედავს, რომელი მოძრაობა გიჭირთ, და ვარჯიშებს არჩევს ისე, რომ ისინი მარტივად ჩაჯდეს თქვენს დღეში.",
        plan:
          "პირველ ვიზიტზე ფიზიოთერაპევტი ეცნობა ექიმის დასკვნას და გამოკვლევის შედეგებს, თუ გაქვთ, და აფასებს მხრის მოძრაობასა და ძალას. გაყინული მხრის დროს გაუმჯობესება ხშირად ნელა მიდის, ამიტომ მნიშვნელოვანია რეგულარული ვარჯიში სახლში.",
        caution:
          "თუ მხრის ან ხელის ტკივილს თან ახლავს მკერდის ტკივილი, სუნთქვის გაძნელება, ოფლიანობა ან გულისრევა, დაუყოვნებლივ დარეკეთ 112-ზე: ეს შეიძლება გულის პრობლემის ნიშანი იყოს. თუ დაცემის შემდეგ ხელს ვეღარ სწევთ ან მხარი დეფორმირებულია, მიმართეთ ექიმს.",
        faq: [
          {
            question: "უნდა ვამოძრაოთ მტკივანი მხარი?",
            answer:
              "უმეტეს შემთხვევაში დიახ, მაგრამ სწორად შერჩეული მოძრაობით. მხრის სრული დასვენება ხშირად სახსრის გაშეშებას იწვევს. ფიზიოთერაპევტი შეგირჩევთ ვარჯიშებს, რომლებიც ტკივილს არ ამწვავებს.",
          },
          {
            question: "რა არის \"გაყინული მხარი\"?",
            answer:
              "ეს ადჰეზიური კაფსულიტის სახელია: მხრის სახსრის გარსი იჭიმება და მოძრაობა თანდათან იზღუდება. დიაგნოზს ექიმი სვამს. ფიზიოთერაპია მოძრაობის აღდგენასა და ტკივილის მართვაზე მუშაობს.",
          },
          {
            question: "მხრის ოპერაციის შემდეგაც მუშაობთ?",
            answer:
              "დიახ. ოპერაციის შემდეგ ფიზიოთერაპევტი ქირურგის მითითებებს მიჰყვება: რა მოძრაობებია დასაშვები და როდის შეიძლება ორთეზის მოხსნა.",
          },
        ],
      },
      ru: {
        conditionTitle: "Боль в плече и ограничение движений в плечевом суставе",
        title: "Боль в плече и \"замороженное плечо\": физиотерапия на дому в Тбилиси",
        description:
          "Боль в плече, \"замороженное плечо\" (адгезивный капсулит) и ограничение движений в плечевом суставе: физиотерапия на дому в Тбилиси.",
        focus:
          "При боли в плече физиотерапевт работает с пациентом над облегчением боли, восстановлением движений плеча и укреплением мышц, которые управляют плечом. Цель в том, чтобы человек снова мог поднимать руку, одеваться, причёсываться и доставать вещи с полки.",
        aboutHeading: "Почему болит плечо",
        about: [
          "Частые причины боли в плече: перегрузка или повреждение мышц и сухожилий плеча (например, вращательной манжеты), артроз сустава и \"замороженное плечо\", то есть адгезивный капсулит. При замороженном плече капсула сустава уплотняется, и вместе с болью движения плеча постепенно ограничиваются.",
          "Причину устанавливает врач, при необходимости с помощью УЗИ или другого обследования. Физиотерапию планируют на основе заключения врача.",
        ],
        helps: [
          "Постепенное восстановление движений плеча в пределах боли",
          "Укрепление мышц плеча и лопатки",
          "Облегчение боли с помощью упражнений и мануальных техник",
          "Повседневные движения: одевание, мытьё, причёсывание, подъём руки",
          "Правильное положение плеча во время сна",
          "Коррекция привычек, которые нагружают плечо, например осанки за компьютером",
        ],
        home:
          "Боль в плече часто мешает в повседневных делах дома: одеваться, тянуться к верхней полке, спать. Дома физиотерапевт видит, какие движения даются вам трудно, и подбирает упражнения так, чтобы они легко вписались в ваш день.",
        plan:
          "На первом визите физиотерапевт знакомится с заключением врача и результатами обследований, если они есть, и оценивает движения и силу плеча. При замороженном плече улучшение часто идёт медленно, поэтому важны регулярные упражнения дома.",
        caution:
          "Если боль в плече или руке сопровождается болью в груди, затруднённым дыханием, потливостью или тошнотой, сразу звоните 112: это может быть признаком проблемы с сердцем. Если после падения вы не можете поднять руку или плечо деформировано, обратитесь к врачу.",
        faq: [
          {
            question: "Нужно ли двигать больным плечом?",
            answer:
              "В большинстве случаев да, но правильно подобранными движениями. Полный покой часто приводит к скованности сустава. Физиотерапевт подберёт упражнения, которые не усиливают боль.",
          },
          {
            question: "Что такое \"замороженное плечо\"?",
            answer:
              "Так называют адгезивный капсулит: капсула плечевого сустава уплотняется, и движения постепенно ограничиваются. Диагноз ставит врач. Физиотерапия работает над восстановлением движений и облегчением боли.",
          },
          {
            question: "Вы работаете и после операции на плече?",
            answer:
              "Да. После операции физиотерапевт следует указаниям хирурга о том, какие движения допустимы и когда можно снять ортез.",
          },
        ],
      },
      en: {
        conditionTitle: "Shoulder pain and stiff shoulder",
        title: "Shoulder Pain and Frozen Shoulder: Physiotherapy at Home in Tbilisi",
        description:
          "Shoulder pain, frozen shoulder (adhesive capsulitis) and limited shoulder movement: physiotherapy at home in Tbilisi.",
        focus:
          "With shoulder pain, the physiotherapist works with the patient on easing pain, getting the shoulder moving again and strengthening the muscles that control it. The aim is to raise the arm, get dressed, comb your hair and reach a shelf again.",
        aboutHeading: "Why a shoulder hurts",
        about: [
          "Common causes of shoulder pain are overload or injury of the shoulder muscles and tendons (for example the rotator cuff), arthrosis of the joint and frozen shoulder, or adhesive capsulitis. In a frozen shoulder the joint capsule tightens, and along with pain the shoulder gradually moves less.",
          "The doctor finds the cause, with an ultrasound or another test if needed. Physiotherapy is planned from the doctor's findings.",
        ],
        helps: [
          "Gradually getting the shoulder moving again within the limits of pain",
          "Strengthening the shoulder and shoulder-blade muscles",
          "Easing pain with exercise and hands-on techniques",
          "Everyday movements: dressing, washing, combing hair, raising the arm",
          "A comfortable shoulder position for sleep",
          "Changing habits that strain the shoulder, such as posture at the computer",
        ],
        home:
          "Shoulder pain often gets in the way of everyday things at home: dressing, reaching a high shelf, sleeping. At home the physiotherapist sees which movements are hard for you and picks exercises that fit easily into your day.",
        plan:
          "At the first visit the physiotherapist reads the doctor's report and any test results you have and assesses the shoulder's movement and strength. With a frozen shoulder, improvement is often slow, so regular exercise at home matters.",
        caution:
          "If shoulder or arm pain comes with chest pain, difficulty breathing, sweating or nausea, call 112 straight away: it can be a sign of a heart problem. If you can't raise your arm after a fall or the shoulder looks out of shape, see a doctor.",
        faq: [
          {
            question: "Should I move a painful shoulder?",
            answer:
              "In most cases yes, with well-chosen movements. Resting the shoulder completely often makes the joint stiff. The physiotherapist picks exercises that don't make the pain worse.",
          },
          {
            question: "What is a frozen shoulder?",
            answer:
              "It's the common name for adhesive capsulitis: the shoulder joint capsule tightens and movement gradually becomes limited. The doctor makes the diagnosis. Physiotherapy works on getting movement back and managing pain.",
          },
          {
            question: "Do you also work after shoulder surgery?",
            answer:
              "Yes. After surgery the physiotherapist follows the surgeon's instructions on which movements are allowed and when the brace can come off.",
          },
        ],
      },
    },
  },
  {
    slug: "kisris-tkivili",
    copy: {
      ka: {
        conditionTitle: "კისრის ტკივილი და კისრის ოსტეოქონდროზი",
        title: "კისრის ტკივილი და ოსტეოქონდროზი: ფიზიოთერაპია სახლში, თბილისში",
        description:
          "კისრის ტკივილი, კისრის ოსტეოქონდროზი და კისრის დაჭიმულობა: ფიზიოთერაპია ბინაზე, თბილისში. ვარჯიშები, მანუალური ტექნიკები და ტანადობის კორექცია.",
        focus:
          "კისრის ტკივილის დროს ფიზიოთერაპევტი პაციენტთან მუშაობს ტკივილისა და დაჭიმულობის შემცირებაზე, კისრის მოძრაობის აღდგენაზე და კისრისა და ზედა ზურგის კუნთების გაძლიერებაზე. დიდი ყურადღება ეთმობა ყოველდღიურ ჩვევებს: როგორ ზიხართ, მუშაობთ და გძინავთ.",
        aboutHeading: "რატომ სტკივა კისერი",
        about: [
          "კისრის ტკივილი ძალიან გავრცელებულია. ხშირად ის დაკავშირებულია კუნთების დაჭიმულობასთან, დიდხანს ერთ პოზაში ჯდომასთან კომპიუტერთან ან ტელეფონთან, ან კისრის ხერხემალში ასაკობრივ ცვლილებებთან, რომლებსაც ხშირად ოსტეოქონდროზს უწოდებენ. ტკივილი შეიძლება გადაეცეს მხარსა და თავში.",
          "უმეტეს შემთხვევაში კისრის ტკივილი სერიოზული დაავადების ნიშანი არ არის, თუმცა თუ ის ტრავმის შემდეგ დაიწყო, ან ხელში დაბუჟება და სისუსტე გაქვთ, ჯერ ექიმს მიმართეთ.",
        ],
        helps: [
          "კისრისა და მხრების კუნთების დაჭიმულობის შემცირება",
          "კისრის მოძრაობის აღდგენა: თავის მობრუნება და დახრა",
          "კისრისა და ზედა ზურგის ღრმა კუნთების გაძლიერება",
          "ტკივილის შემსუბუქება ვარჯიშით, მასაჟითა და მანუალური ტექნიკებით",
          "სამუშაო ადგილის და ტანადობის კორექცია: სკამი, მონიტორი, ტელეფონის გამოყენება",
          "მარტივი ვარჯიშები, რომლებიც დღის განმავლობაში შეგიძლიათ შეასრულოთ",
        ],
        home:
          "კისრის ტკივილი ხშირად იმ გარემოსთან არის დაკავშირებული, სადაც დღის უმეტეს ნაწილს ატარებთ. სახლში ფიზიოთერაპევტი ხედავს თქვენს სამუშაო ადგილს, სკამსა და საწოლს და გირჩევთ კონკრეტულ ცვლილებებს, რომლებიც ტკივილს ამცირებს.",
        plan:
          "პირველ ვიზიტზე ფიზიოთერაპევტი გეკითხებათ, როდის და როგორ დაიწყო ტკივილი, ეცნობა ექიმის დასკვნას და გამოკვლევებს, თუ გაქვთ, და აფასებს კისრის მოძრაობასა და ტანადობას. შემდეგ კი ვარჯიშებს გირჩევთ, რომლებიც თქვენს მდგომარეობას შეესაბამება.",
        caution:
          "თუ კისრის ტკივილი ტრავმის, მაგალითად ავარიის ან დაცემის შემდეგ დაიწყო, ან თან ახლავს ხელებში დაბუჟება და სისუსტე, მიმართეთ ექიმს. ძალიან ძლიერი თავის ტკივილის, სიცხისა და კისრის გაშეშების ერთად გამოჩენისას, ან თავბრუსხვევასთან ერთად მეტყველების ან მხედველობის დარღვევისას, დარეკეთ 112-ზე.",
        faq: [
          {
            question: "რა არის კისრის ოსტეოქონდროზი?",
            answer:
              "ასე ხშირად უწოდებენ კისრის ხერხემალში ასაკობრივ ცვლილებებს. ეს ცვლილებები ბევრ ადამიანს აქვს და ყოველთვის ტკივილს არ იწვევს. ვარჯიში გეხმარებათ, შეინარჩუნოთ კისრის მოძრაობა და შეამციროთ ტკივილი.",
          },
          {
            question: "მასაჟი საკმარისია?",
            answer:
              "მასაჟმა შეიძლება დროებით შეამსუბუქოს დაჭიმულობა, მაგრამ ხანგრძლივი შედეგისთვის მნიშვნელოვანია ვარჯიში და ყოველდღიური ჩვევების შეცვლა. ფიზიოთერაპევტი ამ მეთოდებს აერთიანებს.",
          },
          {
            question: "რამდენ ხანში შემიმსუბუქდება ტკივილი?",
            answer:
              "ეს ადამიანზე და ტკივილის მიზეზზეა დამოკიდებული, ამიტომ ვადებს წინასწარ არ ვპირდებით. ფიზიოთერაპევტი პროგრესს ყოველ ვიზიტზე აფასებს და პროგრამას შესაბამისად ცვლის.",
          },
        ],
      },
      ru: {
        conditionTitle: "Боль в шее и шейный остеохондроз",
        title: "Боль в шее и шейный остеохондроз: физиотерапия на дому в Тбилиси",
        description:
          "Боль в шее, шейный остеохондроз и напряжение в шее: физиотерапия на дому в Тбилиси. Упражнения, мануальные техники и коррекция осанки.",
        focus:
          "При боли в шее физиотерапевт работает с пациентом над уменьшением боли и напряжения, восстановлением подвижности шеи и укреплением мышц шеи и верхней части спины. Большое внимание уделяется повседневным привычкам: как вы сидите, работаете и спите.",
        aboutHeading: "Почему болит шея",
        about: [
          "Боль в шее встречается очень часто. Нередко она связана с напряжением мышц, долгим сидением в одной позе за компьютером или с телефоном, или с возрастными изменениями в шейном отделе позвоночника, которые часто называют остеохондрозом. Боль может отдавать в плечо и голову.",
          "В большинстве случаев боль в шее не является признаком серьёзного заболевания, но если она началась после травмы или у вас онемение и слабость в руке, сначала обратитесь к врачу.",
        ],
        helps: [
          "Уменьшение напряжения мышц шеи и плеч",
          "Восстановление подвижности шеи: повороты и наклоны головы",
          "Укрепление глубоких мышц шеи и верхней части спины",
          "Облегчение боли с помощью упражнений, массажа и мануальных техник",
          "Коррекция рабочего места и осанки: стул, монитор, использование телефона",
          "Простые упражнения, которые можно делать в течение дня",
        ],
        home:
          "Боль в шее часто связана с обстановкой, в которой вы проводите большую часть дня. Дома физиотерапевт видит ваше рабочее место, стул и кровать и подсказывает конкретные изменения, которые уменьшают боль.",
        plan:
          "На первом визите физиотерапевт спросит, когда и как началась боль, познакомится с заключением врача и обследованиями, если они есть, и оценит подвижность шеи и осанку. Затем он порекомендует упражнения, которые подходят вашему состоянию.",
        caution:
          "Если боль в шее началась после травмы, например аварии или падения, или сопровождается онемением и слабостью в руках, обратитесь к врачу. При очень сильной головной боли вместе с температурой и скованностью шеи или при головокружении вместе с нарушением речи или зрения звоните 112.",
        faq: [
          {
            question: "Что такое шейный остеохондроз?",
            answer:
              "Так часто называют возрастные изменения в шейном отделе позвоночника. Такие изменения есть у многих людей и не всегда вызывают боль. Упражнения помогают сохранить подвижность шеи и уменьшить боль.",
          },
          {
            question: "Достаточно ли массажа?",
            answer:
              "Массаж может временно снять напряжение, но для долгого эффекта важны упражнения и изменение повседневных привычек. Физиотерапевт сочетает эти методы.",
          },
          {
            question: "Через сколько времени станет легче?",
            answer:
              "Это зависит от человека и причины боли, поэтому сроков заранее мы не обещаем. Физиотерапевт оценивает прогресс на каждом визите и меняет программу.",
          },
        ],
      },
      en: {
        conditionTitle: "Neck pain and cervical spondylosis",
        title: "Neck Pain and Cervical Spondylosis: Physiotherapy at Home in Tbilisi",
        description:
          "Neck pain, cervical spondylosis (often called osteochondrosis) and a stiff neck: physiotherapy at home in Tbilisi. Exercise, hands-on techniques and posture.",
        focus:
          "With neck pain, the physiotherapist works with the patient on easing pain and tension, getting the neck moving again and strengthening the neck and upper-back muscles. A lot of attention goes to everyday habits: how you sit, work and sleep.",
        aboutHeading: "Why a neck hurts",
        about: [
          "Neck pain is very common. It is often linked to muscle tension, sitting for long periods in one position at a computer or on the phone, or age-related changes in the neck part of the spine, often called osteochondrosis in Georgia and Russia. The pain can spread to the shoulder and head.",
          "In most cases neck pain is not a sign of a serious illness, but if it started after an injury, or you have numbness and weakness in your arm, see a doctor first.",
        ],
        helps: [
          "Reducing tension in the neck and shoulder muscles",
          "Getting the neck moving again: turning and tilting the head",
          "Strengthening the deep muscles of the neck and upper back",
          "Easing pain with exercise, massage and hands-on techniques",
          "Adjusting your workplace and posture: chair, screen, phone use",
          "Simple exercises you can do during the day",
        ],
        home:
          "Neck pain is often tied to where you spend most of your day. At home the physiotherapist sees your desk, chair and bed and suggests specific changes that ease the pain.",
        plan:
          "At the first visit the physiotherapist asks when and how the pain started, reads any doctor's report and test results, and assesses neck movement and posture. They then suggest exercises that suit your condition.",
        caution:
          "If neck pain started after an injury, such as a car accident or a fall, or comes with numbness and weakness in the arms, see a doctor. With a very severe headache together with fever and a stiff neck, or dizziness with trouble speaking or seeing, call 112.",
        faq: [
          {
            question: "What is cervical osteochondrosis?",
            answer:
              "It's a common name for age-related changes in the neck part of the spine. Many people have these changes, and they don't always cause pain. Exercise helps keep the neck moving and ease pain.",
          },
          {
            question: "Is massage enough?",
            answer:
              "Massage can ease tension for a while, but for a lasting effect exercise and changes to everyday habits matter. The physiotherapist combines these methods.",
          },
          {
            question: "How soon will the pain ease?",
            answer:
              "It depends on the person and the cause of the pain, so we don't promise timelines in advance. The physiotherapist checks progress at every visit and adjusts the programme.",
          },
        ],
      },
    },
  },
  {
    slug: "mjdomare-samushao",
    copy: {
      ka: {
        conditionTitle: "ზურგისა და კისრის ტკივილი მჯდომარე სამუშაოს დროს",
        title: "ზურგისა და კისრის ტკივილი მჯდომარე სამუშაოსგან: ფიზიოთერაპია სახლში, თბილისში",
        description:
          "კომპიუტერთან დიდხანს ჯდომისგან ზურგი, კისერი ან მხრები გტკივათ? ფიზიოთერაპია ბინაზე, თბილისში: ვარჯიშები, სამუშაო ადგილის მოწყობა და ყოველდღიური ჩვევები.",
        focus:
          "თუ დღის დიდ ნაწილს კომპიუტერთან ან საჭესთან ჯდომაში ატარებთ და ზურგი, კისერი ან მხრები გტკივათ, ფიზიოთერაპევტი თქვენთან ერთად მუშაობს ტკივილის შემსუბუქებაზე, მოძრაობის აღდგენაზე და იმ კუნთების გაძლიერებაზე, რომლებიც ჯდომისას ხერხემალს იჭერს. დიდი ყურადღება ეთმობა სამუშაო დღეს: სკამს, მონიტორს და შესვენებებს.",
        aboutHeading: "რატომ სტკივა ზურგი და კისერი ჯდომისგან",
        about: [
          "დიდხანს ერთ პოზაში ჯდომა თავისთავად დაავადება არ არის, მაგრამ ხშირად უკავშირდება კისრის, მხრებისა და წელის დაჭიმულობასა და ტკივილს. ეკრანისკენ წინ გაწეული თავი, ძალიან დაბალი ან მაღალი მონიტორი, ლეპტოპი მუხლებზე და ტელეფონზე დიდხანს დახრილი კისერი ამ კუნთებს დამატებით ტვირთავს.",
          "ჯდომის ერთი სწორი პოზა არ არსებობს. ხშირად უფრო მნიშვნელოვანია, რომ დღის განმავლობაში პოზა შეიცვალოთ, ადგეთ და იმოძრაოთ. თუ ტკივილი ფეხში ან ხელში ვრცელდება, ან დაბუჟება და სისუსტე გაქვთ, მიზეზს ჯერ ექიმი ადგენს.",
        ],
        helps: [
          "კისრის, მხრებისა და წელის კუნთების დაჭიმულობის შემცირება",
          "ხერხემლის მოძრაობის აღდგენა",
          "ზურგისა და მუცლის ღრმა კუნთების, ასევე ზედა ზურგის კუნთების გაძლიერება",
          "სამუშაო ადგილის მოწყობა: სკამის სიმაღლე, მონიტორი, კლავიატურა და ლეპტოპი",
          "მოკლე ვარჯიშები შესვენებებისთვის, რომლებიც სამსახურშიც შეგიძლიათ შეასრულოთ",
          "ტკივილის შემსუბუქება ვარჯიშით, მასაჟითა და მანუალური ტექნიკებით",
        ],
        home:
          "თუ სახლიდან მუშაობთ, ფიზიოთერაპევტი ხედავს თქვენს სკამს, მაგიდასა და ლეპტოპს და იქვე გაჩვენებთ, რა შეცვალოთ. თუ ოფისში მუშაობთ, ვიზიტისთვის სამუშაო ადგილის ფოტო მოამზადეთ, და ვარჯიშებს ისე შეგირჩევთ, რომ სამსახურშიც შეძლოთ მათი გაკეთება. კლინიკამდე მგზავრობაზე დროს კი არ ხარჯავთ.",
        plan:
          "პირველ ვიზიტზე ფიზიოთერაპევტი გეკითხებათ, სად და როდის გტკივათ, როგორ გადის თქვენი სამუშაო დღე და რამდენ ხანს ზიხართ, ეცნობა ექიმის დასკვნასა და გამოკვლევის შედეგებს, თუ გაქვთ, და აფასებს მოძრაობასა და ტანადობას. ამის მიხედვით გირჩევთ ვარჯიშებსა და ცვლილებებს სამუშაო დღეში, რომლებიც თქვენს მდგომარეობას ერგება.",
        caution:
          "ვარჯიშების დაწყებამდე ექიმს მიმართეთ, თუ ტკივილი ტრავმის, მაგალითად ავარიის ან დაცემის შემდეგ დაიწყო, ხელში ან ფეხში დაბუჟება და სისუსტე გაქვთ, ტკივილს სიცხე ან აუხსნელი წონის კლება ახლავს, ან ღამით, მოსვენებულ მდგომარეობაშიც ძლიერდება. თუ საზარდულის ან შორისის არეში დაბუჟება იგრძენით, შარდის ან განავლის შეკავება გაგიძნელდათ, ან ფეხის სისუსტე სწრაფად მატულობს, დაუყოვნებლივ დარეკეთ 112-ზე.",
        faq: [
          {
            question: "საკმარისია თუ არა ერგონომიული სკამი?",
            answer:
              "კარგად მორგებული სკამი და მონიტორი გეხმარებათ, მაგრამ მხოლოდ ავეჯი ტკივილს იშვიათად აქრობს. ხშირად უფრო მნიშვნელოვანია დღის განმავლობაში მოძრაობა და კუნთების ვარჯიში. ფიზიოთერაპევტი გეტყვით, რა ღირს შეცვლა თქვენს სამუშაო ადგილზე. ახალი ავეჯის ყიდვა ყოველთვის საჭირო არ არის.",
          },
          {
            question: "ექიმმა თიაქარი ან ოსტეოქონდროზი დამისვა. ეს გვერდი ჩემთვისაა?",
            answer:
              "ამ დიაგნოზებზე უფრო დაწვრილებით წერია ჩვენს გვერდებზე ზურგის ტკივილისა და კისრის ტკივილის შესახებ, ბმულები ქვემოთაა. ფიზიოთერაპევტი ორივე შემთხვევაში გაითვალისწინებს, როგორ მუშაობთ და რამდენ ხანს ზიხართ.",
          },
          {
            question: "როგორ ვივარჯიშო სამსახურში?",
            answer:
              "ფიზიოთერაპევტი გირჩევთ მოკლე, მარტივ მოძრაობებს, რომლებიც სკამზე ან მაგიდასთან სრულდება და სპეციალურ აღჭურვილობას არ საჭიროებს. ვიზიტებს შორის სახლში შესასრულებელ ვარჯიშებსაც გაჩვენებთ.",
          },
        ],
      },
      ru: {
        conditionTitle: "Боль в спине и шее при сидячей работе",
        title: "Боль в спине и шее от сидячей работы: физиотерапия на дому в Тбилиси",
        description:
          "Болят спина, шея или плечи от долгой работы за компьютером? Физиотерапия на дому в Тбилиси: упражнения, настройка рабочего места и повседневные привычки.",
        focus:
          "Если вы проводите большую часть дня сидя за компьютером или за рулём и у вас болят спина, шея или плечи, физиотерапевт работает с вами над облегчением боли, восстановлением подвижности и укреплением мышц, которые держат позвоночник, когда вы сидите. Большое внимание уделяется рабочему дню: стулу, монитору и перерывам.",
        aboutHeading: "Почему спина и шея болят от сидения",
        about: [
          "Долгое сидение в одной позе само по себе не болезнь, но часто связано с напряжением и болью в шее, плечах и пояснице. Голова, вытянутая вперёд к экрану, слишком низкий или высокий монитор, ноутбук на коленях и долго наклонённая к телефону шея дополнительно нагружают эти мышцы.",
          "Одной правильной позы для сидения не существует. Часто важнее менять позу в течение дня, вставать и двигаться. Если боль отдаёт в ногу или руку, или есть онемение и слабость, сначала причину устанавливает врач.",
        ],
        helps: [
          "Уменьшение напряжения мышц шеи, плеч и поясницы",
          "Восстановление подвижности позвоночника",
          "Укрепление глубоких мышц спины и живота, а также мышц верхней части спины",
          "Настройка рабочего места: высота стула, монитор, клавиатура и ноутбук",
          "Короткие упражнения для перерывов, которые можно делать и на работе",
          "Облегчение боли с помощью упражнений, массажа и мануальных техник",
        ],
        home:
          "Если вы работаете из дома, физиотерапевт видит ваш стул, стол и ноутбук и сразу показывает, что изменить. Если вы работаете в офисе, подготовьте к визиту фото рабочего места, а упражнения вам подберут так, чтобы их можно было делать и на работе. И время на дорогу до клиники тратить не нужно.",
        plan:
          "На первом визите физиотерапевт спросит, где и когда болит, как проходит ваш рабочий день и сколько вы сидите, познакомится с заключением врача и результатами обследований, если они есть, и оценит подвижность и осанку. Затем порекомендует упражнения и изменения в рабочем дне, которые подходят вашему состоянию.",
        caution:
          "Перед началом упражнений обратитесь к врачу, если боль началась после травмы, например аварии или падения, есть онемение и слабость в руке или ноге, боль сопровождается температурой или необъяснимой потерей веса, или усиливается ночью, даже в покое. Если появилось онемение в области паха или промежности, стало трудно удерживать мочу или стул, или слабость в ноге быстро нарастает, немедленно звоните 112.",
        faq: [
          {
            question: "Достаточно ли эргономичного стула?",
            answer:
              "Хорошо настроенные стул и монитор помогают, но одна мебель редко убирает боль. Часто важнее двигаться в течение дня и тренировать мышцы. Физиотерапевт подскажет, что стоит изменить на вашем рабочем месте. Покупать новую мебель нужно не всегда.",
          },
          {
            question: "Врач поставил грыжу или остеохондроз. Эта страница для меня?",
            answer:
              "Об этих диагнозах подробнее написано на наших страницах о боли в спине и боли в шее, ссылки ниже. В обоих случаях физиотерапевт учтёт, как вы работаете и сколько сидите.",
          },
          {
            question: "Как заниматься на работе?",
            answer:
              "Физиотерапевт порекомендует короткие простые движения, которые выполняются на стуле или у стола и не требуют специального оборудования. Покажет и упражнения, которые можно делать дома между визитами.",
          },
        ],
      },
      en: {
        conditionTitle: "Back and neck pain from desk work",
        title: "Back and Neck Pain from Desk Work: Physiotherapy at Home in Tbilisi",
        description:
          "Back, neck or shoulders hurting from long hours at a computer? Physiotherapy at home in Tbilisi: exercise, setting up your workspace and everyday habits.",
        focus:
          "If you spend most of the day sitting at a computer or behind the wheel and your back, neck or shoulders hurt, the physiotherapist works with you on easing pain, getting you moving and strengthening the muscles that support your spine while you sit. A lot of attention goes to your working day: your chair, your screen and your breaks.",
        aboutHeading: "Why sitting makes your back and neck hurt",
        about: [
          "Sitting in one position for a long time is not an illness in itself, but it is often linked to tension and pain in the neck, shoulders and lower back. A head pushed forward towards the screen, a screen that is too low or too high, a laptop on your knees and a neck bent over a phone for long periods all add load to these muscles.",
          "There is no single correct way to sit. Changing position during the day, getting up and moving often matter more. If the pain spreads into a leg or an arm, or you have numbness and weakness, a doctor should find the cause first.",
        ],
        helps: [
          "Reducing tension in the neck, shoulder and lower-back muscles",
          "Getting the spine moving again",
          "Strengthening the deep back and stomach muscles and the upper-back muscles",
          "Setting up your workspace: chair height, screen, keyboard and laptop",
          "Short exercises for breaks that you can also do at work",
          "Easing pain with exercise, massage and hands-on techniques",
        ],
        home:
          "If you work from home, the physiotherapist sees your chair, desk and laptop and shows you there and then what to change. If you work in an office, have a photo of your desk ready for the visit, and the exercises are chosen so that you can do them at work too. You also don't spend time travelling to a clinic.",
        plan:
          "At the first visit the physiotherapist asks where and when it hurts, what your working day looks like and how long you sit, reads any doctor's report and test results, and assesses movement and posture. They then suggest exercises and changes to your working day that suit your condition.",
        caution:
          "See a doctor before starting exercise if the pain started after an injury, such as a car accident or a fall, you have numbness and weakness in an arm or a leg, the pain comes with fever or unexplained weight loss, or it gets worse at night, even at rest. If you notice numbness in the groin or between the legs, find it hard to hold urine or stool, or weakness in a leg is quickly getting worse, call 112 straight away.",
        faq: [
          {
            question: "Is an ergonomic chair enough?",
            answer:
              "A well-adjusted chair and screen help, but furniture alone rarely makes the pain go away. Moving during the day and exercising the muscles often matter more. The physiotherapist tells you what is worth changing at your desk. You don't always need to buy new furniture.",
          },
          {
            question: "My doctor diagnosed a herniated disc or osteochondrosis. Is this page for me?",
            answer:
              "Those diagnoses are covered in more detail on our back pain and neck pain pages, linked below. Either way, the physiotherapist takes into account how you work and how long you sit.",
          },
          {
            question: "How do I exercise at work?",
            answer:
              "The physiotherapist suggests short, simple movements done in your chair or at your desk that need no special equipment. They also show you exercises to do at home between visits.",
          },
        ],
      },
    },
  },
  {
    slug: "suntkviti-reabilitatsia",
    copy: {
      ka: {
        conditionTitle: "სუნთქვითი რეაბილიტაცია პნევმონიისა და ხანგრძლივი ავადმყოფობის შემდეგ",
        title: "სუნთქვითი რეაბილიტაცია სახლში, თბილისში: პნევმონიისა და ხანგრძლივი ავადმყოფობის შემდეგ",
        description:
          "სუნთქვითი რეაბილიტაცია ბინაზე, თბილისში, პნევმონიის, COVID-19-ის, ოპერაციის ან ხანგრძლივი ჰოსპიტალიზაციის შემდეგ: სუნთქვითი ვარჯიშები, ძალა და გამძლეობა.",
        focus:
          "სუნთქვითი რეაბილიტაციის დროს ფიზიოთერაპევტი პაციენტთან მუშაობს სუნთქვით ვარჯიშებზე, ნახველის მოცილების ტექნიკებზე და იმ ძალისა და გამძლეობის დაბრუნებაზე, რომელიც ხანგრძლივი ავადმყოფობის დროს დაიკარგა. მიზანია, რომ ადამიანმა ნაკლები ქოშინით შეძლოს სიარული და ყოველდღიური საქმეების გაკეთება.",
        aboutHeading: "როდის არის საჭირო სუნთქვითი რეაბილიტაცია",
        about: [
          "პნევმონიის, COVID-19-ის, დიდი ოპერაციის ან საავადმყოფოში ხანგრძლივად წოლის შემდეგ ბევრი ადამიანი გრძნობს ქოშინს, სისუსტეს და სწრაფად იღლება, თუნდაც მცირე დატვირთვისას, მაგალითად ოთახში გავლისას ან ჩაცმისას.",
          "სუნთქვითი რეაბილიტაცია ასევე შეიძლება ურჩიონ ფილტვების ქრონიკული დაავადების მქონე ადამიანებს, მაგალითად ფილტვების ქრონიკული ობსტრუქციული დაავადების (ფქოდ) დროს. მკურნალობას, მათ შორის ჟანგბადის საჭიროებას, ექიმი განსაზღვრავს.",
        ],
        helps: [
          "სუნთქვითი ვარჯიშები და ღრმა სუნთქვა",
          "ნახველის მოცილების ტექნიკები, თუ ექიმმა ურჩია",
          "ქოშინის მართვა სიარულისა და ყოველდღიური საქმეების დროს",
          "ფეხებისა და ხელების ძალის თანდათანობითი აღდგენა",
          "გამძლეობა: სიარულის მანძილისა და ხანგრძლივობის ეტაპობრივი ზრდა",
          "სხეულის პოზიციები, რომლებიც სუნთქვას აადვილებს",
        ],
        home:
          "ავადმყოფობის შემდეგ, როცა ქოშინი და სისუსტე ჯერ კიდევ თან გდევთ, კლინიკამდე მისვლა თავისთავად დიდი დატვირთვაა. სახლში ფიზიოთერაპევტი ვარჯიშს იმ დატვირთვით იწყებს, რაც ახლა შეგიძლიათ, და ავარჯიშებს იმ საქმეებს, რომლებიც ყოველდღიურად გჭირდებათ, მაგალითად ოთახიდან ოთახში გადასვლას და კიბეს.",
        plan:
          "რეაბილიტაციის დაწყების დრო და დასაშვები დატვირთვა მკურნალ ექიმთან შეათანხმეთ. პირველ ვიზიტზე ფიზიოთერაპევტი ეცნობა გაწერის ფურცელს (ეპიკრიზს) და ექიმის მითითებებს, აფასებს სუნთქვას, სიარულსა და ძალას. თუ სისხლში ჟანგბადის დონეს ზომავთ, ვარჯიშის დროს მასაც აკვირდება.",
        caution:
          "ბინაზე ფიზიოთერაპია გეგმური მომსახურებაა. თუ მოსვენებულ მდგომარეობაში ქოშინი გაძლიერდა, ტუჩები ან თითები გალურჯდა, მკერდში ტკივილი ან დაბნეულობა გაჩნდა, დაუყოვნებლივ დარეკეთ 112-ზე. სიცხის ხელახლა მოცემისას ან ხველის გაძლიერებისას ექიმს მიმართეთ.",
        faq: [
          {
            question: "როდის შეიძლება დაიწყოს სუნთქვითი რეაბილიტაცია?",
            answer:
              "ხშირად საავადმყოფოდან გაწერის შემდეგ, როცა მწვავე პერიოდი გავიდა. დრო მკურნალ ექიმთან შეათანხმეთ. ფიზიოთერაპევტი დატვირთვას იმის მიხედვით არჩევს, რა შეგიძლიათ ახლა.",
          },
          {
            question: "ჟანგბადზე ვარ. შეიძლება ვარჯიში?",
            answer:
              "ხშირად დიახ, ექიმის მითითებების ფარგლებში. ჟანგბადის რეჟიმს ექიმი განსაზღვრავს, ფიზიოთერაპევტი კი ვარჯიშის დროს მის მითითებებს მიჰყვება და მდგომარეობას აკვირდება.",
          },
          {
            question: "ფილტვების ქრონიკული დაავადების დროსაც მუშაობთ?",
            answer:
              "დიახ, ექიმის რეკომენდაციით. ვარჯიშები ეხმარება ქოშინის მართვასა და ყოველდღიური აქტივობის შენარჩუნებას. მედიკამენტურ მკურნალობას ექიმი განსაზღვრავს.",
          },
        ],
      },
      ru: {
        conditionTitle: "Дыхательная реабилитация после пневмонии и долгой болезни",
        title: "Дыхательная реабилитация на дому в Тбилиси: после пневмонии и долгой болезни",
        description:
          "Дыхательная реабилитация на дому в Тбилиси после пневмонии, COVID-19, операции или долгой госпитализации: дыхательные упражнения, сила и выносливость.",
        focus:
          "При дыхательной реабилитации физиотерапевт работает с пациентом над дыхательными упражнениями, техниками отхождения мокроты и возвращением силы и выносливости, потерянных за время долгой болезни. Цель в том, чтобы человек мог ходить и справляться с повседневными делами с меньшей одышкой.",
        aboutHeading: "Когда нужна дыхательная реабилитация",
        about: [
          "После пневмонии, COVID-19, большой операции или долгого лежания в больнице многие чувствуют одышку и слабость и быстро устают даже от небольшой нагрузки, например пройти по комнате или одеться.",
          "Дыхательную реабилитацию также могут рекомендовать людям с хроническими заболеваниями лёгких, например с хронической обструктивной болезнью лёгких (ХОБЛ). Лечение, в том числе потребность в кислороде, определяет врач.",
        ],
        helps: [
          "Дыхательные упражнения и глубокое дыхание",
          "Техники отхождения мокроты, если их рекомендовал врач",
          "Управление одышкой при ходьбе и повседневных делах",
          "Постепенное восстановление силы ног и рук",
          "Выносливость: постепенное увеличение расстояния и времени ходьбы",
          "Положения тела, которые облегчают дыхание",
        ],
        home:
          "После болезни, пока одышка и слабость ещё сохраняются, сама дорога в клинику становится большой нагрузкой. Дома физиотерапевт начинает с той нагрузки, которая вам сейчас по силам, и тренирует то, что нужно каждый день, например переход из комнаты в комнату и лестницу.",
        plan:
          "Время начала реабилитации и допустимую нагрузку согласуйте с лечащим врачом. На первом визите физиотерапевт знакомится с выпиской из больницы и рекомендациями врача, оценивает дыхание, ходьбу и силу. Если вы измеряете уровень кислорода в крови, он следит и за ним во время упражнений.",
        caution:
          "Физиотерапия на дому является плановой услугой. Если одышка в покое усилилась, губы или пальцы посинели, появились боль в груди или спутанность сознания, сразу звоните 112. Если снова поднялась температура или усилился кашель, обратитесь к врачу.",
        faq: [
          {
            question: "Когда можно начинать дыхательную реабилитацию?",
            answer:
              "Часто после выписки из больницы, когда острый период прошёл. Время согласуйте с лечащим врачом. Физиотерапевт подбирает нагрузку по тому, что вам сейчас по силам.",
          },
          {
            question: "Я на кислороде. Можно ли заниматься?",
            answer:
              "Часто да, в рамках указаний врача. Режим кислорода определяет врач, а физиотерапевт во время упражнений следует его указаниям и наблюдает за состоянием.",
          },
          {
            question: "Вы работаете при хронических заболеваниях лёгких?",
            answer:
              "Да, по рекомендации врача. Упражнения помогают справляться с одышкой и сохранять повседневную активность. Лекарственное лечение определяет врач.",
          },
        ],
      },
      en: {
        conditionTitle: "Breathing rehabilitation after pneumonia or a long illness",
        title: "Breathing Rehabilitation at Home in Tbilisi after Pneumonia or a Long Illness",
        description:
          "Home respiratory rehabilitation in Tbilisi after pneumonia, COVID-19, surgery or a long hospital stay: breathing exercises, strength and stamina.",
        focus:
          "In respiratory rehabilitation, the physiotherapist works with the patient on breathing exercises, techniques for clearing phlegm, and rebuilding the strength and stamina lost during a long illness. The aim is to walk and manage everyday tasks with less breathlessness.",
        aboutHeading: "When breathing rehabilitation is needed",
        about: [
          "After pneumonia, COVID-19, a major operation or a long stay in hospital, many people feel breathless and weak and tire quickly even with small efforts, like walking across a room or getting dressed.",
          "Respiratory rehabilitation may also be recommended for people with a long-term lung condition such as chronic obstructive pulmonary disease (COPD). The doctor decides on treatment, including any need for oxygen.",
        ],
        helps: [
          "Breathing exercises and deep breathing",
          "Techniques for clearing phlegm, if the doctor recommends them",
          "Managing breathlessness while walking and doing everyday tasks",
          "Gradually rebuilding strength in the legs and arms",
          "Stamina: slowly increasing how far and how long you walk",
          "Body positions that make breathing easier",
        ],
        home:
          "After an illness, while breathlessness and weakness are still there, getting to a clinic is a big effort in itself. At home the physiotherapist starts at the level you can manage now and practises what you need every day, such as moving between rooms and the stairs.",
        plan:
          "Agree on when to start and how much load is allowed with the treating doctor. At the first visit the physiotherapist reads the hospital discharge summary and the doctor's advice and assesses breathing, walking and strength. If you measure your blood oxygen, they keep an eye on it during exercise too.",
        caution:
          "Physiotherapy at home is a planned service. If breathlessness at rest gets worse, the lips or fingers turn blue, or chest pain or confusion appears, call 112 straight away. If the fever comes back or the cough gets worse, see your doctor.",
        faq: [
          {
            question: "When can breathing rehabilitation start?",
            answer:
              "Often after leaving hospital, once the acute stage is over. Agree on the timing with your treating doctor. The physiotherapist sets the load by what you can manage now.",
          },
          {
            question: "I'm on oxygen. Can I exercise?",
            answer:
              "Often yes, within the doctor's instructions. The doctor sets the oxygen regime, and the physiotherapist follows those instructions during exercise and watches how you are doing.",
          },
          {
            question: "Do you work with long-term lung conditions?",
            answer:
              "Yes, on the doctor's recommendation. Exercise helps manage breathlessness and keep up everyday activity. The doctor decides on medication.",
          },
        ],
      },
    },
  },
  {
    slug: "khandazmulebi",
    copy: {
      ka: {
        conditionTitle: "ხანდაზმულთა რეაბილიტაცია და დაცემის პრევენცია",
        title: "ხანდაზმულთა რეაბილიტაცია სახლში, თბილისში: წონასწორობა და დაცემის პრევენცია",
        description:
          "ხანდაზმულთა რეაბილიტაცია ბინაზე, თბილისში: წონასწორობა, ფეხების ძალა, უსაფრთხო სიარული და დაცემის პრევენცია საკუთარ სახლში.",
        focus:
          "ხანდაზმულ ადამიანებთან ფიზიოთერაპევტი მუშაობს წონასწორობაზე, ფეხების ძალაზე და სახლში უსაფრთხო გადაადგილებაზე. მიზანია, რომ ადამიანმა დამოუკიდებლად და თავდაჯერებულად იაროს და შეამციროს დაცემის რისკი.",
        aboutHeading: "რატომ ეცემიან ხანდაზმულები",
        about: [
          "ასაკთან ერთად კუნთები სუსტდება, წონასწორობა უარესდება და რეაქცია ნელდება. დაცემის რისკს ზრდის მხედველობის დაქვეითება, ზოგიერთი მედიკამენტი, თავბრუსხვევა ადგომისას და სახლში არსებული საფრთხეები: მოცურებადი ხალიჩები, სადენები, ცუდი განათება და სველი სააბაზანო.",
          "ერთი დაცემის შემდეგ ბევრ ადამიანს ხელახლა დაცემის შიში უჩნდება, ნაკლებად მოძრაობს და კიდევ უფრო სუსტდება. რეგულარული ვარჯიში წონასწორობასა და ძალაზე ამ წრის გარღვევაში ეხმარება.",
        ],
        helps: [
          "წონასწორობის ვარჯიშები დგომისა და სიარულის დროს",
          "ფეხების ძალა: სკამიდან ადგომა, კიბეზე ასვლა-ჩამოსვლა",
          "უსაფრთხო სიარული სახლში და, საჭიროების შემთხვევაში, ხელჯოხის ან ვოკერის შერჩევა",
          "სახლის შემოწმება დაცემის საფრთხეებზე და მარტივი რჩევები, რა შეიცვალოს",
          "როგორ ადგეთ იატაკიდან დაცემის შემთხვევაში, ან როგორ მოიხმოთ დახმარება",
          "მარტივი ვარჯიშები, რომლებიც ყოველდღიურად შეგიძლიათ გააკეთოთ",
        ],
        home:
          "ხანდაზმული ადამიანი ყველაზე ხშირად საკუთარ სახლში ეცემა, ამიტომ დაცემის პრევენციისთვის სახლი საუკეთესო ადგილია. ფიზიოთერაპევტი ხედავს კონკრეტულ საფრთხეებს, მაგალითად ზღურბლს, ხალიჩას ან სააბაზანოს, და ვარჯიშებს იმ გზაზე ატარებს, რომელსაც ადამიანი ყოველდღე გადის. ოჯახის წევრს კი ასწავლის, როგორ დაეხმაროს.",
        plan:
          "პირველ ვიზიტზე ფიზიოთერაპევტი აფასებს წონასწორობას, სიარულსა და ძალას, გეკითხებათ ბოლო დროს მომხდარ დაცემებზე და ათვალიერებს სახლს. თუ გაქვთ ექიმის დასკვნა ან მედიკამენტების სია, მოამზადეთ. დატვირთვა თანდათან იზრდება, ადამიანის შესაძლებლობების მიხედვით.",
        caution:
          "თუ დაცემის შემდეგ ძლიერი ტკივილი გაქვთ, ფეხზე ვერ დგებით ან თავი დაარტყით, დარეკეთ 112-ზე. თუ დაცემამდე გული წაგივიდათ, ან თავბრუსხვევა და დაცემა ხშირდება, მიმართეთ ექიმს, რადგან მიზეზი შეიძლება მედიკამენტში ან სხვა დაავადებაში იყოს.",
        faq: [
          {
            question: "რა ასაკიდან ღირს დაცემის პრევენციაზე ფიქრი?",
            answer:
              "განსაკუთრებით მაშინ, თუ ადამიანი უკვე დაეცა, ფეხზე დგომისას თავს არამდგრადად გრძნობს, ან დაცემის ეშინია და ამის გამო ნაკლებად მოძრაობს. ასაკზე მეტად სწორედ ეს ნიშნებია მნიშვნელოვანი.",
          },
          {
            question: "შეიძლება ვარჯიში, თუ ადამიანი ძალიან სუსტია?",
            answer:
              "დიახ. ვარჯიში იწყება იმ დონიდან, რაც ადამიანს ახლა შეუძლია, მაგალითად სკამზე ჯდომისას ან საყრდენზე დაყრდნობით, და თანდათან რთულდება.",
          },
          {
            question: "ოჯახის წევრს შეუძლია დახმარება?",
            answer:
              "დიახ. ფიზიოთერაპევტი ოჯახის წევრს აჩვენებს, როგორ დაეხმაროს ადამიანს ადგომასა და სიარულში უსაფრთხოდ და როგორ ივარჯიშონ ერთად ვიზიტებს შორის.",
          },
        ],
      },
      ru: {
        conditionTitle: "Реабилитация пожилых и профилактика падений",
        title: "Реабилитация пожилых на дому в Тбилиси: равновесие и профилактика падений",
        description:
          "Реабилитация пожилых людей на дому в Тбилиси: равновесие, сила ног, безопасная ходьба и профилактика падений у себя дома.",
        focus:
          "С пожилыми людьми физиотерапевт работает над равновесием, силой ног и безопасным передвижением по дому. Цель в том, чтобы человек ходил самостоятельно и уверенно и снизил риск падений.",
        aboutHeading: "Почему пожилые люди падают",
        about: [
          "С возрастом мышцы слабеют, равновесие ухудшается и реакция замедляется. Риск падений повышают снижение зрения, некоторые лекарства, головокружение при вставании и опасности дома: скользкие ковры, провода, плохое освещение и мокрая ванная.",
          "После одного падения у многих появляется страх упасть снова, они меньше двигаются и слабеют ещё больше. Регулярные упражнения на равновесие и силу помогают разорвать этот круг.",
        ],
        helps: [
          "Упражнения на равновесие стоя и при ходьбе",
          "Сила ног: вставание со стула, подъём и спуск по лестнице",
          "Безопасная ходьба по дому и, если нужно, подбор трости или ходунков",
          "Проверка дома на опасности для падений и простые советы, что изменить",
          "Как встать с пола после падения или как позвать на помощь",
          "Простые упражнения, которые можно делать каждый день",
        ],
        home:
          "Пожилые люди чаще всего падают у себя дома, поэтому дом лучше всего подходит для профилактики падений. Физиотерапевт видит конкретные опасности, например порог, ковёр или ванную, и тренирует ходьбу по тому пути, который человек проходит каждый день. А родственникам показывает, как помогать.",
        plan:
          "На первом визите физиотерапевт оценивает равновесие, ходьбу и силу, спрашивает о недавних падениях и осматривает дом. Если есть заключение врача или список лекарств, подготовьте их. Нагрузку увеличивают постепенно, по возможностям человека.",
        caution:
          "Если после падения сильная боль, человек не может встать на ногу или ударился головой, звоните 112. Если перед падением была потеря сознания или головокружения и падения участились, обратитесь к врачу, потому что причина может быть в лекарстве или другом заболевании.",
        faq: [
          {
            question: "С какого возраста стоит думать о профилактике падений?",
            answer:
              "Особенно если человек уже падал, чувствует себя неустойчиво стоя или боится упасть и поэтому меньше двигается. Эти признаки важнее возраста.",
          },
          {
            question: "Можно ли заниматься, если человек очень слаб?",
            answer:
              "Да. Занятия начинают с того уровня, который сейчас по силам, например сидя на стуле или с опорой, и постепенно усложняют.",
          },
          {
            question: "Может ли помогать родственник?",
            answer:
              "Да. Физиотерапевт покажет родственнику, как безопасно помогать вставать и ходить и как заниматься вместе между визитами.",
          },
        ],
      },
      en: {
        conditionTitle: "Rehabilitation for older people and fall prevention",
        title: "Rehabilitation for Older People at Home in Tbilisi: Balance and Fall Prevention",
        description:
          "Home rehabilitation for older people in Tbilisi: balance, leg strength, safe walking and preventing falls in your own home.",
        focus:
          "With older people, the physiotherapist works on balance, leg strength and moving safely around the home. The aim is to walk independently and confidently and lower the risk of falls.",
        aboutHeading: "Why older people fall",
        about: [
          "With age, muscles weaken, balance gets worse and reactions slow down. The risk of falling rises with poorer eyesight, some medicines, dizziness when standing up and hazards at home: slippery rugs, cables, poor lighting and a wet bathroom.",
          "After one fall, many people become afraid of falling again, move less and get weaker still. Regular balance and strength exercise helps break that cycle.",
        ],
        helps: [
          "Balance exercises when standing and walking",
          "Leg strength: getting up from a chair, going up and down stairs",
          "Walking safely at home and, if needed, choosing a cane or walker",
          "Checking the home for fall hazards, with simple tips on what to change",
          "How to get up from the floor after a fall, or how to call for help",
          "Simple exercises you can do every day",
        ],
        home:
          "Older people fall most often in their own home, so the home is the best place for fall prevention. The physiotherapist sees the actual hazards, such as a threshold, a rug or the bathroom, and practises walking along the route the person takes every day. They also show family members how to help.",
        plan:
          "At the first visit the physiotherapist assesses balance, walking and strength, asks about recent falls and looks around the home. If you have a doctor's report or a list of medicines, have them ready. The load increases gradually, at the person's own pace.",
        caution:
          "If there is severe pain after a fall, the person can't stand or has hit their head, call 112. If they fainted before falling, or dizziness and falls are becoming more frequent, see a doctor, because a medicine or another illness may be the cause.",
        faq: [
          {
            question: "At what age is fall prevention worth thinking about?",
            answer:
              "Especially if the person has already fallen, feels unsteady when standing, or is afraid of falling and moves less because of it. These signs matter more than age.",
          },
          {
            question: "Can someone who is very weak still exercise?",
            answer:
              "Yes. Exercise starts at the level the person can manage now, for example sitting in a chair or holding on to support, and gradually gets harder.",
          },
          {
            question: "Can a family member help?",
            answer:
              "Yes. The physiotherapist shows a family member how to help safely with standing and walking and how to practise together between visits.",
          },
        ],
      },
    },
  },
  {
    slug: "tsoliti-patsienti",
    copy: {
      ka: {
        conditionTitle: "წოლითი პაციენტის რეაბილიტაცია სახლში",
        title: "წოლითი პაციენტის რეაბილიტაცია სახლში, თბილისში: საწოლიდან ადგომა და ოჯახის დახმარება",
        description:
          "წოლითი პაციენტის ფიზიოთერაპია ბინაზე, თბილისში: პოზიციონირება, სახსრების მოძრაობა, საწოლში დაჯდომა, ადგომა და ოჯახის წევრის სწავლება.",
        focus:
          "წოლით პაციენტთან ფიზიოთერაპევტი მუშაობს სახსრების მოძრაობის შენარჩუნებაზე, საწოლში სწორ პოზიციაზე, დაჯდომასა და, თუ შესაძლებელია, ადგომასა და გადაადგილებაზე. ამავე დროს ოჯახის წევრს ასწავლის, როგორ მოუაროს და დაეხმაროს პაციენტს უსაფრთხოდ, საკუთარი ზურგისთვის ზიანის გარეშე.",
        aboutHeading: "რა ემართება სხეულს ხანგრძლივი წოლისას",
        about: [
          "ადამიანი შეიძლება საწოლს მიეჯაჭვოს ინსულტის, მოტეხილობის, მძიმე ავადმყოფობის ან ასაკთან დაკავშირებული სისუსტის შემდეგ. ხანგრძლივი წოლისას კუნთები სწრაფად სუსტდება, სახსრები იშეშება, სუნთქვა ზედაპირული ხდება და კანზე, განსაკუთრებით კუდუსუნსა და ქუსლებზე, ნაწოლების რისკი იზრდება.",
          "რეაბილიტაცია ეხმარება ამ გართულებების შემცირებას და იმ უნარების შენარჩუნებას ან აღდგენას, რაც პაციენტს ჯერ კიდევ შეუძლია. ნაწოლების მკურნალობასა და ჭრილობის მოვლას ექიმი ან ექთანი ახორციელებს.",
        ],
        helps: [
          "საწოლში სწორი პოზიცია და რეგულარული გადაბრუნება ნაწოლების რისკის შესამცირებლად",
          "სახსრების პასიური და აქტიური მოძრაობა გაშეშების თავიდან ასაცილებლად",
          "სუნთქვითი ვარჯიშები",
          "საწოლში დაჯდომა, საწოლის კიდეზე ჯდომა და, თუ შესაძლებელია, ფეხზე დადგომა",
          "საწოლიდან სკამზე ან ეტლზე უსაფრთხოდ გადასვლა",
          "ოჯახის წევრის სწავლება: როგორ გადააბრუნოს, წამოსვას და გადაიყვანოს პაციენტი",
        ],
        home:
          "წოლითი პაციენტისთვის სახლიდან გასვლა ხშირად თითქმის შეუძლებელია, ამიტომ რეაბილიტაცია სახლში ბუნებრივი არჩევანია. ფიზიოთერაპევტი ხედავს საწოლს, ოთახსა და იმ აღჭურვილობას, რაც უკვე გაქვთ, და გეტყვით, რა შეიძლება გამოგადგეთ, მაგალითად ფუნქციური საწოლი ან ლეიბი. ოჯახის წევრი კი სწავლობს იმ პირობებში, სადაც ყოველდღე უწევს დახმარება.",
        plan:
          "პირველ ვიზიტზე ფიზიოთერაპევტი ეცნობა პაციენტის დიაგნოზს, გაწერის ფურცელსა და ექიმის მითითებებს, აფასებს, რა მოძრაობები შეუძლია პაციენტს, და ოჯახთან ერთად ადგენს რეალისტურ მიზნებს. ზოგ პაციენტთან მიზანი ადგომა და სიარულია, ზოგთან კი გართულებების თავიდან აცილება და კომფორტი.",
        caution:
          "თუ პაციენტს სიცხე მისცა, სუნთქვა გაუძნელდა, წვივი უეცრად შეუსივდა ან გაწითლდა, ან უეცარი დაბნეულობა გაუჩნდა, მიმართეთ ექიმს, ხოლო მძიმე მდგომარეობის დროს დარეკეთ 112-ზე. თუ კანზე გაჩნდა გაწითლებული ადგილი, რომელიც არ ქრება, ან ჭრილობა, აცნობეთ ექიმს ან ექთანს.",
        faq: [
          {
            question: "აქვს თუ არა აზრი რეაბილიტაციას, თუ პაციენტი ვეღარ დადის?",
            answer:
              "დიახ. მაშინაც კი, თუ სიარული ახლა მიზანი არ არის, რეაბილიტაცია ეხმარება სახსრების გაშეშებისა და ნაწოლების რისკის შემცირებას, საწოლში დაჯდომას და პაციენტისა და ოჯახის ყოველდღიურობის გაადვილებას.",
          },
          {
            question: "რას ასწავლით ოჯახის წევრს?",
            answer:
              "როგორ გადააბრუნოს პაციენტი, როგორ დასვას და გადაიყვანოს საწოლიდან სკამზე ისე, რომ არც პაციენტი დაზიანდეს და არც თავად დაიზიანოს ზურგი, და რომელი მარტივი ვარჯიშები გააკეთონ ვიზიტებს შორის.",
          },
          {
            question: "ნაწოლებს მკურნალობთ?",
            answer:
              "ნაწოლის ან ჭრილობის მოვლას ექიმი ან ექთანი ახორციელებს. ფიზიოთერაპევტი ეხმარება მათ პრევენციაში: სწორი პოზიციით, რეგულარული გადაბრუნებით და მოძრაობით.",
          },
        ],
      },
      ru: {
        conditionTitle: "Реабилитация лежачего больного на дому",
        title: "Реабилитация лежачего больного на дому в Тбилиси: как поднять с кровати и помочь семье",
        description:
          "Физиотерапия на дому в Тбилиси для лежачих больных: положение в кровати, подвижность суставов, сидение, вставание и обучение родственников.",
        focus:
          "С лежачим пациентом физиотерапевт работает над сохранением подвижности суставов, правильным положением в кровати, сидением и, если возможно, вставанием и передвижением. Заодно он учит родственника ухаживать за пациентом и помогать ему безопасно, не повреждая собственную спину.",
        aboutHeading: "Что происходит с телом при долгом лежании",
        about: [
          "Человек может оказаться прикованным к постели после инсульта, перелома, тяжёлой болезни или из-за возрастной слабости. При долгом лежании мышцы быстро слабеют, суставы становятся скованными, дыхание становится поверхностным, а на коже, особенно на крестце и пятках, повышается риск пролежней.",
          "Реабилитация помогает уменьшить эти осложнения и сохранить или вернуть то, что пациент ещё может. Лечение пролежней и уход за раной проводят врач или медсестра.",
        ],
        helps: [
          "Правильное положение в кровати и регулярные повороты для снижения риска пролежней",
          "Пассивные и активные движения в суставах, чтобы не допустить скованности",
          "Дыхательные упражнения",
          "Сидение в кровати, на краю кровати и, если возможно, вставание на ноги",
          "Безопасное пересаживание с кровати на стул или в коляску",
          "Обучение родственника: как повернуть, усадить и пересадить пациента",
        ],
        home:
          "Лежачему пациенту выйти из дома часто почти невозможно, поэтому реабилитация на дому является естественным выбором. Физиотерапевт видит кровать, комнату и оборудование, которое у вас уже есть, и подскажет, что может пригодиться, например функциональная кровать или матрас. А родственник учится в тех условиях, где ему приходится помогать каждый день.",
        plan:
          "На первом визите физиотерапевт знакомится с диагнозом, выпиской и рекомендациями врача, оценивает, какие движения пациенту доступны, и вместе с семьёй ставит реалистичные цели. Для одних пациентов цель в том, чтобы встать и ходить, для других в том, чтобы избежать осложнений и было удобнее.",
        caution:
          "Если у пациента поднялась температура, стало трудно дышать, внезапно опухла или покраснела голень или появилась внезапная спутанность сознания, обратитесь к врачу, а при тяжёлом состоянии звоните 112. Если на коже появилось покраснение, которое не проходит, или рана, сообщите врачу или медсестре.",
        faq: [
          {
            question: "Есть ли смысл в реабилитации, если пациент уже не ходит?",
            answer:
              "Да. Даже если ходьба сейчас не является целью, реабилитация помогает снизить риск скованности суставов и пролежней, научиться сидеть в кровати и облегчить повседневную жизнь пациента и семьи.",
          },
          {
            question: "Чему вы учите родственников?",
            answer:
              "Как повернуть пациента, как усадить его и пересадить с кровати на стул так, чтобы не навредить ни ему, ни своей спине, и какие простые упражнения делать между визитами.",
          },
          {
            question: "Вы лечите пролежни?",
            answer:
              "Уход за пролежнем или раной проводят врач или медсестра. Физиотерапевт помогает в профилактике: правильным положением, регулярными поворотами и движением.",
          },
        ],
      },
      en: {
        conditionTitle: "Rehabilitation for bedridden patients at home",
        title: "Rehabilitation for Bedridden Patients at Home in Tbilisi: Sitting Up and Help for the Family",
        description:
          "Home physiotherapy for bedridden patients in Tbilisi: positioning, joint movement, sitting up, standing and teaching family members to help.",
        focus:
          "With a bedridden patient, the physiotherapist works on keeping the joints moving, good positioning in bed, sitting up and, where possible, standing and moving about. They also teach a family member how to care for and help the patient safely, without hurting their own back.",
        aboutHeading: "What long bed rest does to the body",
        about: [
          "A person can become bedridden after a stroke, a fracture, a serious illness or because of frailty in old age. With long bed rest, muscles weaken quickly, joints stiffen, breathing becomes shallow, and the risk of pressure sores rises, especially at the base of the spine and the heels.",
          "Rehabilitation helps reduce these complications and keep or regain what the patient can still do. Pressure sores and wounds are treated by a doctor or nurse.",
        ],
        helps: [
          "Good positioning in bed and regular turning to lower the risk of pressure sores",
          "Moving the joints, with or without the patient's own effort, to prevent stiffness",
          "Breathing exercises",
          "Sitting up in bed, on the edge of the bed and, where possible, standing",
          "Moving safely from the bed to a chair or wheelchair",
          "Teaching a family member how to turn, sit up and transfer the patient",
        ],
        home:
          "For a bedridden patient, leaving home is often close to impossible, so rehabilitation at home is the natural choice. The physiotherapist sees the bed, the room and the equipment you already have and tells you what could help, such as an adjustable bed or a special mattress. The family member learns in the very place where they help every day.",
        plan:
          "At the first visit the physiotherapist reads the patient's diagnosis, discharge summary and the doctor's advice, assesses which movements the patient can manage and sets realistic goals with the family. For some patients the goal is to stand and walk, for others it is avoiding complications and comfort.",
        caution:
          "If the patient gets a fever, has difficulty breathing, a calf suddenly swells or turns red, or sudden confusion appears, see a doctor, and in a serious situation call 112. If a red patch of skin doesn't fade or a wound appears, tell the doctor or nurse.",
        faq: [
          {
            question: "Is rehabilitation worth it if the patient can no longer walk?",
            answer:
              "Yes. Even when walking isn't the goal for now, rehabilitation helps lower the risk of stiff joints and pressure sores, helps the patient sit up and makes daily life easier for the patient and the family.",
          },
          {
            question: "What do you teach family members?",
            answer:
              "How to turn the patient, how to sit them up and move them from the bed to a chair without hurting them or their own back, and which simple exercises to do between visits.",
          },
          {
            question: "Do you treat pressure sores?",
            answer:
              "A doctor or nurse cares for pressure sores and wounds. The physiotherapist helps prevent them with good positioning, regular turning and movement.",
          },
        ],
      },
    },
  },
] as const satisfies ReadonlyArray<{ slug: string; copy: Record<SiteLocale, ConditionCopy> }>;

export type RehabilitationSlug = (typeof rehabilitationPages)[number]["slug"];

/** Interface text shared by every condition page. */
export const rehabilitationLabels = {
  ka: {
    breadcrumbLabel: "გვერდის მდებარეობა",
    breadcrumb: "რეაბილიტაციის მიმართულებები",
    helpsHeading: "რაზე მუშაობს რეაბილიტაცია სახლში",
    homeHeading: "რატომ სახლში",
    planHeading: "როგორ იგეგმება რეაბილიტაცია",
    cautionLabel: "მნიშვნელოვანია",
    faqHeading: "ხშირი კითხვები",
    relatedHeading: "სხვა მიმართულებები",
    readAlsoLabel: "ასევე წაიკითხეთ",
    homeLabel: "მთავარი",
    prepareHeading: "როგორ მოვემზადოთ პირველი ვიზიტისთვის",
    prepare:
      "თუ გაქვთ ექიმის რეკომენდაციები ან გამოკვლევის შედეგები, მოამზადეთ ისინი ვიზიტისთვის. ფიზიოთერაპევტი საჭირო აღჭურვილობას თან მოიტანს. ვიზიტის დროსა და ღირებულებას ჩაწერამდე შეგითანხმებთ.",
    visitLink: "პირველი ვიზიტისა და ბინაზე გამოძახების დეტალები",
    bookHeading: "ჩაეწერეთ კონსულტაციაზე",
    call: "დარეკვა",
  },
  ru: {
    breadcrumbLabel: "Навигация",
    breadcrumb: "Направления реабилитации",
    helpsHeading: "Над чем работает реабилитация на дому",
    homeHeading: "Почему на дому",
    planHeading: "Как планируется реабилитация",
    cautionLabel: "Важно",
    faqHeading: "Частые вопросы",
    relatedHeading: "Другие направления",
    readAlsoLabel: "Читайте также",
    homeLabel: "Главная",
    prepareHeading: "Как подготовиться к первому визиту",
    prepare:
      "Если у вас есть рекомендации врача или результаты обследований, подготовьте их к визиту. Физиотерапевт привезёт необходимое оборудование с собой. Время и стоимость визита согласуем до записи.",
    visitLink: "Подробнее о первом визите и вызове на дом",
    bookHeading: "Запишитесь на консультацию",
    call: "Позвонить",
  },
  en: {
    breadcrumbLabel: "Breadcrumb",
    breadcrumb: "Rehabilitation by diagnosis",
    helpsHeading: "What rehabilitation at home works on",
    homeHeading: "Why at home",
    planHeading: "How rehabilitation is planned",
    cautionLabel: "Important",
    faqHeading: "Common questions",
    relatedHeading: "Other conditions we work with",
    readAlsoLabel: "Read also",
    homeLabel: "Home",
    prepareHeading: "How to prepare for the first visit",
    prepare:
      "If you have the doctor's recommendations or test results, have them ready for the visit. The physiotherapist brings the equipment needed. We agree on the time and price of the visit before booking.",
    visitLink: "More about the first visit and home call-outs",
    bookHeading: "Book a consultation",
    call: "Call",
  },
} satisfies Record<SiteLocale, Record<string, string>>;

/** /rehabilitacia/x, /ru/rehabilitacia/x, /en/rehabilitacia/x. */
export function rehabilitationPath(slug: RehabilitationSlug, locale: SiteLocale = "ka") {
  return `${locale === "ka" ? "" : `/${locale}`}/rehabilitacia/${slug}`;
}

export function rehabilitationUrl(slug: RehabilitationSlug, locale: SiteLocale) {
  return `${SITE_URL}${rehabilitationPath(slug, locale)}`;
}

export function findRehabilitationPage(slug: string) {
  return rehabilitationPages.find((page) => page.slug === slug);
}

/** The condition page a homepage Conditions item links to, if it has one. */
export function rehabilitationPageForCondition(locale: SiteLocale, conditionTitle: string) {
  return rehabilitationPages.find((page) => page.copy[locale].conditionTitle === conditionTitle);
}

/** Links from the breadcrumb back to the Conditions section of that language's homepage. */
export function conditionsSectionPath(locale: SiteLocale) {
  const home = landingPaths.home[locale];
  return `${home === "/" ? "/" : home}#conditions`;
}

export function rehabilitationMetadata(slug: RehabilitationSlug, locale: SiteLocale): Metadata {
  const page = rehabilitationPages.find((candidate) => candidate.slug === slug)!;
  const { title, description } = page.copy[locale];
  const url = rehabilitationUrl(slug, locale);

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(siteLocales.map((language) => [language, rehabilitationUrl(slug, language)])),
    },
    openGraph: {
      type: "article",
      locale: { ka: "ka_GE", ru: "ru_RU", en: "en_US" }[locale],
      url,
      siteName: "HomeRehab",
      title,
      description,
      images: [{ url: "/cover.jpg", width: 1600, height: 876, alt: title }],
    },
  };
}
