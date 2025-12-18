"use client"

import React, { useState } from "react"
import { useNavigate } from "react-router-dom"
import { login } from "@/api/authService"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Package, Eye, EyeOff, ArrowRight, Loader2 } from "lucide-react"

export function AuthForm() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  })
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      const response = await login({
        usernameOrEmail: formData.email,
        password: formData.password,
      })

      // Response should contain: { token: string, role: string }
      localStorage.setItem("token", response.token)
      localStorage.setItem("role", response.role)
      localStorage.setItem("username",response.username)

      // Redirect user based on role (optional)
      navigate("/dashboard")
    } catch (err: any) {
      console.error(err)
      setError(err.response?.data?.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="h-screen w-full relative flex items-center justify-center overflow-hidden">
      {/* Background Image */}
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
        <span className="text-xl font-bold text-white tracking-tight">InventoryPro</span>
      </div>

      {/* Form */}
      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="bg-neutral-900/80 backdrop-blur-md rounded-2xl p-8 md:p-10 border border-neutral-800/50 shadow-2xl">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-white tracking-tight mb-2">Welcome back</h2>
            <p className="text-neutral-400 text-sm">Sign in to manage your inventory</p>
          </div>

          {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm text-neutral-300">
                Email or Username
              </Label>
              <Input
                id="email"
                type="text"
                placeholder="name@company.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="h-12 bg-neutral-800/50 border-neutral-700/50 text-white placeholder:text-neutral-500 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl transition-all"
                required
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-sm text-neutral-300">
                  Password
                </Label>
                <button
                  type="button"
                  onClick={() => navigate("/forgot-password")}
                  className="text-sm text-primary hover:text-primary/80 transition-colors"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="h-12 bg-neutral-800/50 border-neutral-700/50 text-white placeholder:text-neutral-500 focus:border-primary focus:ring-1 focus:ring-primary pr-12 rounded-xl transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Checkbox
                id="remember"
                checked={formData.rememberMe}
                onCheckedChange={(checked) => setFormData({ ...formData, rememberMe: checked as boolean })}
                className="h-4 w-4 border-neutral-600 data-[state=checked]:bg-primary data-[state=checked]:border-primary rounded"
              />
              <Label htmlFor="remember" className="text-sm font-normal cursor-pointer text-neutral-300">
                Remember me
              </Label>
            </div>

            <Button
              type="submit"
              className="w-full h-12 text-base font-semibold rounded-xl bg-primary hover:bg-primary/90 transition-all"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in
                  <ArrowRight className="w-5 h-5 ml-2" />
                </>
              )}
            </Button>
          </form>
          <p className="mt-8 text-center text-sm text-neutral-400">
            You are a new manager?{" "}
            <button type="button" onClick={() => navigate("/register")} className="text-primary font-medium hover:underline">
              Create account
            </button>
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-4 text-center w-full z-10">
        <p className="text-xs text-neutral-500">© 2025 InventoryPro. All rights reserved.</p>
      </div>
    </div>
  )
}
