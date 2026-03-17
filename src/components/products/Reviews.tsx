'use client'

import { useState, useEffect } from 'react'
import { Star, MessageSquare, Send, CheckCircle2 } from 'lucide-react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'

interface Review {
  _id: string
  userName: string
  rating: number
  comment: string
  date: string
}

export default function Reviews({ productId }: { productId: string }) {
  const { data: session } = useSession()
  const [reviews, setReviews] = useState<Review[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showAll, setShowAll] = useState(false)
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const [comment, setComment] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch(`/api/reviews?productId=${productId}`)
        if (res.ok) {
          const data = await res.json()
          setReviews(data.map((r: any) => ({
            ...r,
            date: r.createdAt ? r.createdAt.split('T')[0] : 'Recently'
          })))
        }
      } catch (error) {
        console.error('Failed to fetch reviews:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchReviews()
  }, [productId])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!session) return alert('Please login to submit a review')
    if (rating === 0) return alert('Please select a rating')
    
    setIsSubmitting(true)
    
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, rating, comment })
      })

      if (res.ok) {
        const newReview = await res.json()
        setReviews([newReview, ...reviews])
        setIsSuccess(true)
        setComment('')
        setRating(0)
      } else {
        const error = await res.json()
        alert(error.message || 'Failed to submit review')
      }
    } catch (error) {
      console.error('Error submitting review:', error)
      alert('An error occurred. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const displayedReviews = showAll ? reviews : reviews.slice(0, 2)
  const averageRating = reviews.length > 0 
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : '5.0'

  return (
    <div className="mt-16 pt-16 border-t border-sand-dark/10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Review Summary */}
        <div>
          <h2 className="text-2xl font-heading font-bold text-charcoal mb-4">Customer Reviews</h2>
          <div className="flex items-center gap-4 mb-6">
            <div className="text-5xl font-bold text-jungle">{averageRating}</div>
            <div>
              <div className="flex items-center gap-0.5 mb-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 text-gold" fill={star <= Math.round(Number(averageRating)) ? 'currentColor' : 'none'} />
                ))}
              </div>
              <p className="text-sm text-warm-gray">Based on {reviews.length} reviews</p>
            </div>
          </div>
          
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((num) => {
              const count = reviews.filter(r => r.rating === num).length
              const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0
              return (
                <div key={num} className="flex items-center gap-3">
                  <span className="text-sm text-charcoal w-3">{num}</span>
                  <Star className="w-4 h-4 text-gold" fill="currentColor" />
                  <div className="flex-1 h-2 bg-sand-light rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gold transition-all duration-500" 
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-xs text-warm-gray w-8">{Math.round(percentage)}%</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Review List */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-heading font-bold text-charcoal">Recent Feedback</h3>
            {reviews.length > 2 && (
              <button 
                onClick={() => setShowAll(!showAll)}
                className="text-sm text-ocean hover:text-ocean-dark font-medium transition-colors"
                id="view-all-reviews-btn"
              >
                {showAll ? 'Show less' : `View all reviews (${reviews.length})`}
              </button>
            )}
          </div>

          <div className="space-y-8">
            {isLoading ? (
              <div className="py-10 text-center text-warm-gray">Loading reviews...</div>
            ) : reviews.length === 0 ? (
              <div className="py-10 text-center text-warm-gray italic">No reviews yet. Be the first to share your thoughts!</div>
            ) : (
              displayedReviews.map((review) => (
                <div key={review._id} className="pb-8 border-b border-sand-dark/10 last:border-0 last:pb-0 animate-fade-in">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="font-semibold text-charcoal">{review.userName}</p>
                      <div className="flex items-center gap-0.5 mt-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className="w-3 h-3 text-gold" fill={star <= review.rating ? 'currentColor' : 'none'} />
                        ))}
                      </div>
                    </div>
                    <span className="text-xs text-warm-gray">{review.date}</span>
                  </div>
                  <p className="text-sm text-warm-gray leading-relaxed">{review.comment}</p>
                </div>
              ))
            )}
          </div>

          {/* Write a Review Section */}
          <div className="mt-12 bg-sand-light/30 rounded-2xl p-6 sm:p-8">
            {!session ? (
              <div className="text-center py-4">
                <p className="text-charcoal font-medium mb-4">You must be logged in to write a review.</p>
                <Link 
                  href="/login" 
                  className="inline-flex items-center gap-2 px-6 py-2 rounded-xl bg-jungle text-white font-semibold hover:bg-jungle-light transition-all"
                >
                  Login Now
                </Link>
              </div>
            ) : isSuccess ? (
              <div className="text-center py-4">
                <div className="w-16 h-16 bg-jungle/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-jungle" />
                </div>
                <h4 className="text-lg font-bold text-charcoal mb-2">Review Submitted!</h4>
                <p className="text-sm text-warm-gray mb-6">Thank you, {session.user?.name?.split(' ')[0] || 'valued customer'}! Your feedback has been saved and is now visible.</p>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="text-sm text-jungle font-semibold hover:underline"
                >
                  Write another review
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h4 className="text-lg font-bold text-charcoal mb-4">Write a Review</h4>
                <div className="mb-6">
                  <p className="text-sm font-medium text-charcoal mb-2">Your Rating</p>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        className="p-1 -ml-1 transition-transform hover:scale-110"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHover(star)}
                        onMouseLeave={() => setHover(0)}
                      >
                        <Star 
                          className={`w-8 h-8 ${ (hover || rating) >= star ? 'text-gold' : 'text-warm-gray/30' }`} 
                          fill={(hover || rating) >= star ? 'currentColor' : 'none'} 
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-charcoal mb-2">Your Feedback</label>
                  <textarea
                    rows={4}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    required
                    placeholder="What did you like or dislike? How was the quality?"
                    className="w-full px-4 py-3 rounded-xl border border-sand-dark/20 focus:outline-none focus:ring-2 focus:ring-ocean/20 text-sm"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmitting || rating === 0}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-jungle text-white font-semibold hover:bg-jungle-light transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Submit Review
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
