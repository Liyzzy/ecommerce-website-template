'use client'

import { useState } from 'react'
import { Star, MessageSquare, Send, CheckCircle2 } from 'lucide-react'

interface Review {
  _id: string
  userName: string
  rating: number
  comment: string
  date: string
}

const demoReviews: Review[] = [
  {
    _id: '1',
    userName: 'Siti Aminah',
    rating: 5,
    comment: 'The craftsmanship is absolutely beautiful. You can really feel the heritage in this piece. Highly recommend!',
    date: '2024-03-10',
  },
  {
    _id: '2',
    userName: 'John Doe',
    rating: 4,
    comment: 'Very high quality product. Shipping was fast and the packaging was very secure.',
    date: '2024-02-28',
  },
]

export default function Reviews({ productId }: { productId: string }) {
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const [comment, setComment] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (rating === 0) return alert('Please select a rating')
    
    setIsSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSuccess(true)
    setComment('')
    setRating(0)
  }

  return (
    <div className="mt-16 pt-16 border-t border-sand-dark/10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Review Summary */}
        <div>
          <h2 className="text-2xl font-heading font-bold text-charcoal mb-4">Customer Reviews</h2>
          <div className="flex items-center gap-4 mb-6">
            <div className="text-5xl font-bold text-jungle">4.8</div>
            <div>
              <div className="flex items-center gap-0.5 mb-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 text-gold" fill={star <= 4 ? 'currentColor' : 'none'} />
                ))}
              </div>
              <p className="text-sm text-warm-gray">Based on 24 reviews</p>
            </div>
          </div>
          
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((num) => (
              <div key={num} className="flex items-center gap-3">
                <span className="text-sm text-charcoal w-3">{num}</span>
                <Star className="w-4 h-4 text-gold" fill="currentColor" />
                <div className="flex-1 h-2 bg-sand-light rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gold" 
                    style={{ width: num === 5 ? '80%' : num === 4 ? '15%' : '2%' }}
                  />
                </div>
                <span className="text-xs text-warm-gray w-8">{num === 5 ? '80' : num === 4 ? '15' : '2'}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Review List */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-heading font-bold text-charcoal">Recent Feedback</h3>
            <button className="text-sm text-ocean hover:text-ocean-dark font-medium transition-colors">
              View all reviews
            </button>
          </div>

          <div className="space-y-8">
            {demoReviews.map((review) => (
              <div key={review._id} className="pb-8 border-b border-sand-dark/10 last:border-0 last:pb-0">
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
            ))}
          </div>

          {/* Write a Review Section */}
          <div className="mt-12 bg-sand-light/30 rounded-2xl p-6 sm:p-8">
            {isSuccess ? (
              <div className="text-center py-4">
                <div className="w-16 h-16 bg-jungle/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-jungle" />
                </div>
                <h4 className="text-lg font-bold text-charcoal mb-2">Review Submitted!</h4>
                <p className="text-sm text-warm-gray mb-6">Thank you for sharing your experience. Your review will be visible once approved.</p>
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
