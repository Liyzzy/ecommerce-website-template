import { NextResponse } from 'next/server'
import { writeClient } from '@/sanity/lib/client'
import { auth } from '@/auth'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const productId = searchParams.get('productId')

  if (!productId) {
    return NextResponse.json({ message: 'Product ID is required' }, { status: 400 })
  }

  try {
    const reviews = await writeClient.fetch(
      `*[_type == "review" && product._ref == $productId && status == "approved"] | order(createdAt desc) {
        _id,
        rating,
        comment,
        createdAt,
        "userName": user->firstName + " " + user->lastName
      }`,
      { productId }
    )

    return NextResponse.json(reviews)
  } catch (error) {
    console.error('Error fetching reviews:', error)
    return NextResponse.json({ message: 'Failed to fetch reviews' }, { status: 500 })
  }
}

export async function POST(req: Request) {
  const session = await auth()

  if (!session?.user) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { productId, rating, comment } = await req.json()

    if (!productId || !rating || !comment) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 })
    }

    const newReview = await writeClient.create({
      _type: 'review',
      user: {
        _type: 'reference',
        _ref: (session.user as any).id,
      },
      product: {
        _type: 'reference',
        _ref: productId,
      },
      rating,
      comment,
      status: 'approved', // Auto-approving for now as per user request to see it immediately
      createdAt: new Date().toISOString(),
    })

    return NextResponse.json({
      _id: newReview._id,
      userName: session.user.name,
      rating: newReview.rating,
      comment: newReview.comment,
      date: newReview.createdAt.split('T')[0],
    })
  } catch (error) {
    console.error('Error creating review:', error)
    return NextResponse.json({ message: 'Failed to submit review' }, { status: 500 })
  }
}
