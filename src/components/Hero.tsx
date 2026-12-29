import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  Span,
  Stack,
  Text,
} from "@chakra-ui/react"
import type { Book } from "../types"
import { BookCover } from "./BookCover"

const tilts = ["rotate(-9deg)", "none", "rotate(9deg)"]

export function Hero({ featured }: { featured: Book[] }) {
  return (
    <Container maxW='6xl' pb='14'>
      <Flex direction={{ base: "column", lg: "row" }} align='center' gap='12'>
        <Stack flex='1' gap='6' align='flex-start'>
          <Text fontSize='md' color='gold' fontWeight='semibold'>
            LIVRARIA DE TEATRO
          </Text>
          <Heading
            as='h1'
            fontSize={{ base: "4xl", md: "6xl" }}
            lineHeight='1.1'
          >
            A cena começa
            <br />
            <Span color='gold' fontStyle='italic'>
              na página
            </Span>
          </Heading>
          <Text fontSize='lg'>
            Dramaturgia, atuação e teoria para quem vive dentro e fora do palco.
          </Text>
          <Button
            asChild
            size='xl'
            rounded='full'
            bg='gold'
            color='ink'
            _hover={{ bg: "cream" }}
          >
            <a href='#acervo'>
              <Text fontSize='md' fontWeight='semibold'>
                Explorar o acervo
              </Text>
            </a>
          </Button>
        </Stack>

        <Flex
          flex='1'
          w='full'
          justify='center'
          align='center'
          py='10'
          borderTopRadius='full'
          bgImage='radial-gradient(ellipse at top, var(--chakra-colors-wine), var(--chakra-colors-velvet))'
        >
          {featured.map((book, index) => (
            <Box
              key={book.id}
              w={index === 1 ? "40%" : "30%"}
              maxW='210px'
              mx='-2'
              transform={tilts[index]}
              zIndex={index === 1 ? 1 : 0}
            >
              <BookCover book={book} />
            </Box>
          ))}
        </Flex>
      </Flex>
    </Container>
  )
}
