import { Box } from "@chakra-ui/react";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

const EventCardContainer = ({ children }: Props) => {
  return <Box>{children}</Box>;
};

export default EventCardContainer;