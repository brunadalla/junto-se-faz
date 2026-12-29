import { Container, Flex, Text } from "@chakra-ui/react"
import { LuDrama } from "react-icons/lu"

export function Header() {
  return (
    <Container as='header' maxW='6xl' py='6'>
      <Flex justify='space-between' align='center'>
        <Flex align='center' gap='2' fontFamily='heading' fontSize='2xl'>
          <LuDrama aria-hidden />
          <Text>Entre Páginas</Text>
        </Flex>
      </Flex>
    </Container>
  )
}
