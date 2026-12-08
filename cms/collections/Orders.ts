import type { CollectionConfig } from "payload";
import { isAdmin } from "../access";

/**
 * Orders are created by the checkout code on the server (not by visitors through the API), and
 * only admins can see or change them. Card payment through BOG / TBC fills in the payment group.
 */
export const Orders: CollectionConfig = {
  slug: "orders",
  admin: {
    useAsTitle: "orderNumber",
    group: "Shop",
    defaultColumns: ["orderNumber", "status", "total", "createdAt"],
  },
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    {
      name: "orderNumber",
      type: "text",
      unique: true,
      admin: { readOnly: true, position: "sidebar" },
      hooks: {
        beforeChange: [
          ({ value, operation }) => {
            if (value || operation !== "create") return value;
            const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
            return `HR-${date}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
          },
        ],
      },
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "pending",
      admin: { position: "sidebar" },
      options: [
        { label: "Waiting for payment", value: "pending" },
        { label: "Paid", value: "paid" },
        { label: "Payment failed", value: "failed" },
        { label: "Delivered / sessions scheduled", value: "fulfilled" },
        { label: "Cancelled", value: "cancelled" },
        { label: "Refunded", value: "refunded" },
      ],
    },
    {
      name: "items",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "product", type: "relationship", relationTo: "products", required: true },
        // Copies taken at checkout, so later price or name changes don't rewrite old orders.
        { name: "title", type: "text", required: true },
        { name: "unitPrice", type: "number", required: true, min: 0 },
        { name: "quantity", type: "number", required: true, min: 1, defaultValue: 1 },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "total", type: "number", required: true, min: 0, admin: { description: "GEL (₾)" } },
        { name: "currency", type: "text", defaultValue: "GEL", admin: { readOnly: true } },
      ],
    },
    {
      name: "customer",
      type: "group",
      fields: [
        { name: "name", type: "text", required: true },
        { name: "phone", type: "text", required: true },
        { name: "email", type: "email" },
        { name: "district", type: "text" },
        { name: "address", type: "textarea" },
        { name: "note", type: "textarea" },
      ],
    },
    {
      name: "payment",
      type: "group",
      admin: { description: "Filled in by the payment gateway." },
      fields: [
        {
          name: "provider",
          type: "select",
          options: [
            { label: "Bank of Georgia", value: "bog" },
            { label: "TBC Bank", value: "tbc" },
          ],
        },
        { name: "providerOrderId", type: "text", index: true },
        { name: "paidAt", type: "date" },
      ],
    },
    {
      name: "locale",
      type: "select",
      defaultValue: "ka",
      options: ["ka", "ru", "en"],
      admin: { position: "sidebar", description: "Language the customer ordered in" },
    },
  ],
};
