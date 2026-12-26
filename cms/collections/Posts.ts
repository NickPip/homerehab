import { APIError, type CollectionConfig } from "payload";
import { isStaff, publishedOrStaff } from "../access";
import { slugField } from "../fields/slug";
import { notifySocialOnPublish } from "../hooks/notifySocial";

export const Posts: CollectionConfig = {
  slug: "posts",
  admin: {
    useAsTitle: "title",
    group: "Blog",
    defaultColumns: ["title", "slug", "_status", "aiGenerated", "publishedAt"],
    description:
      "Medical content: every AI-written draft must be reviewed by a specialist before it can be published.",
  },
  // Drafts + version history. Visitors only ever see the published version.
  versions: { drafts: true, maxPerDoc: 30 },
  access: { read: publishedOrStaff, create: isStaff, update: isStaff, delete: isStaff },
  defaultSort: "-publishedAt",
  fields: [
    { name: "title", type: "text", required: true, localized: true },
    {
      name: "excerpt",
      type: "textarea",
      localized: true,
      maxLength: 300,
      admin: { description: "1–2 sentences shown on the blog list and used as the Google description." },
    },
    { name: "heroImage", type: "upload", relationTo: "media" },
    { name: "content", type: "richText", localized: true, required: true },

    slugField(),
    {
      name: "publishedAt",
      type: "date",
      admin: { position: "sidebar", date: { pickerAppearance: "dayAndTime" } },
      hooks: {
        beforeChange: [
          ({ value, siblingData }) =>
            value ?? (siblingData._status === "published" ? new Date().toISOString() : value),
        ],
      },
    },
    { name: "author", type: "relationship", relationTo: "users", admin: { position: "sidebar" } },
    {
      name: "categories",
      type: "relationship",
      relationTo: "categories",
      hasMany: true,
      admin: { position: "sidebar" },
    },

    {
      type: "collapsible",
      label: "Medical review",
      admin: { position: "sidebar", initCollapsed: false },
      fields: [
        {
          name: "aiGenerated",
          type: "checkbox",
          label: "Written by AI",
          defaultValue: false,
        },
        {
          name: "reviewedBy",
          type: "relationship",
          relationTo: "users",
          label: "Reviewed by specialist",
        },
        { name: "reviewedAt", type: "date" },
        {
          name: "reviewedInTelegramBy",
          type: "text",
          label: "Approved by (doctor)",
          admin: {
            readOnly: true,
            description:
              "Daily AI articles: the doctor who picked and published it. Admin only; the site shows “Reviewed by HomeRehab doctors” with no name.",
          },
        },
      ],
    },

    {
      type: "collapsible",
      label: "Facebook",
      admin: { position: "sidebar", initCollapsed: false },
      fields: [
        {
          name: "facebookPost",
          type: "textarea",
          label: "Facebook post (Georgian)",
          maxLength: 2000,
          admin: {
            description:
              "2–4 lines in Georgian: a hook, the main point, an invitation to read. The article link and its picture are added automatically. Empty = the excerpt is used. After publishing you get it in Telegram and choose whether to post it.",
          },
        },
      ],
    },
  ],
  hooks: {
    afterChange: [notifySocialOnPublish],
    beforeChange: [
      ({ data, originalDoc }) => {
        const reviewed =
          data.reviewedBy || data.reviewedInTelegramBy || originalDoc?.reviewedInTelegramBy;
        if (data._status === "published" && data.aiGenerated && !reviewed) {
          throw new APIError(
            "This post was written by AI. A specialist must review it and be set in “Reviewed by specialist” before it can be published.",
            400,
            undefined,
            true,
          );
        }
        if (data.reviewedBy && !data.reviewedAt) data.reviewedAt = new Date().toISOString();
        return data;
      },
    ],
  },
};
