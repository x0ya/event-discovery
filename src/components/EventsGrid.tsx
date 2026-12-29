import { SimpleGrid } from "@chakra-ui/react";
import { eventList } from "../data/eventList";
import EventCard from "./EventCard";

const EventsGrid = () => {
  return (
    <>
      <SimpleGrid columns={{ sm: 1, md: 2, lg: 3, xl: 4 }} padding={10} gap={6}>
        {eventList.map((Events) => (
          <EventCard key={Events.id} event={Events} />
        ))}
      </SimpleGrid>
    </>
  );
};

export default EventsGrid;
