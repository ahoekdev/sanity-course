import {MarkerIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

export const venueType = defineType({
  name: 'venue',
  title: 'Venue',
  type: 'document',
  fieldsets: [
    {
      name: 'location',
      title: 'Location',
      options: {columns: 2},
    },
  ],
  icon: MarkerIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
    }),
    defineField({
      name: 'city',
      title: 'City',
      type: 'string',
      fieldset: 'location',
    }),
    defineField({
      name: 'country',
      title: 'Country',
      type: 'string',
      fieldset: 'location',
    }),
  ],
})
