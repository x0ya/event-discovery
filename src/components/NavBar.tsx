import { Button, Group, Input } from "@chakra-ui/react"
import { BsSearch } from "react-icons/bs"

const NavBar = () => {
  return (
    <>
    <Group attached w="full"padding="10px">
        <Input variant="subtle" borderRadius="20px"></Input>
        <Button type="submit" bg="bg.emphasized">{<BsSearch></BsSearch>}</Button>
    </Group>
    </>
  )
}

export default NavBar