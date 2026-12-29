import { lazy, Suspense, useState } from "react"
import { Box, Container, Stack, Text } from "@chakra-ui/react"
import { BookCarousel } from "./components/BookCarousel"
import { Header } from "./components/Header"
import { Hero } from "./components/Hero"
import { books } from "./data/books"
import { USE_MOCK } from "./services/payments"
import type { Book } from "./types"

const featuredIds = ["livro-8", "livro-7", "livro-12"]
const featured = books.filter((book) => featuredIds.includes(book.id))
const CheckoutModal = lazy(() =>
  import("./components/CheckoutModal").then(({ CheckoutModal }) => ({
    default: CheckoutModal,
  })),
)

export default function App() {
  const [book, setBook] = useState<Book | null>(null)

  return (
    <Box minH='100vh'>
      <Box bg='ink' color='cream'>
        <Header />
        <Hero featured={featured} />
      </Box>

      <Container as='main' maxW='6xl' py='14'>
        <Stack gap='8'>
          <Text fontSize='sm'>
            {USE_MOCK
              ? "Demonstração local: o fluxo de pagamento é um mock; nenhum gateway é chamado e nenhuma aprovação é real."
              : "Integração com o gateway JuntosSeFaz em staging. Configure VITE_GATEWAY_TOKEN apenas em ambiente controlado; não publique tokens privados."}
          </Text>
          <BookCarousel books={books} onSelect={setBook} />
        </Stack>
      </Container>

      {book && (
        <Suspense fallback={<Text role='status'>Abrindo o checkout...</Text>}>
          <CheckoutModal book={book} onClose={() => setBook(null)} />
        </Suspense>
      )}
    </Box>
  )
}
