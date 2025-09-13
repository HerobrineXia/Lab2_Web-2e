"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Star } from "lucide-react"

interface Feedback {
  id: string
  name: string
  message: string
  rating: number
  created_at: string
}

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    message: "",
    rating: 0,
  })

  const [feedbackList, setFeedbackList] = useState<Feedback[]>([])
  const [hoverRating, setHoverRating] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const fetchFeedback = async () => {
    try {
      const response = await fetch("/api/feedback")
      const data = await response.json()

      if (response.ok && data.feedback) {
        setFeedbackList(data.feedback)
      }
    } catch (error) {
      console.error("Error fetching feedback:", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchFeedback()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (formData.rating === 0) {
      alert("Please select a rating")
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          message: formData.message,
          rating: formData.rating,
        }),
      })

      if (response.ok) {
        // Reset form
        setFormData({ name: "", message: "", rating: 0 })
        setHoverRating(0)

        // Refresh feedback list
        await fetchFeedback()
      } else {
        const errorData = await response.json()
        alert(`Error: ${errorData.error || "Failed to submit feedback"}`)
      }
    } catch (error) {
      console.error("Error submitting feedback:", error)
      alert("Failed to submit feedback. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const StarRating = () => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setFormData((prev) => ({ ...prev, rating: star }))}
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            className="p-1 transition-colors"
          >
            <Star
              className={`w-6 h-6 ${
                star <= (hoverRating || formData.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
              }`}
            />
          </button>
        ))}
      </div>
    )
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString()
  }

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-16 text-balance">Feedback</h2>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-2xl text-card-foreground">Share Your Feedback</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="bg-input border-border"
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <Textarea
                    name="message"
                    placeholder="Your Feedback"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="bg-input border-border resize-none"
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Rating</label>
                  <StarRating />
                </div>
                <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit Feedback"}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Recent Feedback</h3>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {isLoading ? (
                  <p className="text-muted-foreground text-center py-8">Loading feedback...</p>
                ) : feedbackList.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    No feedback yet. Be the first to share your thoughts!
                  </p>
                ) : (
                  feedbackList.map((feedback) => (
                    <Card key={feedback.id} className="bg-muted/50 border-border">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-semibold text-foreground">{feedback.name}</h4>
                          <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`w-4 h-4 ${
                                  star <= feedback.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-muted-foreground text-sm mb-2">{feedback.message}</p>
                        <p className="text-xs text-muted-foreground">{formatDate(feedback.created_at)}</p>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Contact Information</h3>
              <div className="space-y-3">
                <p className="text-muted-foreground">
                  <strong className="text-foreground">Email:</strong> HerobrineXia@outlook.com
                </p>
                <p className="text-muted-foreground">
                  <strong className="text-foreground">Location:</strong> University of Illinois at Urbana-Champaign
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Connect With Me</h3>
              <div className="flex gap-4">
                <Button variant="outline" size="sm" asChild>
                  <a href="https://github.com/HerobrineXia" target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
