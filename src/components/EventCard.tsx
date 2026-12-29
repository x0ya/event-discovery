import { Card, Heading, HStack, Text } from "@chakra-ui/react";
import { eventList } from "../data/eventList";

const EventCard = () => {
  return (
    <>
      {eventList.map((Events) => (
        <Card.Root>
          <Card.Body>
            <HStack>
              <HStack>
                <Text>{Events.date}</Text>
                <Text>{Events.time}</Text>
              </HStack>
              <HStack>
                <Text>{Events.location}</Text>
                <Text>{Events.category}</Text>
              </HStack>
            </HStack>
            <Heading key={Events.id}>{Events.title}</Heading>
            <Text key={Events.id}>{Events.description}</Text>
          </Card.Body>
        </Card.Root>
      ))}
    </>
  );
};

export default EventCard;
