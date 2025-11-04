/**
 * EXAMPLE USAGE - AuthorVerificationBar Component
 *
 * This file shows how to integrate the AuthorVerificationBar
 * into your casino review page.
 */

import { AuthorVerificationBar } from "@/components/casino/AuthorVerificationBar"

// ============================================
// EXAMPLE 1: Basic Usage (Server Component)
// ============================================

export default async function CasinoReviewPage({
  params
}: {
  params: { slug: string; country: string }
}) {
  // Fetch casino data from Sanity
  const casino = await getCasinoBySlug(params.slug)

  // Construct share URL
  const shareUrl = `https://yourdomain.com/${params.country}/casino/${params.slug}`
  const shareTitle = `${casino.name} Review 2025 - Full Analysis`

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="mb-8">
        <h1 className="text-4xl font-bold mb-4">{casino.name} Review</h1>
        {/* ... hero content ... */}
      </section>

      {/* Author Verification Bar - THE NEW COMPONENT */}
      <AuthorVerificationBar
        author={casino.author}
        factChecker={casino.factChecker}
        updatedDate={casino.publishedAt}
        shareUrl={shareUrl}
        shareTitle={shareTitle}
      />

      {/* Rest of review content */}
      <section className="mt-8">
        <div className="prose max-w-none">
          {/* Your review content */}
        </div>
      </section>
    </div>
  )
}

// ============================================
// EXAMPLE 2: With Custom Styling
// ============================================

export function CasinoReviewWithCustomStyle({ casino }: { casino: any }) {
  return (
    <div>
      <AuthorVerificationBar
        author={casino.author}
        factChecker={casino.factChecker}
        updatedDate={casino.publishedAt}
        shareUrl={`https://yourdomain.com/casino/${casino.slug}`}
        shareTitle={`${casino.name} Review`}
        className="bg-gray-50 px-6 rounded-lg" // Custom styling
      />
    </div>
  )
}

// ============================================
// EXAMPLE 3: Sample Data Structure
// ============================================

// This is what your Sanity query should return:
const sampleCasinoData = {
  name: "BC.Game Casino",
  slug: { current: "bc-game" },

  // Author data (populated from reference)
  author: {
    name: "Christian Stranger",
    role: "Betting Editor",
    bio: "Christian has over 10 years of experience in online gambling and sports betting. He specializes in crypto casinos and blockchain gaming platforms.",
    slug: { current: "christian-stranger" },
    socialLinks: {
      linkedin: "https://linkedin.com/in/christian-stranger"
    }
  },

  // Fact-checker data (populated from reference)
  factChecker: {
    name: "Sarah Johnson",
    role: "Senior Reviewer",
    bio: "Sarah is an expert in crypto gambling regulations and compliance. She has been fact-checking casino reviews for 8+ years.",
    slug: { current: "sarah-johnson" },
    socialLinks: {
      linkedin: "https://linkedin.com/in/sarah-johnson"
    }
  },

  publishedAt: "2025-10-15T12:00:00Z",
  lastVerified: "2025-11-04T12:00:00Z"
}

// ============================================
// EXAMPLE 4: Client Component (if needed)
// ============================================

'use client'

import { usePathname } from 'next/navigation'

export function ClientSideCasinoReview({ casino }: { casino: any }) {
  const pathname = usePathname()

  // Get current URL on client side
  const shareUrl = typeof window !== 'undefined'
    ? window.location.href
    : `https://yourdomain.com${pathname}`

  return (
    <AuthorVerificationBar
      author={casino.author}
      factChecker={casino.factChecker}
      updatedDate={casino.publishedAt}
      shareUrl={shareUrl}
      shareTitle={`${casino.name} Review`}
    />
  )
}

// ============================================
// EXAMPLE 5: Sanity GROQ Query
// ============================================

import { groq } from 'next-sanity'
import { client } from '@/lib/sanity/client'

export async function getCasinoBySlug(slug: string) {
  return await client.fetch(
    groq`*[_type == "casino" && slug.current == $slug][0]{
      _id,
      name,
      slug,
      affiliateLink,

      // Fetch author with all needed fields
      "author": author->{
        name,
        role,
        bio,
        slug,
        socialLinks
      },

      // Fetch fact-checker with all needed fields
      "factChecker": factChecker->{
        name,
        role,
        bio,
        slug,
        socialLinks
      },

      // Dates
      publishedAt,
      lastVerified,

      // Other fields...
      ratings,
      pros,
      cons
    }`,
    { slug }
  )
}

// ============================================
// EXAMPLE 6: Without Fact-Checker (Optional)
// ============================================

// If some reviews don't have a fact-checker, handle it gracefully:

export function CasinoReviewOptionalFactChecker({ casino }: { casino: any }) {
  // Create a default fact-checker if none exists
  const factChecker = casino.factChecker || {
    name: "Editorial Team",
    role: "Editorial",
    bio: "Our editorial team ensures all information is accurate and up-to-date.",
    slug: { current: "editorial-team" }
  }

  return (
    <AuthorVerificationBar
      author={casino.author}
      factChecker={factChecker}
      updatedDate={casino.publishedAt}
      shareUrl={`https://yourdomain.com/casino/${casino.slug}`}
      shareTitle={`${casino.name} Review`}
    />
  )
}

// ============================================
// EXAMPLE 7: Integration with Existing Page
// ============================================

export async function FullCasinoPage({
  params
}: {
  params: { slug: string }
}) {
  const casino = await getCasinoBySlug(params.slug)

  return (
    <main className="min-h-screen bg-white">
      {/* Sticky Header */}
      <header className="sticky top-0 bg-white border-b">
        {/* ... navigation ... */}
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-8">
            {/* Hero Section */}
            <section className="mb-8 p-6 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={casino.logo}
                  alt={casino.name}
                  className="w-24 h-24 rounded-lg"
                />
                <div>
                  <h1 className="text-3xl font-bold">{casino.name}</h1>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-yellow-500">★★★★★</span>
                    <span className="text-sm text-gray-600">
                      {casino.ratings.overall}/5
                    </span>
                  </div>
                </div>
              </div>
              <a
                href={casino.affiliateLink}
                className="block w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-lg text-center transition-colors"
              >
                Claim Bonus →
              </a>
            </section>

            {/* AUTHOR VERIFICATION BAR - Replaces old author section */}
            <AuthorVerificationBar
              author={casino.author}
              factChecker={casino.factChecker}
              updatedDate={casino.publishedAt}
              shareUrl={`https://yourdomain.com/casino/${params.slug}`}
              shareTitle={`${casino.name} Review 2025`}
            />

            {/* Quick Stats */}
            <section className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              {/* ... stats ... */}
            </section>

            {/* Review Content */}
            <article className="mt-8 prose max-w-none">
              {/* ... your portable text content ... */}
            </article>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            {/* Table of contents, related casinos, etc. */}
          </aside>
        </div>
      </div>
    </main>
  )
}
