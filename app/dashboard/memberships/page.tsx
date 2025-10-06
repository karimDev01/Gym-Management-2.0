"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Pencil, Trash2 } from "lucide-react"
import { formatCurrency } from "@/lib/utils"

type Membership = {
  id: string
  name: string
  price: number
  durationDays: number
  description: string | null
  features: string | null
  isActive: boolean
  createdAt: string
}

export default function MembershipsPage() {
  const [memberships, setMemberships] = useState<Membership[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingMembership, setEditingMembership] = useState<Membership | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    durationDays: "",
    description: "",
    features: "",
  })

  useEffect(() => {
    fetchMemberships()
  }, [])

  const fetchMemberships = async () => {
    try {
      const res = await fetch("/api/memberships")
      const data = await res.json()
      setMemberships(data)
    } catch (error) {
      console.error("Failed to fetch memberships:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const url = editingMembership ? `/api/memberships/${editingMembership.id}` : "/api/memberships"
      const method = editingMembership ? "PUT" : "POST"

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          price: Number.parseFloat(formData.price),
          durationDays: Number.parseInt(formData.durationDays),
        }),
      })

      if (res.ok) {
        fetchMemberships()
        setDialogOpen(false)
        resetForm()
      }
    } catch (error) {
      console.error("Failed to save membership:", error)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this membership?")) return

    try {
      const res = await fetch(`/api/memberships/${id}`, { method: "DELETE" })
      if (res.ok) {
        fetchMemberships()
      }
    } catch (error) {
      console.error("Failed to delete membership:", error)
    }
  }

  const handleEdit = (membership: Membership) => {
    setEditingMembership(membership)
    setFormData({
      name: membership.name,
      price: membership.price.toString(),
      durationDays: membership.durationDays.toString(),
      description: membership.description || "",
      features: membership.features || "",
    })
    setDialogOpen(true)
  }

  const resetForm = () => {
    setFormData({ name: "", price: "", durationDays: "", description: "", features: "" })
    setEditingMembership(null)
  }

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
        <h1 className="text-4xl font-bold tracking-tight">Memberships</h1>
        <p className="text-muted-foreground mt-2">Manage membership plans and pricing</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Membership Plans</CardTitle>
              <CardDescription>Create and manage membership options</CardDescription>
            </div>
            <Dialog
              open={dialogOpen}
              onOpenChange={(open) => {
                setDialogOpen(open)
                if (!open) resetForm()
              }}
            >
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Membership
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{editingMembership ? "Edit Membership" : "Add New Membership"}</DialogTitle>
                  <DialogDescription>
                    {editingMembership ? "Update membership details" : "Create a new membership plan"}
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g., Basic, Premium, VIP"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="price">Price (₹)</Label>
                      <Input
                        id="price"
                        type="number"
                        step="1"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        placeholder="5000"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="durationDays">Duration (Days)</Label>
                      <Input
                        id="durationDays"
                        type="number"
                        value={formData.durationDays}
                        onChange={(e) => setFormData({ ...formData, durationDays: e.target.value })}
                        placeholder="30, 90, 180, 365"
                        required
                      />
                      <p className="text-xs text-muted-foreground">Common: 30 (1 month), 90 (3 months), 365 (1 year)</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="features">Features (comma-separated)</Label>
                      <Input
                        id="features"
                        value={formData.features}
                        onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                        placeholder="Gym Access, Locker, Group Classes"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Describe what's included..."
                        rows={3}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit">{editingMembership ? "Update" : "Create"}</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8 text-muted-foreground">Loading...</div>
          ) : memberships.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No memberships yet</div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {memberships.map((membership) => (
                <Card key={membership.id} className="relative hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle>{membership.name}</CardTitle>
                    <CardDescription>{getDurationText(membership.durationDays)}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <p className="text-3xl font-bold text-primary">{formatCurrency(membership.price)}</p>
                        <p className="text-sm text-muted-foreground">
                          per {getDurationText(membership.durationDays).toLowerCase()}
                        </p>
                      </div>
                      {membership.features && (
                        <div className="space-y-2">
                          <p className="text-sm font-medium">Features:</p>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            {membership.features.split(",").map((feature, i) => (
                              <li key={i} className="flex items-center gap-2">
                                <span className="text-success">✓</span>
                                {feature.trim()}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {membership.description && (
                        <p className="text-sm text-muted-foreground">{membership.description}</p>
                      )}
                      <div className="flex gap-2 pt-4">
                        <Button variant="outline" size="sm" onClick={() => handleEdit(membership)} className="flex-1">
                          <Pencil className="h-4 w-4 mr-2" />
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(membership.id)}
                          className="flex-1"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
