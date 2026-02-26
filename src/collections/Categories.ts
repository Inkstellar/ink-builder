import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'

import { adminOnly } from '@/access/adminOnly'

export const Categories: CollectionConfig = {
  slug: 'categories',
  access: {
    create: adminOnly,
    delete: adminOnly,
    read: () => true,
    update: adminOnly,
  },
  admin: {
    useAsTitle: 'title',
    group: 'Content',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'categoryType',
      type: 'select',
      options: [
        { label: 'Comics', value: 'comics' },
        { label: 'Manga', value: 'manga' },
        { label: 'Graphic Novel', value: 'graphic_novel' },
        { label: 'Indian Comics', value: 'indian_comics' },
        { label: 'Indie/Small Press', value: 'indie' },
        { label: 'Collectibles', value: 'collectibles' },
        { label: 'General', value: 'general' },
      ],
    },
    {
      name: 'isFeatured',
      type: 'checkbox',
      label: 'Featured Category',
    },
    {
      name: 'displayOrder',
      type: 'number',
      label: 'Display Order',
    },
    slugField({
      position: undefined,
    }),
  ],
}
