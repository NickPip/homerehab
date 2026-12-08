import type { CollectionConfig } from "payload";
import { isAdmin, isAdminField } from "../access";

export const Users: CollectionConfig = {
  slug: "users",
  admin: { useAsTitle: "email", defaultColumns: ["name", "email", "role"], group: "Settings" },
  auth: true,
  access: {
    // The very first user can be created on the /admin setup screen; after that only admins add people.
    create: async ({ req }) => {
      if (req.user) return isAdmin({ req });
      const { totalDocs } = await req.payload.count({ collection: "users", overrideAccess: true });
      return totalDocs === 0;
    },
    read: ({ req }) => Boolean(req.user),
    update: ({ req, id }) => isAdmin({ req }) || req.user?.id === id,
    delete: isAdmin,
  },
  fields: [
    { name: "name", type: "text", required: true },
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "editor",
      options: [
        { label: "Admin — everything, including orders and users", value: "admin" },
        { label: "Editor — blog posts, products and media", value: "editor" },
      ],
      access: { update: isAdminField },
      // The first account created becomes the admin.
      hooks: {
        beforeChange: [
          async ({ req, operation, value }) => {
            if (operation !== "create") return value;
            const { totalDocs } = await req.payload.count({ collection: "users", overrideAccess: true });
            return totalDocs === 0 ? "admin" : value;
          },
        ],
      },
    },
    {
      name: "title",
      type: "text",
      localized: true,
      admin: { description: "Shown under the author's name on blog posts, e.g. ფიზიკური თერაპევტი" },
    },
  ],
};
