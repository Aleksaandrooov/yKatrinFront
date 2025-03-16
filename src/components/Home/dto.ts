export type categoryAndProductInterface = {
  product: {
    id: number
    description: string | null
    categoryId: number
    title: string
    Calories: string | null
    img: string[]
    imgPanorama: string[]
  }[]
} & {
  id: number
  name: string
  description: string | null
  createAt: Date
  updateAt: Date
}

export interface PostsInterface {
  description: string | null
  tags: string[]
  title: string
  imgPanorama: string
  id: number
}
