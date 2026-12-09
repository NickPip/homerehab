import type { CollectionConfig } from "payload";
import { isStaff, publishedOrStaff } from "../access";
import { slugField } from "../fields/slug";

export const Products: CollectionConfig = {
  slug: "products",
  admin: {
    useAsTitle: "title",
    group: "Shop",
    defaultColumns: ["title", "productType", "price", "stock", "_status"],
  },
  versions: { drafts: true },
  access: { read: publishedOrStaff, create: isStaff, update: isStaff, delete: isStaff },
  fields: [
    { name: "title", type: "text", required: true, localized: true },
    {
      name: "productType",
      type: "select",
      required: true,
      defaultValue: "physical",
      options: [
        { label: "Physical product (delivered)", value: "physical" },
        { label: "Session package (home visits)", value: "sessionPackage" },
        { label: "Online training video (coming later)", value: "onlineCourse" },
      ],
      admin: { position: "sidebar" },
    },
    {
      type: "row",
      fields: [
        { name: "price", type: "number", required: true, min: 0, admin: { description: "GEL (₾)" } },
        {
          name: "compareAtPrice",
          type: "number",
          min: 0,
          admin: { description: "Optional old price, shown crossed out" },
        },
      ],
    },
    {
      name: "sessions",
      type: "number",
      min: 1,
      admin: {
        condition: (data) => data?.productType === "sessionPackage",
        description: "Number of home visits in the package",
      },
    },
    {
      type: "row",
      admin: { condition: (data) => data?.productType === "physical" },
      fields: [
        { name: "sku", type: "text" },
        {
          name: "stock",
          type: "number",
          min: 0,
          admin: { description: "Leave empty if you don't track stock" },
        },
      ],
    },
    { name: "excerpt", type: "textarea", localized: true, maxLength: 300 },
    { name: "images", type: "upload", relationTo: "media", hasMany: true },
    { name: "description", type: "richText", localized: true },
    slugField(),
  ],
};
