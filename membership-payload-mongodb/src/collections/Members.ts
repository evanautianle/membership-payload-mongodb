import type { CollectionConfig } from 'payload';

export const Members: CollectionConfig = {
  slug: 'members',
  admin: {
    defaultColumns: ['name', 'email', 'student_id', 'payment_status'],
    useAsTitle: 'name',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'student_id',
      type: 'text',
      required: true,
    },
    {
      name: 'payment_status',
      type: 'checkbox',
      label: 'Payment Complete',
      defaultValue: false,
    },
  ],
  timestamps: true,
};
