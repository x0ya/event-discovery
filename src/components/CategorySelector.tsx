import { Button, List, ListItem } from "@chakra-ui/react";
import { eventList } from "../data/eventList";

const CategorySelector = () => {
  return (
    <>
      <List.Root listStyle="none">
        {eventList.map((Events) => (
          <ListItem key={Events.id}>
            <Button margin={3} variant="ghost">{Events.category}</Button>
          </ListItem>
        ))}
      </List.Root>
    </>
  );
};

export default CategorySelector;
