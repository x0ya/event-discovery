import { Card, Heading, HStack, Image, Text } from "@chakra-ui/react";
import { eventList } from "../data/eventList";
import stockImg from "../assets/stock-img.jpg";

const EventCard = () => {
  return (
    <>
      <Image src={stockImg} />
      <Card.Root>
        <Card.Body>
          <HStack>
            {eventList.map((Events) => (
              <Text key={Events.id}>
                {Events.date} {Events.time}
              </Text>
            ))}
          </HStack>
          <HStack>
            {eventList.map((Events) => (
              <Text key={Events.id}>
                {Events.location} {Events.category}
              </Text>
            ))}
          </HStack>

          {eventList.map(Events => <Heading key={Events.id}>
            {Events.title} <Text>{Events.description}</Text>
          </Heading>)}
        </Card.Body>
      </Card.Root>
    </>
  );
};

export default EventCard;
