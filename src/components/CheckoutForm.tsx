import { Button, Field, Input, Stack } from "@chakra-ui/react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { FiLock } from "react-icons/fi"
import { checkoutSchema, type CheckoutData } from "../schemas/checkout"

interface CheckoutFormProps {
  isLoading: boolean
  onSubmit: (data: CheckoutData) => void
}

const inputStyle = { bg: "white", borderRadius: "xl", size: "lg" } as const

export function CheckoutForm({ isLoading, onSubmit }: CheckoutFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { name: "", email: "", simulateFailure: false },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <Stack gap='4'>
        <Field.Root invalid={!!errors.name}>
          <Field.Label>Nome</Field.Label>
          <Input {...inputStyle} {...register("name")} autoComplete='name' />
          <Field.ErrorText>{errors.name?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.email}>
          <Field.Label>E-mail</Field.Label>
          <Input
            {...inputStyle}
            type='email'
            {...register("email")}
            autoComplete='email'
          />
          <Field.ErrorText>{errors.email?.message}</Field.ErrorText>
        </Field.Root>

        <label>
          <input
            type='checkbox'
            style={{ accentColor: "#8E1B24" }}
            {...register("simulateFailure")}
          />{" "}
          Simular falha (teste)
        </label>

        <Button
          type='submit'
          size='lg'
          rounded='full'
          colorPalette='brand'
          loading={isLoading}
        >
          <FiLock /> Gerar Pix
        </Button>
      </Stack>
    </form>
  )
}
