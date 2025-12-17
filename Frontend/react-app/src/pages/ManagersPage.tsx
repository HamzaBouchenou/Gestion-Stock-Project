"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Check, X, UserCheck, Users, Clock, Calendar, Mail, Phone, Briefcase, Filter } from "lucide-react"
import { getManagersByStatus, approveManager, rejectManager, UserDTO, UserStatus } from "@/api/managerService"

export default function ManagersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [managers, setManagers] = useState<UserDTO[]>([])
  const [loading, setLoading] = useState(false)
  const [statusFilter, setStatusFilter] = useState<"ALL" | "PENDING" | "APPROVED">("ALL")


useEffect(() => {
  const fetchByStatus = async () => {
    setLoading(true)
    try {
      const data = statusFilter === "ALL"
        ? [...await getManagersByStatus("PENDING"), ...await getManagersByStatus("APPROVED")]
        : await getManagersByStatus(statusFilter)
      setManagers(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }
  fetchByStatus()
}, [statusFilter])


  const handleApprove = async (id: number | string) => {
    try {
      const updated = await approveManager(id)
      setManagers((prev) => prev.map((m) => (m.id === id ? updated : m)))
    } catch (err) {
      console.error(err)
    }
  }

  const handleReject = async (id: number | string) => {
    try {
      const updated = await rejectManager(id)
      setManagers((prev) => prev.map((m) => (m.id === id ? updated : m)))
    } catch (err) {
      console.error(err)
    }
  }

  const pendingCount = managers.filter((m) => m.status === "PENDING").length
  const approvedCount = managers.filter((m) => m.status === "APPROVED").length
  const totalManagers = managers.length

  const getStatusBadge = (status: UserStatus) => {
    if (status === "PENDING")
      return <Badge className="bg-chart-3/20 text-chart-3">{status}</Badge>
    if (status === "APPROVED")
      return <Badge className="bg-primary/20 text-primary">{status}</Badge>
    return <Badge className="bg-destructive/20 text-destructive">{status}</Badge>
  }
  const filteredManagers = managers.filter((m) => {
  const matchesSearch =
    m.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.id.toString().includes(searchTerm)

  const matchesStatus = statusFilter === "ALL" || m.status === statusFilter

  return matchesSearch && matchesStatus
})


  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()

  return (
    <div className="min-h-screen bg-background">
     <main className="p-4 lg:p-6 space-y-6">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 via-primary/10 to-transparent border border-border p-6 lg:p-8">
            <div className="relative z-10">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-12 w-12 rounded-xl bg-primary/20 flex items-center justify-center">
                      <UserCheck className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h1 className="text-3xl font-bold text-foreground">Manager Approvals</h1>
                      <p className="text-muted-foreground text-sm mt-1">
                        Review and approve registered manager accounts
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                  <div className="flex flex-col items-center lg:items-start gap-1 bg-background/50 backdrop-blur rounded-lg p-3 border border-border/50">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-chart-3" />
                      <span className="text-2xl font-bold text-foreground">{pendingCount}</span>
                    </div>
                    <span className="text-xs text-muted-foreground text-center lg:text-left">Pending</span>
                  </div>

                  <div className="flex flex-col items-center lg:items-start gap-1 bg-background/50 backdrop-blur rounded-lg p-3 border border-border/50">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      <span className="text-2xl font-bold text-foreground">{approvedCount}</span>
                    </div>
                    <span className="text-xs text-muted-foreground text-center lg:text-left">Approved</span>
                  </div>

                  <div className="flex flex-col items-center lg:items-start gap-1 bg-background/50 backdrop-blur rounded-lg p-3 border border-border/50">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-primary" />
                      <span className="text-2xl font-bold text-foreground">{totalManagers}</span>
                    </div>
                    <span className="text-xs text-muted-foreground text-center lg:text-left">Total Active</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        {/* SEARCH */}
    <div className="flex items-center gap-4">
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          placeholder="Search by name, email, or ID..."
          className="h-12 pl-12"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Dropdown for status filter */}
      <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as "ALL" | "PENDING" | "APPROVED")}>
            <SelectTrigger className="h-12 w-[180px] bg-card border-border">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All Requests</SelectItem>
                <SelectItem value="PENDING">Pending </SelectItem>
                <SelectItem value="APPROVED">Approved </SelectItem>
              </SelectContent>
      </Select>
    </div>


        {/* CONTENT */}
 <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
  {filteredManagers.map((manager) => (
    <Card
      key={manager.id}
      className="bg-card border-border hover:border-primary/50 transition-colors"
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">
                {getInitials(manager.username)}
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-base font-semibold">{manager.username}</CardTitle>
              <p className="text-xs text-muted-foreground font-mono mt-0.5">{manager.id}</p>
            </div>
          </div>
          {getStatusBadge(manager.status)}
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Mail className="h-4 w-4 shrink-0" />
            <span className="truncate">{manager.email}</span>
          </div>
        </div>

        {manager.status === "PENDING" && (
          <div className="flex gap-2 pt-2 border-t border-border">
            <Button
              variant="outline"
              className="flex-1 bg-primary/5 hover:bg-primary/10 text-primary border-primary/20"
              onClick={() => handleApprove(manager.id)}
            >
              <Check className="h-4 w-4 mr-1" />
              Approve
            </Button>
            <Button
              variant="outline"
              className="flex-1 bg-destructive/5 hover:bg-destructive/10 text-destructive border-destructive/20"
              onClick={() => handleReject(manager.id)}
            >
              <X className="h-4 w-4 mr-1" />
              Reject
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  ))}

  {filteredManagers.length === 0 && (
    <Card className="bg-card border-border">
      <CardContent className="flex flex-col items-center justify-center py-12">
        <UserCheck className="h-12 w-12 text-muted-foreground mb-3" />
        <p className="text-muted-foreground">No managers found</p>
      </CardContent>
    </Card>
  )}
</div>
</main>
    </div>
  )
}



