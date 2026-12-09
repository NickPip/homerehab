import type { CollectionConfig } from "payload";
import { isAdmin } from "../access";

/**
 * Callback requests sent from the form on the site. Created by the /api/callback route on the
 * server (never through Payload's public REST API), and only admins can see them, since patients
 * describe their health problem in the message.
 */
export const Leads: CollectionConfig = {
  slug: "leads",
  labels: { singular: "Callback request", plural: "Callback requests" },
  admin: {
    useAsTitle: "name",
    group: "Patients",
    defaultColumns: ["name", "phone", "district", "source", "status", "createdAt"],
    description: "Requests from the callback form. Call the patient back, then set the status.",
  },
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  defaultSort: "-createdAt",
  fields: [
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "new",
      index: true,
      admin: { position: "sidebar" },
      options: [
        { label: "New — not called yet", value: "new" },
        { label: "Contacted", value: "contacted" },
        { label: "Visit booked", value: "booked" },
        { label: "Closed / not interested", value: "closed" },
        { label: "Spam", value: "spam" },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "name", type: "text", required: true, maxLength: 100 },
        { name: "phone", type: "text", required: true, index: true, maxLength: 40 },
      ],
    },
    { name: "district", type: "text", maxLength: 100 },
    { name: "message", type: "textarea", maxLength: 2000, admin: { description: "What the patient wrote" } },
    { name: "notes", type: "textarea", admin: { description: "Your own notes after the call" } },
    {
      name: "locale",
      type: "select",
      defaultValue: "ka",
      options: ["ka", "ru", "en"],
      admin: { position: "sidebar", readOnly: true, description: "Language of the page the form was sent from" },
    },
    { name: "page", type: "text", admin: { position: "sidebar", readOnly: true } },
    {
      name: "source",
      type: "text",
      admin: {
        position: "sidebar",
        readOnly: true,
        description: "Where the visitor came from: Google search, Google Maps, an ad, Facebook, direct...",
      },
    },
    {
      name: "notification",
      type: "group",
      admin: {
        position: "sidebar",
        readOnly: true,
        description: "Whether the owner was told about this request by Telegram or email.",
      },
      fields: [
        { name: "sentAt", type: "date", admin: { date: { pickerAppearance: "dayAndTime" } } },
        { name: "channels", type: "text" },
        { name: "error", type: "text" },
      ],
    },
  ],
};
