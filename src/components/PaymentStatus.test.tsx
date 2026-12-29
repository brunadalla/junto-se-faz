// @vitest-environment jsdom
import { ChakraProvider } from "@chakra-ui/react"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import type { Payment } from "../types"
import { system } from "../theme/tokens"
import { PaymentStatus } from "./PaymentStatus"

afterEach(cleanup)

function renderStatus(payment: Payment, onAction = vi.fn()) {
  render(
    <ChakraProvider value={system}>
      <PaymentStatus
        payment={payment}
        isLoading={false}
        onAction={onAction}
        onReset={vi.fn()}
      />
    </ChakraProvider>,
  )
  return onAction
}

describe("PaymentStatus", () => {
  it("identifica Pix e QR como fictícios e não pagáveis", () => {
    renderStatus({
      id: "pix_local_test",
      status: "pending",
      pix_code: "SIMULATED_PIX_NOT_PAYABLE_test",
    })

    expect(
      screen.getByText(/fictício para demonstração; não é pagável/i),
    ).toBeTruthy()
    expect(
      screen.getByRole("img", { name: /fictício; não pagável/i }),
    ).toBeTruthy()
    expect(screen.getByText(/SIMULATED_PIX_NOT_PAYABLE_test/)).toBeTruthy()
  })

  it("emite apenas a ação de exibir cenário de sucesso, nunca aprovação real", () => {
    const onAction = renderStatus({
      id: "pix_local_test",
      status: "pending",
    })

    fireEvent.click(
      screen.getByRole("button", { name: /exibir cenário de sucesso/i }),
    )
    expect(onAction).toHaveBeenCalledWith("success")
  })

  it("apresenta o resultado como demonstração sem afirmar aprovação", () => {
    renderStatus({ id: "pix_local_test", status: "demo_success" })

    expect(screen.getByText(/nenhuma transação foi aprovada/i)).toBeTruthy()
    expect(screen.queryByRole("button", { name: /simular/i })).toBeNull()
  })
})
