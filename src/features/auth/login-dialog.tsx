"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useForm, FormProvider } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

import { Button } from "@/src/shared/base-components/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/src/shared/base-components/dialog"
import { ControlledInput } from "@/src/widgets/form-components/controlled-input"
import { ControlledPasswordInput } from "@/src/widgets/form-components/controlled-password-input"
import { loginAction } from "@/src/features/auth/actions/login-action"
import { setAccessTokenClient } from "@/src/shared/utils/cookies-client"

const loginSchema = z.object({
  login: z
    .string({ required_error: "Логин обязателен для заполнения" })
    .min(5, "Логин должен содержать минимум 5 символов"),
  password: z
    .string({ required_error: "Пароль обязателен для заполнения" })
    .min(5, "Пароль должен содержать минимум 5 символов"),
})

type LoginFormData = z.infer<typeof loginSchema>

export function LoginDialog() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const isOpen = searchParams.get("auth") === "login"

  const handleOpenChange = (open: boolean) => {
    const params = new URLSearchParams(searchParams.toString())
    if (open) {
      params.set("auth", "login")
    } else {
      params.delete("auth")
    }
    const newUrl = params.toString() ? `?${params.toString()}` : window.location.pathname
    router.replace(newUrl)
  }
  
  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
  })

  const {
    handleSubmit,
    formState: { isValid },
  } = form

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true)
    setError(null)

    try {
      const result = await loginAction({
        login: data.login,
        password: data.password,
      })

      console.log('@@ result: ', result);

      if (result.success && result.accessToken) {
        setAccessTokenClient(result.accessToken)
        form.reset()
        const params = new URLSearchParams(searchParams.toString())
        params.delete("auth")
        const newUrl = params.toString() ? `?${params.toString()}` : window.location.pathname

        window.location.href = newUrl
      } else {
        setError("Неверные учетные данные")
      }
    } catch (err) {
      setError(err as string)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Вход в систему</DialogTitle>
          <DialogDescription>
            Введите свои учетные данные для входа
          </DialogDescription>
        </DialogHeader>

        <FormProvider {...form}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <ControlledInput
              name="login"
              label="Логин"
              type="text"
              placeholder="Введите логин"
              id="login"
            />

            <ControlledPasswordInput
              name="password"
              label="Пароль"
              placeholder="Введите пароль"
              id="password"
            />

            {error && (
              <p className="text-sm text-destructive">{error}</p>
            )}

            <DialogFooter>
              <Button type="submit" disabled={!isValid || isLoading}>
                {isLoading ? "Вход..." : "Войти"}
              </Button>
            </DialogFooter>
          </form>
        </FormProvider>
      </DialogContent>
    </Dialog>
  )
}

