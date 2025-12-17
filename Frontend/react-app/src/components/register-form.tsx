"use client"

import React, { useState } from "react"
import { useNavigate } from "react-router-dom"
import { register } from "@/api/authService"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Package, Eye, EyeOff, ArrowRight, Loader2 } from "lucide-react"

export function RegisterForm() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  })
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      await register({
        username: formData.username,
        email: formData.email,
        password: formData.password,
      })

      // after successful registration → go to login
      navigate("/login")
    } catch (err: any) {
      console.error(err)
      setError(err.response?.data?.message || "Registration failed")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="h-screen w-full relative flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/warehouse-inventory.png')" }}
      />
      <div className="fixed inset-0 bg-black/60" />
      <div className="fixed inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />

      {/* Logo */}
      <div className="fixed top-6 left-6 z-20 flex items-center gap-2.5">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
          <Package className="w-5 h-5 text-primary-foreground" />
        </div>
        <span className="text-xl font-bold text-white tracking-tight">
          InventoryPro
        </span>
      </div>

      {/* Form */}
      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="bg-neutral-900/80 backdrop-blur-md rounded-2xl p-8 md:p-10 border border-neutral-800/50 shadow-2xl">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-white tracking-tight mb-2">
              Create account
            </h2>
            <p className="text-neutral-400 text-sm">
              Register as a manager
            </p>
          </div>

          {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username */}
            <div className="space-y-2">
              <Label htmlFor="username" className="text-sm text-neutral-300">
                Username
              </Label>
              <Input
                id="username"
                type="text"
                placeholder="yourusername"
                value={formData.username}
                onChange={(e) =>
                  setFormData({ ...formData, username: e.target.value })
                }
                className="h-12 bg-neutral-800/50 border-neutral-700/50 text-white placeholder:text-neutral-500 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl transition-all"
                required
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm text-neutral-300">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="name@company.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="h-12 bg-neutral-800/50 border-neutral-700/50 text-white placeholder:text-neutral-500 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl transition-all"
                required
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm text-neutral-300">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  className="h-12 bg-neutral-800/50 border-neutral-700/50 text-white placeholder:text-neutral-500 focus:border-primary focus:ring-1 focus:ring-primary pr-12 rounded-xl transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-12 text-base font-semibold rounded-xl bg-primary hover:bg-primary/90 transition-all"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  Creating account...
                </>
              ) : (
                <>
                  Create account
                  <ArrowRight className="w-5 h-5 ml-2" />
                </>
              )}
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-neutral-400">
            Already have an account?{" "}
            <button
              onClick={() => navigate("/login")}
              className="text-primary font-medium hover:underline"
            >
              Sign in
            </button>
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-4 text-center w-full z-10">
        <p className="text-xs text-neutral-500">
          © 2025 InventoryPro. All rights reserved.
        </p>
      </div>
    </div>
  )
}
