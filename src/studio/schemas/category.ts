import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'category',
  title: 'Product Category',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Category Name',
      type: 'object',
      fields: [
        defineField({ name: 'en', title: 'English', type: 'string', validation: (rule) => rule.required() }),
        defineField({ name: 'fr', title: 'Français', type: 'string' }),
        defineField({ name: 'de', title: 'Deutsch', type: 'string' }),
        defineField({ name: 'es', title: 'Español', type: 'string' }),
        defineField({ name: 'pt', title: 'Português', type: 'string' }),
        defineField({ name: 'ru', title: 'Русский', type: 'string' }),
        defineField({ name: 'it', title: 'Italiano', type: 'string' }),
        defineField({ name: 'nl', title: 'Nederlands', type: 'string' }),
        defineField({ name: 'ja', title: '日本語', type: 'string' }),
        defineField({ name: 'ko', title: '한국어', type: 'string' }),
        defineField({ name: 'vi', title: 'Tiếng Việt', type: 'string' }),
        defineField({ name: 'th', title: 'ไทย', type: 'string' }),
        defineField({ name: 'id', title: 'Indonesia', type: 'string' }),
        defineField({ name: 'el', title: 'Ελληνικά', type: 'string' }),
      ],
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name.en', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 0,
    }),
  ],
  orderings: [
    { title: 'Display Order', name: 'order', by: [{ field: 'order', direction: 'asc' }] },
  ],
});
