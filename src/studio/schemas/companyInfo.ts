import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'companyInfo',
  title: 'Company Information',
  type: 'document',
  fields: [
    defineField({
      name: 'companyName',
      title: 'Company Name',
      type: 'string',
      initialValue: 'Shenzhen Chengtiantai Cable Industry Development Co., Ltd.',
    }),
    defineField({
      name: 'shortName',
      title: 'Short Name',
      type: 'string',
      initialValue: 'CTT CABLE',
    }),
    defineField({
      name: 'slogan',
      title: 'Company Slogan',
      type: 'string',
      initialValue: 'China Good Quality Flame Retardant Cable Supplier',
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      initialValue: 'annie@cttcable.com',
    }),
    defineField({
      name: 'phone',
      title: 'Phone',
      type: 'string',
      initialValue: '+86 13670012325',
    }),
    defineField({
      name: 'address',
      title: 'Address',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'aboutDescription',
      title: 'About Us Description',
      type: 'text',
      rows: 5,
    }),
    defineField({
      name: 'stats',
      title: 'Statistics',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string' }),
            defineField({ name: 'value', title: 'Value', type: 'string' }),
          ],
        },
      ],
    }),
  ],
});
