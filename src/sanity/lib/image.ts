import createImageUrlBuilder from '@sanity/image-url'
import type { Image } from 'sanity'
import { dataset, projectId } from '../env'

const imageBuilder = createImageUrlBuilder({
  projectId: projectId || '',
  dataset: dataset || '',
})

export const urlForImage = (source: Image | undefined) => {
  if (!source) return '/placeholder.jpg'
  return imageBuilder?.image(source).auto('format').fit('max').url() || '/placeholder.jpg'
}
