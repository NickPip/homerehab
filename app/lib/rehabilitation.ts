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
    slug: "skoliozi",
    copy: {
      ka: {
        conditionTitle: "ტანადობის დარღვევა და სკოლიოზი",
        title: "სკოლიოზი და ტანადობის დარღვევა: ფიზიოთერაპია სახლში, თბილისში",
        description:
          "სკოლიოზი და ტანადობის დარღვევა მოზარდებსა და ზრდასრულებში: რას აკეთებს ფიზიოთერაპია ბინაზე, თბილისში, და რა როლი აქვს ორთოპედს.",
        focus:
          "სკოლიოზისა და ტანადობის დარღვევის დროს ფიზიოთერაპევტი მუშაობს ზურგის კუნთების ძალაზე, ტანადობასა და სხეულის სიმეტრიაზე, ასევე იმ ყოველდღიურ ჩვევებზე, რომლებიც ზურგს ტვირთავს, მაგალითად ჯდომასა და ჩანთის ტარებაზე. ვმუშაობთ მოზარდებთან და ზრდასრულებთან.",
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
          "ტანადობაზე დიდ გავლენას ყოველდღიური ჩვევები ახდენს. სახლში ფიზიოთერაპევტი ხედავს მაგიდას, სკამსა და საწოლს, სადაც პაციენტი სწავლობს ან მუშაობს, და ვარჯიშებს ისე არჩევს, რომ ისინი დღის რიტმში ჩაჯდეს. მოზარდის სეანსს შეიძლება მშობელიც დაესწროს და ისწავლოს, როგორ დაეხმაროს შვილს ვარჯიშებში.",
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
        conditionTitle: "Нарушения осанки и сколиоз",
        title: "Сколиоз и нарушения осанки: физиотерапия на дому в Тбилиси",
        description:
          "Сколиоз и нарушения осанки у подростков и взрослых: что делает физиотерапия на дому в Тбилиси и какую роль играет ортопед.",
        focus:
          "При сколиозе и нарушениях осанки физиотерапевт работает над силой мышц спины, осанкой и симметрией тела, а также над повседневными привычками, которые нагружают спину, например над тем, как сидеть и носить сумку. Мы работаем с подростками и взрослыми.",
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
          "На осанку сильно влияют повседневные привычки. Дома физиотерапевт видит стол, стул и кровать, где пациент учится или работает, и подбирает упражнения так, чтобы они вписались в распорядок дня. На занятии подростка может присутствовать родитель и научиться помогать с упражнениями.",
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
        conditionTitle: "Posture problems and scoliosis",
        title: "Scoliosis and Posture Problems: Physiotherapy at Home in Tbilisi",
        description:
          "Scoliosis and posture problems in teenagers and adults: what physiotherapy at home in Tbilisi does, and the orthopaedist's role.",
        focus:
          "With scoliosis and posture problems, the physiotherapist works on back muscle strength, posture and body symmetry, and on everyday habits that load the back, such as how you sit and carry a bag. We work with teenagers and adults.",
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
          "Everyday habits have a big effect on posture. At home the physiotherapist sees the desk, chair and bed where the patient studies or works, and chooses exercises that fit into the day. A parent can attend a teenager's session and learn how to help with the exercises.",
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
