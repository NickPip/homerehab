import type { CalloutSection } from "./callout";
import { PHONE_DISPLAY } from "./site";

export const englishVisit = {
  heading: "Physiotherapist Home Visit in Tbilisi — How to Prepare",
  intro: "We agree on your district, appointment time, and price before booking. At the first visit, the physiotherapist assesses your needs and makes an individual plan. Have any doctor's instructions or test results ready for the appointment.",
  scope: "Home physiotherapy is scheduled care. For an acute condition or sudden deterioration, contact a doctor or call 112 for emergency assistance.",
  homeLabel: "Home",
  visitLabel: "Physiotherapist Home Visit",
  breadcrumbLabel: "Breadcrumb",
  callLabel: "Call",
  faqHeading: "Questions About Home Visits",
  whatsappHint: "This opens a WhatsApp chat where you can review and send your message.",
  servicesLink: "Rehabilitation services",
  conditionsLink: "Conditions we help with",
  coverageLink: "Tbilisi districts",
  cta: `Call ${PHONE_DISPLAY} or message us on WhatsApp. During the free consultation, we can discuss whether a home visit suits your needs and agree on time and cost. We work Monday to Saturday, 09:00–19:00.`,
  sections: [
    {
      heading: "Booking and the Free Consultation",
      body: `Call ${PHONE_DISPLAY} or send a WhatsApp message. Patients and family members can arrange visits. The consultation covers whether a home visit is suitable, what to prepare, and what it will cost. If you have recent medical notes, keep them handy. We typically ask about:`,
      bullets: [
        "The patient's age",
        "What happened and when, such as an operation, a stroke, a fracture, or ongoing pain",
        "Any diagnosis, instructions from the treating doctor, or test results",
        "How the patient gets around, including any mobility aids or help they use",
        "The district and preferred days and times",
      ],
    },
    {
      heading: "Appointment Times and Areas Covered",
      body: "We visit patients across Tbilisi, including Vake, Saburtalo, Isani, Gldani, and Didi Digomi. For an address outside the city, ask about availability when booking. The district helps us confirm the price and suggest a time. Our working hours are Monday to Saturday, 09:00–19:00. To confirm a booking, we need the address, floor, and the phone number of the person meeting the physiotherapist. Call if you need to reschedule.",
    },
    {
      heading: "Your First Visit and Assessment",
      body: "The specialist brings the equipment. A visit typically takes 45–60 minutes. During the first visit, the physiotherapist reviews any medical notes, checks movement and strength, and assesses how the patient sits, stands, and moves around at home. If the patient has difficulty getting out of bed, discuss any documents needed for a bedside assessment when booking. First exercises depend on the patient's condition and the treating doctor's instructions. Family members can attend. To prepare, set aside:",
      bullets: [
        "Any discharge notes, test results, and doctor's instructions",
        "A list of current medicines",
        "A clear space next to the bed or on the floor",
        "Comfortable clothing for movement",
        "Any cane, crutches, or walking frame the patient already uses",
      ],
    },
    {
      heading: "Your Written Rehabilitation Plan",
      body: "After the assessment, you receive a written plan with the starting point, goals, and exercises. You can share it with the treating doctor or family members supporting the patient. The physiotherapist takes the doctor's instructions into account and reviews the number and frequency of sessions as the patient progresses.",
    },
    {
      heading: "Follow-up Visits",
      body: "At each visit, the physiotherapist checks how the patient responded to the last session and selects exercises for the current appointment. The plan may include manual techniques alongside movement exercises. At the end of the visit, the specialist reviews the home exercises and schedules the next session. If pain worsens during a session, tell the physiotherapist so they can reduce the load or stop the session.",
    },
    {
      heading: "Between Visits and at the End of the Programme",
      body: "The physiotherapist shows you exercises to do between visits. If the patient needs help, the specialist can teach a family member how to support those movements. Keep notes on how the exercises went so you can discuss them at the next visit. At the end of the programme, the specialist repeats the assessment and discusses what to continue at home.",
    },
  ] satisfies CalloutSection[],
  faq: [
    {
      question: "Can a family member attend a session?",
      answer: "Yes. It can be helpful at the first visit, especially if the family member helps daily. The physiotherapist can show them how to support the patient's home exercises and movements.",
    },
    {
      question: "What if the patient cannot get out of bed?",
      answer: "Tell us when booking so we can discuss a bedside assessment. Have a current note or instructions from the treating doctor ready. If the patient has suddenly lost the ability to stand, seek medical help first.",
    },
    {
      question: "Can I book for a parent if I live in another city?",
      answer: "Yes. Share the address, floor, and phone number of the person who will meet the physiotherapist. You can share the written rehabilitation plan with family members.",
    },
    {
      question: "What should I do if pain gets worse during a session?",
      answer: "Tell the physiotherapist. They can reduce the load or stop the session. If pain persists or the person's general condition worsens, contact the treating doctor. Call 112 for emergency symptoms such as chest pain, shortness of breath, swelling in one lower leg, sudden weakness, or speech difficulties.",
    },
    {
      question: "How do I reschedule or cancel a visit?",
      answer: `Call ${PHONE_DISPLAY} or message us on WhatsApp. We can help find another time. Working hours are Monday to Saturday, 09:00–19:00.`,
    },
  ],
};
