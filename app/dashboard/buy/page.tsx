"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { ShoppingCart, CheckCircle } from "lucide-react"
import { formatCurrency } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"

type Member = {
  id: string
  name: string
  email: string
}

type Trainer = {
  id: string
  name: string
  email: string
}

type Membership = {
  id: string
  name: string
  price: number
  durationDays: number
  description: string | null
  features: string | null
}

export default function BuyPage() {
  const [members, setMembers] = useState<Member[]>([])
  const [trainers, setTrainers] = useState<Trainer[]>([])
  const [memberships, setMemberships] = useState<Membership[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const [selectedMember, setSelectedMember] = useState("")
  const [selectedMembership, setSelectedMembership] = useState("")
  const [wantsTrainer, setWantsTrainer] = useState(false)
  const [selectedTrainer, setSelectedTrainer] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("Cash")
  const [success, setSuccess] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [membersRes, trainersRes, membershipsRes] = await Promise.all([
        fetch("/api/members"),
        fetch("/api/trainers"),
        fetch("/api/memberships"),
      ])

      const [membersData, trainersData, membershipsData] = await Promise.all([
        membersRes.json(),
        trainersRes.json(),
        membershipsRes.json(),
      ])

      setMembers(membersData)
      setTrainers(trainersData)
      setMemberships(membershipsData.filter((m: Membership) => m.isActive !== false))
    } catch (error) {
      console.error("Failed to fetch data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      const res = await fetch("/api/membership-buy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          memberId: selectedMember,
          membershipId: selectedMembership,
          trainerId: wantsTrainer ? selectedTrainer : null,
          paymentMethod,
        }),
      })

      if (res.ok) {
        setSuccess(true)
        toast({
          title: "Purchase Successful!",
          description: "Membership has been activated and invoice sent via email.",
        })
        setSelectedMember("")
        setSelectedMembership("")
        setWantsTrainer(false)
        setSelectedTrainer("")
        setPaymentMethod("Cash")
        setTimeout(() => setSuccess(false), 5000)
      } else {
        throw new Error("Purchase failed")
      }
    } catch (error) {
      toast({
        title: "Purchase Failed",
        description: "Failed to complete the purchase. Please try again.",
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
  }

  const selectedMembershipData = memberships.find((m) => m.id === selectedMembership)

  function getDurationText(days: number): string {
    if (days === 30) return "1 Month"
    if (days === 90) return "3 Months"
    if (days === 180) return "6 Months"
    if (days === 365) return "1 Year"
    return `${days} Days`
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Purchase Membership</h1>
        <p className="text-muted-foreground mt-2">Complete a new membership purchase</p>
      </div>

      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <div className="flex items-center gap-3">
            <ShoppingCart className="h-8 w-8 text-primary" />
            <div>
              <CardTitle className="text-2xl">New Purchase</CardTitle>
              <CardDescription>Select member, membership plan, and optional trainer</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8 text-muted-foreground">Loading...</div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="member">Select Member *</Label>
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

              <div className="space-y-2">
                <Label htmlFor="membership">Select Membership Plan *</Label>
                <Select value={selectedMembership} onValueChange={setSelectedMembership} required>
                  <SelectTrigger id="membership">
                    <SelectValue placeholder="Choose a membership" />
                  </SelectTrigger>
                  <SelectContent>
                    {memberships.map((membership) => (
                      <SelectItem key={membership.id} value={membership.id}>
                        {membership.name} - {formatCurrency(membership.price)} (
                        {getDurationText(membership.durationDays)})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedMembershipData && (
                <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
                  <CardContent className="pt-6">
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-lg">{selectedMembershipData.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {getDurationText(selectedMembershipData.durationDays)}
                          </p>
                        </div>
                        <p className="text-2xl font-bold text-primary">
                          {formatCurrency(selectedMembershipData.price)}
                        </p>
                      </div>
                      {selectedMembershipData.features && (
                        <div className="pt-2 border-t">
                          <p className="text-sm font-medium mb-2">Includes:</p>
                          <div className="flex flex-wrap gap-2">
                            {selectedMembershipData.features.split(",").map((feature, i) => (
                              <span key={i} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                                {feature.trim()}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}

              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="trainer"
                    checked={wantsTrainer}
                    onCheckedChange={(checked) => setWantsTrainer(!!checked)}
                  />
                  <Label htmlFor="trainer" className="cursor-pointer font-medium">
                    Add a personal trainer
                  </Label>
                </div>

                {wantsTrainer && (
                  <div className="space-y-2 pl-6 border-l-2 border-primary/20">
                    <Label htmlFor="trainer-select">Select Trainer *</Label>
                    <Select value={selectedTrainer} onValueChange={setSelectedTrainer} required={wantsTrainer}>
                      <SelectTrigger id="trainer-select">
                        <SelectValue placeholder="Choose a trainer" />
                      </SelectTrigger>
                      <SelectContent>
                        {trainers.map((trainer) => (
                          <SelectItem key={trainer.id} value={trainer.id}>
                            {trainer.name} ({trainer.email})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="payment">Payment Method *</Label>
                <Select value={paymentMethod} onValueChange={setPaymentMethod} required>
                  <SelectTrigger id="payment">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Cash">Cash</SelectItem>
                    <SelectItem value="Card">Card</SelectItem>
                    <SelectItem value="UPI">UPI</SelectItem>
                    <SelectItem value="Net Banking">Net Banking</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {success && (
                <div className="p-4 bg-success/10 border border-success/20 rounded-lg text-success flex items-center gap-3">
                  <CheckCircle className="h-5 w-5" />
                  <div>
                    <p className="font-medium">Membership purchased successfully!</p>
                    <p className="text-sm">Invoice has been sent to the member's email.</p>
                  </div>
                </div>
              )}

              <Button type="submit" className="w-full" size="lg" disabled={submitting}>
                {submitting ? "Processing..." : "Complete Purchase"}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
