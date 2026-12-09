import path from "path";
import type { CollectionConfig } from "payload";
import { anyone, isStaff } from "../access";

export const Media: CollectionConfig = {
  slug: "media",
  admin: { group: "Content" },
  access: { read: anyone, create: isStaff, update: isStaff, delete: isStaff },
  upload: {
    // Uploaded files live in ./media (a Docker volume in production).
    staticDir: process.env.MEDIA_DIR || path.resolve(process.cwd(), "media"),
    mimeTypes: ["image/*"],
    imageSizes: [
      { name: "thumbnail", width: 400 },
      { name: "card", width: 800 },
      { name: "hero", width: 1600 },
    ],
    adminThumbnail: "thumbnail",
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
      localized: true,
      admin: { description: "Describe the image for blind visitors and Google Images." },
    },
  ],
};
