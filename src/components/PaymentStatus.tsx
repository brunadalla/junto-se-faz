import { useState } from "react"
import {
  Alert,
  Box,
  Button,
  Flex,
  Spinner,
  Stack,
  Text,
} from "@chakra-ui/react"
import { FiCheck, FiCopy } from "react-icons/fi"
import { QRCodeSVG } from "qrcode.react"
import type { Payment } from "../types"
import type { PaymentAction } from "../services/payments"

const messages = {
  pending: { type: "info", text: "Fluxo de pagamento simulado iniciado." },
  approved: { type: "success", text: "Pagamento aprovado pelo gateway." },
  declined: { type: "error", text: "Pagamento recusado pelo gateway." },
  failed: { type: "error", text: "Falha ao processar o pagamento." },
  cancelled: { type: "warning", text: "Pagamento cancelado." },
  demo_success: {
    type: "success",
    text: "Cenário de sucesso demonstrado; nenhuma transação foi aprovada.",
  },
  demo_declined: {
    type: "error",
    text: "Cenário de recusa demonstrado; nenhum pagamento foi enviado.",
  },
  demo_failed: {
    type: "error",
    text: "Cenário de falha demonstrado; nenhum pagamento foi enviado.",
  },
  demo_cancelled: {
    type: "warning",
    text: "Cenário de cancelamento demonstrado; nenhum pagamento foi enviado.",
  },
} as const

interface PaymentStatusProps {
  payment: Payment
  isLoading: boolean
  onAction: (action: PaymentAction) => void
  onReset: () => void
}

export function PaymentStatus({
  payment,
  isLoading,
  onAction,
  onReset,
}: PaymentStatusProps) {
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  const { type, text } = messages[payment.status]

  async function copy(code: string) {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard indisponível")
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setCopyError(false)
    } catch {
      setCopied(false)
      setCopyError(true)
    }
  }

  if (payment.status !== "pending") {
    return (
      <Stack gap='4' aria-live='polite'>
        <Alert.Root status={type} borderRadius='2xl'>
          <Alert.Indicator />
          <Alert.Title>{text}</Alert.Title>
        </Alert.Root>
        <Button rounded='full' colorPalette='brand' onClick={onReset}>
          Nova compra
        </Button>
      </Stack>
    )
  }

  return (
    <Stack gap='4' align='center' aria-live='polite'>
      <Text textAlign='center'>
        Código Pix fictício para demonstração; não é pagável e não representa
        uma cobrança real.
      </Text>

      {payment.pix_code && (
        <>
          <Box bg='white' p='2'>
            <QRCodeSVG
              value={payment.pix_code}
              size={180}
              fgColor='#2A0E12'
              title='QR Code fictício; não pagável'
            />
          </Box>
          <Button
            w='full'
            size='lg'
            rounded='full'
            colorPalette='brand'
            onClick={() => copy(payment.pix_code!)}
          >
            {copied ? <FiCheck /> : <FiCopy />}{" "}
            {copied ? "Código copiado" : "Copiar código"}
          </Button>
          <Text
            fontSize='xs'
            maxW='full'
            overflowWrap='anywhere'
            aria-label='Código Pix fictício para demonstração'
          >
            {payment.pix_code}
          </Text>
          <Text role='status' aria-live='polite' fontSize='sm'>
            {copied
              ? "Código fictício copiado. Não é pagável."
              : copyError
                ? "Não foi possível copiar. Selecione o código fictício acima para copiá-lo manualmente."
                : ""}
          </Text>
        </>
      )}

      <Flex
        wrap='wrap'
        justify='center'
        align='center'
        gap='2'
        pt='3'
        borderTopWidth='1px'
        w='full'
      >
        {isLoading ? (
          <Text
            role='status'
            display='flex'
            alignItems='center'
            gap='2'
            fontSize='sm'
          >
            <Spinner size='sm' /> Atualizando status simulado...
          </Text>
        ) : (
          <Text fontSize='sm'>Simular:</Text>
        )}
        <Button
          variant='ghost'
          size='sm'
          rounded='full'
          transition='all 0.2s'
          _hover={{ bg: "green.100", color: "green.800" }}
          disabled={isLoading}
          onClick={() => onAction("success")}
        >
          Exibir cenário de sucesso
        </Button>
        <Button
          variant='ghost'
          size='sm'
          rounded='full'
          transition='all 0.2s'
          _hover={{ bg: "red.100", color: "red.800" }}
          disabled={isLoading}
          onClick={() => onAction("decline")}
        >
          Simular recusa
        </Button>
        <Button
          variant='ghost'
          size='sm'
          rounded='full'
          transition='all 0.2s'
          _hover={{ bg: "orange.100", color: "orange.800" }}
          disabled={isLoading}
          onClick={() => onAction("cancel")}
        >
          Simular cancelamento
        </Button>
      </Flex>
    </Stack>
  )
}
