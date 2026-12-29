import { useState } from "react"
import { Box, Flex, Image, Text } from "@chakra-ui/react"
import type { Book } from "../types"

const colors = [
  "cover.teal",
  "cover.red",
  "cover.indigo",
  "cover.plum",
  "cover.olive",
  "cover.black",
]

export function BookCover({ book }: { book: Book }) {
  const [hasImage, setHasImage] = useState(true)
  const color = colors[Number(book.id.split("-")[1]) % colors.length]

  return (
    <Box
      position='relative'
      aspectRatio='2 / 3'
      overflow='hidden'
      p='3'
      bg={color}
      borderRadius='4px 12px 12px 4px'
      shadow='xl'
    >
      <Flex
        direction='column'
        justify='space-between'
        h='full'
        p='3'
        textAlign='center'
        color='cream'
        border='1px solid'
        borderColor='gold'
      >
        <Text fontFamily='heading' fontSize='xl' lineHeight='short'>
          {book.title}
        </Text>
        <Text fontSize='xs'>{book.author}</Text>
      </Flex>
      {hasImage && (
        <Image
          src={`/covers/${book.id}.jpg`}
          alt={`Capa de ${book.title}`}
          position='absolute'
          inset='0'
          w='full'
          h='full'
          objectFit='cover'
          onError={() => setHasImage(false)}
        />
      )}
    </Box>
  )
}
