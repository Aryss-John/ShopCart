import { HomeIcon } from "@sanity/icons";
import { defineField } from "sanity";

export const addressType = {
  name: "address",
  title: "Addresses",
  type: "document",
  icon: HomeIcon,
  fields: [
    defineField({
      name: "name",
      title: "Address name",
      type: "string",
      description: "Name of the address (e.g., Home, Work)",
      validation: (Rule) => Rule.required().max(50),
    }),
    defineField({
      name: "email",
      title: "User Email",
      type: "email",
    }),
    defineField({
      name: "street",
      title: "Street Address",
      type: "string",
      description: "Street address including house number",
      validation: (Rule) => Rule.required().min(5).max(100),
    }),
    defineField({
      name: "city",
      title: "City",
      type: "string",
      description: "City name",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "province",
      title: "Province",
      type: "string",
      description: "Province name",
      validation: (Rule) => Rule.required().uppercase(),
    }),
    defineField({
      name: "zipCode",
      title: "Zip Code",
      type: "string",
      description: "Zip code (e.g., 3022)",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "default",
      title: "Default Address",
      type: "boolean",
      description: "Mark as default address",
      initialValue: false,
    }),
    defineField({
      name: "createdAt",
      title: "Created At",
      type: "datetime",
      initialValue: new Date().toISOString(),
      readOnly: true,
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "address",
      city: "city",
      province: "province",
      postalCode: "zipCode",
      isDefault: "default",
    },
    prepare({
      title,
      street,
      city,
      province,
      zipCode,
      isDefault,
    }: {
      title?: string;
      street?: string;   
      city?: string;
      province?: string;
      zipCode?: string;
      isDefault?: boolean;
    }) {
      return {
        title: `${title ?? "Untitled"} ${isDefault ? "(Default)" : ""}`,
        subtitle: `${street ?? ""}, ${city ?? ""}, ${province ?? ""}, ${zipCode ?? ""}`,
      };
    },
  },
};
