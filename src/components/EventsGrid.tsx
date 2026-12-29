import { SimpleGrid } from "@chakra-ui/react";
import EventCardContainer from "./EventCardContainer";
import { eventList } from "../data/eventList";
import EventCard from "./EventCard";

const EventsGrid = () => {
  const skeletons = [1, 2, 3, 4, 5, 6, 7, 8];
  return (
    <>
      <SimpleGrid
        columns={{ sm: 1, md: 2, lg: 3, xl: 4 }}
        padding={10}
        gap={6}
        height="600px"
      >
        {eventList.map((Events) => (
          <EventCardContainer key={Events.id}>
            <EventCard />
          </EventCardContainer>
        ))}
      </SimpleGrid>
    </>
  );
};

export default EventsGrid;
