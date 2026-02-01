import { type SchemaTypeDefinition } from 'sanity'
import { categoryType } from './categoryType'
import { blockContentType } from './blockContentType'
import { blogCategoryType } from './blogCategoryType'
import { brandType } from './brandType'
import { authorType } from './authorType'
import { productType } from './productType'
import { orderType } from './orderType'
import { blogType } from './blogType'
import { addressType } from './addressType'

export const schema: { types: SchemaTypeDefinition[] } = {
types: [
  productType,
  orderType,
  categoryType,
  blockContentType,
  brandType,
  blogType,
  blogCategoryType,
  authorType,
  addressType
]
}
