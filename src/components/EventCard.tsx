import { Card, Heading, HStack, Image, Text } from "@chakra-ui/react";
import stockImg from "../assets/stock-img.jpg";

export interface Props {
  event: {
    id: number;
    title: string;
    description: string;
    date: string;
    time: string;
    location: string;
    category: string;
  };
}

const EventCard = ({ event }: Props) => {
  return (
    <>
      <Card.Root>
        <Image src={stockImg} />
        <Card.Body>
          <HStack>
            <Text key={event.id}>
              {event.date} {event.time}
            </Text>
          </HStack>
          <HStack>
            <Text key={event.id}>
              {event.location} {event.category}
            </Text>
          </HStack>

          <Heading key={event.id}>
            {event.title} <Text fontSize="xl" fontWeight="thin">{event.description}</Text>
          </Heading>
        </Card.Body>
      </Card.Root>
    </>
  );
};

export default EventCard;
