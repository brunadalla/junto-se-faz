// @vitest-environment jsdom
import { ChakraProvider } from "@chakra-ui/react"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"
import App from "./App"
import { system } from "./theme/tokens"

afterEach(cleanup)

describe("fluxo de checkout", () => {
  it("valida dados e demonstra o pagamento sem aprovar uma transação real", async () => {
    render(
      <ChakraProvider value={system}>
        <App />
      </ChakraProvider>,
    )

    fireEvent.click(screen.getAllByRole("button", { name: "Comprar" })[0])
    await screen.findByRole("dialog", { name: "A Poética" })

    fireEvent.click(screen.getByRole("button", { name: "Gerar Pix" }))
    expect(await screen.findByText("Informe seu nome completo")).toBeTruthy()
    expect(await screen.findByText("Informe um e-mail válido")).toBeTruthy()

    fireEvent.change(screen.getByRole("textbox", { name: "Nome" }), {
      target: { value: "Ana da Silva" },
    })
    fireEvent.change(screen.getByRole("textbox", { name: "E-mail" }), {
      target: { value: "ana@example.com" },
    })
    fireEvent.click(screen.getByRole("button", { name: "Gerar Pix" }))

    expect(
      await screen.findByText(/Pix fictício para demonstração; não é pagável/i),
    ).toBeTruthy()

    fireEvent.click(
      screen.getByRole("button", { name: "Exibir cenário de sucesso" }),
    )
    expect(
      await screen.findByText(/nenhuma transação foi aprovada/i),
    ).toBeTruthy()
  })
})
