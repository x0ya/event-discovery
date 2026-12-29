import { List, ListItem } from "@chakra-ui/react";
import { eventList } from "../data/eventList";

const CategorySelector = () => {
  return (
    <>
      <List.Root listStyle="none">
        {eventList.map((Events) => (
          <ListItem key={Events.id}>{Events.category}</ListItem>
        ))}
      </List.Root>
    </>
  );
};

export default CategorySelector;
