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
