import { useRef } from "react"
import {
  Button,
  Flex,
  Heading,
  HStack,
  IconButton,
  Stack,
  Text,
} from "@chakra-ui/react"
import { FiArrowLeft, FiArrowRight } from "react-icons/fi"
import type { Book } from "../types"
import { formatPrice } from "../utils"
import { BookCover } from "./BookCover"

interface BookCarouselProps {
  books: Book[]
  onSelect: (book: Book) => void
}

export function BookCarousel({ books, onSelect }: BookCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null)

  function scroll(direction: 1 | -1) {
    const track = trackRef.current
    track?.scrollBy({
      left: direction * track.clientWidth * 0.8,
      behavior: "smooth",
    })
  }

  return (
    <Stack as='section' id='acervo' aria-labelledby='acervo-title' gap='6'>
      <Flex justify='space-between' align='center'>
        <Heading id='acervo-title' as='h2' size='3xl'>
          Em cartaz
        </Heading>
        <HStack>
          <IconButton
            aria-label='Livros anteriores'
            variant='outline'
            rounded='full'
            borderColor='ink'
            onClick={() => scroll(-1)}
          >
            <FiArrowLeft />
          </IconButton>
          <IconButton
            aria-label='Próximos livros'
            rounded='full'
            bg='ink'
            color='white'
            onClick={() => scroll(1)}
          >
            <FiArrowRight />
          </IconButton>
        </HStack>
      </Flex>

      <Flex
        ref={trackRef}
        gap={{ base: "4", md: "7" }}
        px={{ base: "15%", md: "0" }}
        overflowX='auto'
        scrollSnapType='x mandatory'
        pb='6'
      >
        {books.map((book) => (
          <Stack
            key={book.id}
            flex={{ base: "0 0 100%", md: "0 0 230px" }}
            gap='3'
            scrollSnapAlign={{ base: "center", md: "start" }}
          >
            <BookCover book={book} />
            <Text fontWeight='bold'>{book.title}</Text>
            <Flex mt='3' justify='space-between' align='center'>
              <Text fontSize='lg'>{formatPrice(book.price)}</Text>
              <Button
                colorPalette='brand'
                rounded='full'
                onClick={() => onSelect(book)}
              >
                Comprar
              </Button>
            </Flex>
          </Stack>
        ))}
      </Flex>
    </Stack>
  )
}
