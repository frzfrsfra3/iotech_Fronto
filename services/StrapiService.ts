import axios from 'axios'

const STRAPI_API_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337'

const api = axios.create({
  baseURL: STRAPI_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export interface SearchResult {
  id: string
  type: 'service' | 'team' | 'blog'
  title: string
  description: string
  slug: string
  image?: string
}

export const searchContent = async (query: string): Promise<SearchResult[]> => {
  try {
    const [servicesResponse, teamResponse, blogResponse] = await Promise.all([
      api.get(`/api/ser?filters[title][$containsi]=${query}&populate=*`),
      api.get(`/api/authors?filters[name][$containsi]=${query}&populate=*`),
      api.get(`/api/blogs?filters[title][$containsi]=${query}&populate=*`)
    ])

    const results: SearchResult[] = []

    // Process services
    servicesResponse.data.data.forEach((service: any) => {
      results.push({
        id: service.id,
        type: 'service',
        title: service.attributes.title,
        description: service.attributes.description,
        slug: `/services/${service.attributes.slug}`,
        image: service.attributes.image?.data?.attributes?.url
      })
    })

    // Process team members
    teamResponse.data.data.forEach((member: any) => {
      results.push({
        id: member.id,
        type: 'team',
        title: member.attributes.name,
        description: member.attributes.position,
        slug: `/team#${member.attributes.slug}`,
        image: member.attributes.photo?.data?.attributes?.url
      })
    })

    // Process blog posts
    blogResponse.data.data.forEach((post: any) => {
      results.push({
        id: post.id,
        type: 'blog',
        title: post.attributes.title,
        description: post.attributes.excerpt,
        slug: `/blog/${post.attributes.slug}`,
        image: post.attributes.featuredImage?.data?.attributes?.url
      })
    })

    return results
  } catch (error) {
    console.error('Search error:', error)
    throw error
  }
}

export const subscribeEmail = async (email: string) => {
  try {
    const response = await api.post('/api/subscribers', {
      data: { email }
    })
    return response.data
  } catch (error: any) {
    if (error.response?.status === 400) {
      throw new Error('DUPLICATE_EMAIL')
    }
    throw new Error('SUBSCRIPTION_FAILED')
  }
}

export const getServices = async () => {
  const response = await api.get('/api/services?populate=*')
  return response.data
}

export const getTeamMembers = async () => {
  const response = await api.get('/api/authors?populate=*')
  return response.data
}