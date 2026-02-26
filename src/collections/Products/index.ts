import { CallToAction } from '@/blocks/CallToAction/config'
import { Content } from '@/blocks/Content/config'
import { MediaBlock } from '@/blocks/MediaBlock/config'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'
import { CollectionOverride } from '@payloadcms/plugin-ecommerce/types'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import {
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { DefaultDocumentIDType, slugField, Where } from 'payload'

export const ProductsCollection: CollectionOverride = ({ defaultCollection }) => ({
  ...defaultCollection,
  admin: {
    ...defaultCollection?.admin,
    defaultColumns: ['title', 'enableVariants', '_status', 'variants.variants'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'products',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'products',
        req,
      }),
    useAsTitle: 'title',
  },
  defaultPopulate: {
    ...defaultCollection?.defaultPopulate,
    title: true,
    slug: true,
    variantOptions: true,
    variants: true,
    enableVariants: true,
    gallery: true,
    priceInUSD: true,
    inventory: true,
    meta: true,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [
            {
              name: 'description',
              type: 'richText',
              editor: lexicalEditor({
                features: ({ rootFeatures }) => {
                  return [
                    ...rootFeatures,
                    HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
                    FixedToolbarFeature(),
                    InlineToolbarFeature(),
                    HorizontalRuleFeature(),
                  ]
                },
              }),
              label: false,
              required: false,
            },
            {
              name: 'gallery',
              type: 'array',
              minRows: 1,
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  required: true,
                },
                {
                  name: 'variantOption',
                  type: 'relationship',
                  relationTo: 'variantOptions',
                  admin: {
                    condition: (data) => {
                      return data?.enableVariants === true && data?.variantTypes?.length > 0
                    },
                  },
                  filterOptions: ({ data }) => {
                    if (data?.enableVariants && data?.variantTypes?.length) {
                      const variantTypeIDs = data.variantTypes.map((item: any) => {
                        if (typeof item === 'object' && item?.id) {
                          return item.id
                        }
                        return item
                      }) as DefaultDocumentIDType[]

                      if (variantTypeIDs.length === 0)
                        return {
                          variantType: {
                            in: [],
                          },
                        }

                      const query: Where = {
                        variantType: {
                          in: variantTypeIDs,
                        },
                      }

                      return query
                    }

                    return {
                      variantType: {
                        in: [],
                      },
                    }
                  },
                },
              ],
            },

            {
              name: 'layout',
              type: 'blocks',
              blocks: [CallToAction, Content, MediaBlock],
            },
          ],
          label: 'Content',
        },
        {
          fields: [
            ...defaultCollection.fields,
            // Comic-specific fields
            {
              name: 'comicDetails',
              type: 'group',
              fields: [
                {
                  name: 'publisher',
                  type: 'select',
                  options: [
                    { label: 'Marvel', value: 'marvel' },
                    { label: 'DC Comics', value: 'dc' },
                    { label: 'Image Comics', value: 'image' },
                    { label: 'Dark Horse', value: 'dark_horse' },
                    { label: 'IDW Publishing', value: 'idw' },
                    { label: 'Viz Media', value: 'viz_media' },
                    { label: 'Penguin Random House India', value: 'prhi' },
                    { label: 'DC Black Label', value: 'dc_black_label' },
                    { label: 'Marvel Black Label', value: 'marvel_black_label' },
                    { label: 'Shueisha', value: 'shueisha' },
                    { label: 'Kodansha', value: 'kodansha' },
                    { label: 'Yen Press', value: 'yen_press' },
                    { label: 'Vertical', value: 'vertical' },
                    { label: 'Seven Seas', value: 'seven_seas' },
                    { label: 'J-Novel Club', value: 'j_novel_club' },
                    { label: 'Fantagraphics', value: 'fantagraphics' },
                    { label: 'Drawn & Quarterly', value: 'drawn_quarterly' },
                    { label: 'Humanoids', value: 'humanoids' },
                    { label: 'Papercutz', value: 'papercutz' },
                    { label: 'Archie Comics', value: 'archie' },
                    { label: 'Titan Comics', value: 'titan' },
                    { label: 'BOOM! Studios', value: 'boom_studios' },
                    { label: 'Ava Publishing', value: 'ava' },
                    { label: 'Amulet Books', value: 'amulet' },
                    { label: 'First Second', value: 'first_second' },
                    { label: 'HarperCollins India', value: 'harpercollins_india' },
                    { label: 'Campfire', value: 'campfire' },
                    { label: 'Graphic India', value: 'graphic_india' },
                    { label: 'Paataka', value: 'paataka' },
                    { label: 'Other', value: 'other' },
                  ],
                },
                {
                  name: 'author',
                  type: 'text',
                },
                {
                  name: 'artist',
                  type: 'text',
                },
                {
                  name: 'series',
                  type: 'text',
                },
                {
                  name: 'volume',
                  type: 'number',
                },
                {
                  name: 'genre',
                  type: 'select',
                  hasMany: true,
                  options: [
                    { label: 'Superhero', value: 'superhero' },
                    { label: 'Manga', value: 'manga' },
                    { label: 'Graphic Novel', value: 'graphic_novel' },
                    { label: 'Indie', value: 'indie' },
                    { label: 'Horror', value: 'horror' },
                    { label: 'Sci-Fi', value: 'sci_fi' },
                    { label: 'Fantasy', value: 'fantasy' },
                    { label: 'Romance', value: 'romance' },
                    { label: 'Mystery', value: 'mystery' },
                    { label: 'Thriller', value: 'thriller' },
                    { label: 'Comedy', value: 'comedy' },
                    { label: 'Drama', value: 'drama' },
                    { label: 'Action', value: 'action' },
                    { label: 'Adventure', value: 'adventure' },
                    { label: 'Biography', value: 'biography' },
                    { label: 'History', value: 'history' },
                    { label: 'Art Book', value: 'art_book' },
                    { label: 'Manhwa', value: 'manhwa' },
                    { label: 'Manhua', value: 'manhua' },
                  ],
                },
                {
                  name: 'language',
                  type: 'select',
                  options: [
                    { label: 'English', value: 'english' },
                    { label: 'Hindi', value: 'hindi' },
                    { label: 'Tamil', value: 'tamil' },
                    { label: 'Telugu', value: 'telugu' },
                    { label: 'Malayalam', value: 'malayalam' },
                    { label: 'Kannada', value: 'kannada' },
                    { label: 'Japanese', value: 'japanese' },
                    { label: 'Korean', value: 'korean' },
                    { label: 'Chinese', value: 'chinese' },
                    { label: 'French', value: 'french' },
                    { label: 'Spanish', value: 'spanish' },
                    { label: 'German', value: 'german' },
                  ],
                },
                {
                  name: 'format',
                  type: 'select',
                  options: [
                    { label: 'Single Issue', value: 'single_issue' },
                    { label: 'Trade Paperback', value: 'trade_paperback' },
                    { label: 'Hardcover', value: 'hardcover' },
                    { label: 'Digital', value: 'digital' },
                    { label: 'Manga Tankobon', value: 'tankobon' },
                    { label: 'Manga Volume', value: 'manga_volume' },
                    { label: 'Omnibus', value: 'omnibus' },
                    { label: 'Graphic Novel', value: 'graphic_novel' },
                  ],
                },
                {
                  name: 'ageRating',
                  type: 'select',
                  options: [
                    { label: 'All Ages', value: 'all_ages' },
                    { label: 'Teen', value: 'teen' },
                    { label: 'Teen Plus', value: 'teen_plus' },
                    { label: 'Mature', value: 'mature' },
                    { label: 'Adult', value: 'adult' },
                  ],
                },
                {
                  name: 'isbn',
                  type: 'text',
                },
                {
                  name: 'pageCount',
                  type: 'number',
                },
                {
                  name: 'publicationDate',
                  type: 'date',
                },
                {
                  name: 'isManga',
                  type: 'checkbox',
                  label: 'Is Manga',
                },
              ],
              label: 'Comic Details',
            },
            {
              name: 'relatedProducts',
              type: 'relationship',
              filterOptions: ({ id }) => {
                if (id) {
                  return {
                    id: {
                      not_in: [id],
                    },
                  }
                }

                // ID comes back as undefined during seeding so we need to handle that case
                return {
                  id: {
                    exists: true,
                  },
                }
              },
              hasMany: true,
              relationTo: 'products',
            },
          ],
          label: 'Product Details',
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),

            MetaDescriptionField({}),
            PreviewField({
              // if the `generateUrl` function is configured
              hasGenerateFn: true,

              // field paths to match the target field for data
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'categories',
      type: 'relationship',
      admin: {
        position: 'sidebar',
        sortOptions: 'title',
      },
      hasMany: true,
      relationTo: 'categories',
    },
    slugField(),
  ],
})
