import {
  Alert,
  Dialog,
  IconButton,
  Portal,
  Stack,
  Text,
} from "@chakra-ui/react"
import { FiX } from "react-icons/fi"
import { usePayment } from "../hooks/usePayment"
import { createPix, simulatePix } from "../services/payments"
import type { Book } from "../types"
import { formatPrice } from "../utils"
import { CheckoutForm } from "./CheckoutForm"
import { PaymentStatus } from "./PaymentStatus"

interface CheckoutModalProps {
  book: Book
  onClose: () => void
}

export function CheckoutModal({ book, onClose }: CheckoutModalProps) {
  const { payment, error, isLoading, run, reset } = usePayment()

  return (
    <Dialog.Root
      open
      placement='center'
      scrollBehavior='inside'
      onOpenChange={(e) => {
        if (!e.open && !isLoading) onClose()
      }}
    >
      <Portal>
        <Dialog.Backdrop bg='blackAlpha.700' backdropFilter='blur(4px)' />
        <Dialog.Positioner px='4'>
          <Dialog.Content bg='white' color='ink' borderRadius='3xl'>
            <Dialog.Header
              justifyContent='space-between'
              alignItems='flex-start'
              gap='3'
            >
              <Stack gap='1'>
                <Dialog.Title fontFamily='heading' fontSize='2xl'>
                  {book.title}
                </Dialog.Title>
                <Text fontSize='sm'>
                  {book.author} · {formatPrice(book.price)}
                </Text>
              </Stack>
              <Dialog.CloseTrigger asChild position='static'>
                <IconButton
                  aria-label='Fechar'
                  variant='ghost'
                  size='sm'
                  rounded='full'
                >
                  <FiX />
                </IconButton>
              </Dialog.CloseTrigger>
            </Dialog.Header>

            <Dialog.Body pb='6'>
              <Stack gap='4'>
                {error && (
                  <Alert.Root status='error' borderRadius='2xl'>
                    <Alert.Indicator />
                    <Alert.Title>{error}</Alert.Title>
                  </Alert.Root>
                )}

                {payment ? (
                  <PaymentStatus
                    payment={payment}
                    isLoading={isLoading}
                    onAction={(action) =>
                      run(() => simulatePix(payment.id, action))
                    }
                    onReset={reset}
                  />
                ) : (
                  <CheckoutForm
                    isLoading={isLoading}
                    onSubmit={(data) => run(() => createPix(book, data))}
                  />
                )}
              </Stack>
            </Dialog.Body>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  )
}
