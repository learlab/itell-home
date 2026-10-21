import fs from 'fs'
import path from 'path'
import type { ComponentType } from 'react'
import sharp from 'sharp'
import { getHeadings } from '@/lib/cms/headings'

export type BlogPostMeta = {
  title: string
  excerpt: string
  date: string
  image: string
  category: string
  readTime: string
}

export type BlogPostEntry = BlogPostMeta & { slug: string }

export type BlogPost = BlogPostEntry & { Content: ComponentType }

const BLOG_DIR = path.join(process.cwd(), 'src', 'content', 'blog')

export function getAllSlugs() {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.replace('.mdx', ''))
}

export async function getPost(slug: string): Promise<BlogPost> {
  const mod = await import(`@/content/blog/${slug}.mdx`)
  const frontmatter = mod.frontmatter as BlogPostMeta
  return {
    Content: mod.default,
    slug,
    ...frontmatter,
  }
}

// Reads intrinsic dimensions of an image in /public so it can render at its natural aspect ratio
export async function getImageSize(publicPath: string) {
  const { width, height } = await sharp(
    path.join(process.cwd(), 'public', publicPath),
  ).metadata()
  return { width: width ?? 1200, height: height ?? 675 }
}

export function getPostHeadings(slug: string) {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`)
  const raw = fs.readFileSync(filePath, 'utf-8')
  // Strip frontmatter before parsing headings
  const content = raw.replace(/^---[\s\S]*?---\n/, '')
  return getHeadings(content) as { depth: 2 | 3; text: string; slug: string }[]
}

export async function getAllPosts(): Promise<BlogPostEntry[]> {
  const slugs = getAllSlugs()
  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const mod = await import(`@/content/blog/${slug}.mdx`)
      const frontmatter = mod.frontmatter as BlogPostMeta
      return { slug, ...frontmatter }
    }),
  )
  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )
}
