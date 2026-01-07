import Categories from '../data/categories.json'
import type { Category } from '../types'


export function getAllCategories(): Category[] {
    return Categories
}

export function getCategoryBySlug(slug: string): Category{
    const category = Categories.find(c => c.slug === slug)
    if (!category) {
        throw new Error(`Category with slug ${slug} not found`) 
    }
    return  category
}


export function getDisplayNameFromSlug(slug: string): string {
    const category = getCategoryBySlug(slug)
    return category.displayName
}