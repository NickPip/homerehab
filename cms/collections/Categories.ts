import type { CollectionConfig } from "payload";
import { anyone, isStaff } from "../access";
import { slugField } from "../fields/slug";

export const Categories: CollectionConfig = {
  slug: "categories",
  admin: { useAsTitle: "title", group: "Blog" },
  access: { read: anyone, create: isStaff, update: isStaff, delete: isStaff },
  fields: [{ name: "title", type: "text", required: true, localized: true }, slugField()],
};
