import { Grid, GridItem, SimpleGrid } from "@chakra-ui/react";
import NavBar from "./components/NavBar";
import CategorySelector from "./components/CategorySelector";
import EventsGrid from "./components/EventsGrid";

const App = () => {
  return (
    <Grid
      templateAreas={{
        base: `"nav" "main"`,
        lg: `"nav nav" "aside main"`,
      }}
      templateColumns={{
        base: `1fr`,
        lg: `200px 1fr`,
      }}
    >
      <GridItem area="nav">
        <NavBar></NavBar>
      </GridItem>
      <GridItem area="aside"  hideBelow="lg" paddingX={5}>
        <CategorySelector></CategorySelector>
      </GridItem>
      <GridItem area="main">
        <EventsGrid></EventsGrid>
      </GridItem>
    </Grid>
  );
};

export default App;
