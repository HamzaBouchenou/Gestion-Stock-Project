import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Search, Plus, Truck, MapPin, Phone, MoreVertical, Pencil, Trash2, Building2, Loader2, AlertCircle } from "lucide-react"
import { Textarea } from "@/components/ui/textarea"
import { getSuppliers, createSupplier, updateSupplier, deleteSupplier, Supplier, CreateSupplierRequest } from "@/api/supplierService"
import toast from "react-hot-toast"

export default function SuppliersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [suppliers, setSuppliers] = useState<Supplier[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null)
  const [newSupplier, setNewSupplier] = useState<CreateSupplierRequest>({
    name: "",
    contactInfo: "",
    adress: "",
  })
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [supplierToDelete, setSupplierToDelete] = useState<Supplier | null>(null)

  // Load suppliers on mount
  useEffect(() => {
    loadSuppliers()
  }, [])

  const loadSuppliers = async () => {
    try {
      setLoading(true)
      const res = await getSuppliers()
      setSuppliers(res.data)
    } catch (error: any) {
      console.error("Error loading suppliers:", error)
      toast.error(error.response?.data?.message || "Failed to load suppliers")
    } finally {
      setLoading(false)
    }
  }

  const filteredSuppliers = suppliers.filter(
    (supplier) =>
      supplier.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      supplier.id?.toString().toLowerCase().includes(searchTerm.toLowerCase()) ||
      supplier.contactInfo?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const totalSuppliers = suppliers.length

  const handleAddSupplier = async () => {
    if (!newSupplier.name) {
      toast.error("Supplier name is required")
      return
    }

    try {
      setSubmitting(true)
      await createSupplier(newSupplier)
      toast.success("Supplier added successfully")
      setNewSupplier({ name: "", contactInfo: "", adress: "" })
      setIsAddDialogOpen(false)
      loadSuppliers()
    } catch (error: any) {
      console.error("Error creating supplier:", error)
      toast.error(error.response?.data?.message || "Failed to add supplier")
    } finally {
      setSubmitting(false)
    }
  }

  const handleEditSupplier = async () => {
    if (!editingSupplier || !editingSupplier.name) {
      toast.error("Supplier name is required")
      return
    }

    try {
      setSubmitting(true)
      await updateSupplier(editingSupplier.id, {
        name: editingSupplier.name,
        contactInfo: editingSupplier.contactInfo,
        adress: editingSupplier.adress,
      })
      toast.success("Supplier updated successfully")
      setIsEditDialogOpen(false)
      setEditingSupplier(null)
      loadSuppliers()
    } catch (error: any) {
      console.error("Error updating supplier:", error)
      toast.error(error.response?.data?.message || "Failed to update supplier")
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeleteSupplier = async () => {
    if (!supplierToDelete) return

    try {
      await deleteSupplier(supplierToDelete.id)
      toast.success("Supplier deleted successfully")
      setIsDeleteDialogOpen(false)
      setSupplierToDelete(null)
      loadSuppliers()
    } catch (error: any) {
      console.error("Error deleting supplier:", error)
      toast.error(error.response?.data?.message || "Failed to delete supplier")
    }
  }

  const openDeleteDialog = (supplier: Supplier) => {
    setSupplierToDelete(supplier)
    setIsDeleteDialogOpen(true)
  }

  const openEditDialog = (supplier: Supplier) => {
    setEditingSupplier({ ...supplier })
    setIsEditDialogOpen(true)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading suppliers...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="p-4 lg:p-6 space-y-6">
        {/* Hero Section with Stats */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-chart-2/20 via-chart-2/10 to-transparent border border-border">
          <div className="absolute top-0 right-0 w-64 h-64 bg-chart-2/10 rounded-full blur-3xl" />
          <div className="relative z-10 p-6 lg:p-8">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-14 w-14 rounded-2xl bg-chart-2/20 flex items-center justify-center">
                    <Truck className="h-7 w-7 text-chart-2" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-foreground">Supplier Management</h1>
                    <p className="text-muted-foreground text-sm mt-1">Manage your supply chain partners</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <Card className="bg-background/50 backdrop-blur border-border/50">
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-primary">{totalSuppliers}</div>
                    <div className="text-xs text-muted-foreground mt-1">Total Suppliers</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Add */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search suppliers by name, ID, or contact..."
              className="h-12 bg-card border-border pl-12 text-base"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="h-12 px-6">
                <Plus className="h-4 w-4 mr-2" />
                Add Supplier
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Supplier</DialogTitle>
                <DialogDescription>Enter the details of the new supplier to add to your system.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Company Name <span className="text-destructive">*</span></Label>
                  <Input
                    id="name"
                    placeholder="Enter company name"
                    value={newSupplier.name}
                    onChange={(e) => setNewSupplier({ ...newSupplier, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contactInfo">Contact Info</Label>
                  <Input
                    id="contactInfo"
                    placeholder="Phone or email"
                    value={newSupplier.contactInfo || ""}
                    onChange={(e) => setNewSupplier({ ...newSupplier, contactInfo: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="adress">Address</Label>
                  <Textarea
                    id="adress"
                    placeholder="Enter full address"
                    value={newSupplier.adress || ""}
                    onChange={(e) => setNewSupplier({ ...newSupplier, adress: e.target.value })}
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)} disabled={submitting}>
                  Cancel
                </Button>
                <Button onClick={handleAddSupplier} disabled={submitting}>
                  {submitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Adding...
                    </>
                  ) : (
                    "Add Supplier"
                  )}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Suppliers Grid */}
        {filteredSuppliers.length === 0 ? (
          <Card className="bg-card border-border">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <AlertCircle className="h-12 w-12 text-muted-foreground mb-3" />
              <p className="text-muted-foreground">
                {searchTerm ? "No suppliers found matching your search." : "No suppliers yet. Add your first supplier!"}
              </p>
              {!searchTerm && (
                <Button className="mt-4" onClick={() => setIsAddDialogOpen(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add First Supplier
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredSuppliers.map((supplier) => (
              <Card key={supplier.id} className="bg-card border-border hover:border-primary/50 transition-colors">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-xl bg-chart-2/10 flex items-center justify-center">
                        <Building2 className="h-6 w-6 text-chart-2" />
                      </div>
                      <div>
                        <CardTitle className="text-base font-semibold">{supplier.name}</CardTitle>
                        <p className="text-xs text-muted-foreground font-mono mt-0.5">#{supplier.id}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-primary/20 text-primary border-0">Active</Badge>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => openEditDialog(supplier)}>
                            <Pencil className="h-4 w-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive focus:text-destructive"
                            onClick={() => openDeleteDialog(supplier)}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="h-4 w-4 shrink-0" />
                      <span className="truncate">{supplier.contactInfo || "No contact info"}</span>
                    </div>
                    <div className="flex items-start gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                      <span className="text-xs leading-relaxed">{supplier.adress || "No address"}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Supplier</DialogTitle>
            <DialogDescription>Update the supplier information below.</DialogDescription>
          </DialogHeader>
          {editingSupplier && (
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Company Name <span className="text-destructive">*</span></Label>
                <Input
                  id="edit-name"
                  value={editingSupplier.name}
                  onChange={(e) => setEditingSupplier({ ...editingSupplier, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-contactInfo">Contact Info</Label>
                <Input
                  id="edit-contactInfo"
                  value={editingSupplier.contactInfo || ""}
                  onChange={(e) => setEditingSupplier({ ...editingSupplier, contactInfo: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-adress">Address</Label>
                <Textarea
                  id="edit-adress"
                  value={editingSupplier.adress || ""}
                  onChange={(e) => setEditingSupplier({ ...editingSupplier, adress: e.target.value })}
                />
              </div>
            </div>
          )}
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)} disabled={submitting}>
              Cancel
            </Button>
            <Button onClick={handleEditSupplier} disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Delete Supplier</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete <strong>{supplierToDelete?.name}</strong>?
              <br />
              <br />
              This will mark the supplier as inactive. Their purchase history will be preserved.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)} disabled={submitting}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteSupplier} disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Delete Supplier"
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
