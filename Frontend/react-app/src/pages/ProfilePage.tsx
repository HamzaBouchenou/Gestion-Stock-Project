"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { User, Save } from "lucide-react"
import { getCurrentUser, updateCurrentUser } from "@/api/userService"

export default function ProfilePage() {
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [role, setRole] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getCurrentUser()
        const user = res.data
        setUsername(user.username || "")
        setEmail(user.email || "")
        setRole(user.role || "")
        localStorage.setItem("username", user.username || "")
        localStorage.setItem("role", user.role || "")
      } catch (e: any) {
        setError(e.response?.data?.message || "Failed to load profile")
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  const handleSave = async () => {
    setError(null)
    setSuccess(null)

    if (!username.trim()) {
      setError("Username is required")
      return
    }

    if (newPassword || confirmPassword) {
      if (newPassword.length < 6) {
        setError("New password must be at least 6 characters")
        return
      }
      if (newPassword !== confirmPassword) {
        setError("New password and confirmation do not match")
        return
      }
    }

    setSaving(true)
    try {
      const payload: { username: string; newPassword?: string } = {
        username: username.trim(),
      }
      if (newPassword) {
        payload.newPassword = newPassword
      }

      const res = await updateCurrentUser(payload)
      const updated = res.data
      localStorage.setItem("username", updated.username || "")
      localStorage.setItem("role", updated.role || "")

      setSuccess("Profile updated successfully")
      setNewPassword("")
      setConfirmPassword("")
    } catch (e: any) {
      setError(e.response?.data?.message || "Failed to update profile")
    } finally {
      setSaving(false)
    }
  }

  const initial = username ? username[0].toUpperCase() : "U"

  return (
    <div className="min-h-screen bg-background">
      <main className="p-4 lg:p-6 space-y-6 max-w-3xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-2xl bg-primary/15 flex items-center justify-center">
            <User className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Profile</h1>
            <p className="text-sm text-muted-foreground">
              View and update your account information used in the dashboard.
            </p>
          </div>
        </div>

        {error && <p className="text-sm text-destructive">{error}</p>}
        {success && <p className="text-sm text-emerald-500">{success}</p>}

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center gap-4">
            <div className="h-14 w-14 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xl font-semibold">
              {initial}
            </div>
            <div>
              <CardTitle className="text-base">Account details</CardTitle>
              <div className="mt-1 flex items-center gap-2">
                {role && (
                  <Badge variant="outline" className="text-xs">
                    {role}
                  </Badge>
                )}
                {email && (
                  <span className="text-xs text-muted-foreground truncate max-w-[180px]">
                    {email}
                  </span>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Your display name"
                  disabled={loading}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="newPassword">New password</Label>
                  <Input
                    id="newPassword"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Leave empty to keep current password"
                    disabled={loading}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm new password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSave} disabled={saving || loading || !username.trim()} className="gap-2">
                  <Save className="h-4 w-4" />
                  {saving ? "Saving..." : "Save changes"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}


