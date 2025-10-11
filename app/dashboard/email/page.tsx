"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail } from "lucide-react"

type Member = {
  id: string
  name: string
  email: string
}

export default function EmailPage() {
  const [members, setMembers] = useState<Member[]>([])
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [selectedMember, setSelectedMember] = useState("")
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    fetchMembers()
  }, [])

  const fetchMembers = async () => {
    try {
      const res = await fetch("/api/members")
      const data = await res.json()
      setMembers(data)
    } catch (error) {
      console.error("Failed to fetch members:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    setError("")
    setSuccess(false)

    try {
      const res = await fetch(`/api/email/${selectedMember}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, message }),
      })

      const data = await res.json()

      if (res.ok) {
        setSuccess(true)
        setMessage("")
        setSubject("")
        setTimeout(() => setSuccess(false), 3000)
      } else {
        setError(data.error || "Failed to send email")
      }
    } catch (err) {
      setError("An error occurred while sending the email")
    } finally {
      setSending(false)
    }
  }

  const selectedMemberData = members.find((m) => m.id === selectedMember)

  return (
    <div className="p-8">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Mail className="h-8 w-8 text-primary" />
            <div>
              <CardTitle className="text-2xl">Send Email</CardTitle>
              <CardDescription>Send a message to a member</CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {loading ? (
            <div className="text-center py-8 text-muted-foreground">Loading...</div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Select Member */}
              <div className="space-y-2">
                <Label htmlFor="member">Select Member</Label>
                <Select value={selectedMember} onValueChange={setSelectedMember} required>
                  <SelectTrigger id="member">
                    <SelectValue placeholder="Choose a member" />
                  </SelectTrigger>
                  <SelectContent>
                    {members.map((member) => (
                      <SelectItem key={member.id} value={member.id}>
                        {member.name} ({member.email})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Show selected member details */}
              {selectedMemberData && (
                <Card className="bg-muted">
                  <CardContent className="pt-6">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Sending to:</p>
                      <p className="font-medium">{selectedMemberData.name}</p>
                      <p className="text-sm text-muted-foreground">{selectedMemberData.email}</p>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Subject */}
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Enter email subject"
                  required
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your message here..."
                  rows={8}
                  required
                />
              </div>

              {/* Feedback messages */}
              {success && (
                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-green-600 text-center">
                  Email sent successfully!
                </div>
              )}
              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-600 text-center">
                  {error}
                </div>
              )}

              {/* Submit Button */}
              <Button type="submit" className="w-full" disabled={sending}>
                {sending ? "Sending..." : "Send Email"}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
