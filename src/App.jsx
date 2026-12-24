import { useEffect, useState } from 'react'
import RestaurantCard from './components/RestaurantCard'
import LeaderBanner from './components/Leaderbanner'
import Countdown from './components/Countdown'
import './App.css'
import { Button, Container, Grid, Stack, TextField } from '@mui/material'

const starting = [
  { id: "ramen", name: "Ramen Road"},
  { id: "pizza", name: "Pizza Palace"},
  { id: "sushi", name: "Sushi Go"},
  { id: "taco", name: "Taco Town"},
  { id: "burger", name: "Burger Barn"}
];

function winnerOf(restaurants, votes) {
  return restaurants.reduce((a, b) => votes[a.id] >= votes[b.id] ? a : b).name;
}

export default function App() {
  const [restaurants, setRestaurants] = useState(starting);
  const [votes, setVotes] = useState({ ramen: 0, pizza: 0, sushi: 0, taco: 0, burger: 0 });
  const [text, setText] = useState("");
  const leader = winnerOf(restaurants, votes);

  useEffect(() => {
    document.title = leader;
  }, [leader]);

  function vote(id) {
    setVotes({ ...votes, [id]: votes[id] + 1 });      //[id]: ... -->> the id in the brackets is a computed key
  }

  function add() {
    const newOne = { id: crypto.randomUUID(), name: text};
    setRestaurants([newOne, ...restaurants]);
    setVotes({ ...votes, [newOne.id]: 0 });
    setText("");
  }

  return (
    <Container>
      <Stack spacing={3} direction="column">
        <LeaderBanner leader={leader} />
        <Countdown />
        <form onSubmit={e => { e.preventDefault(); add(); }}>
          <p>You're suggesting: {text}</p>
          <TextField variant="standard" value={text} onChange={e => setText(e.target.value)} placeholder="Suggest a Restaurant" />
          <Button variant="text">Add</Button>
        </form>
        {restaurants.map(r => (<RestaurantCard key={r.id} name={r.name} count={votes[r.id]} onVote={() => vote(r.id)} />))}
      </Stack>
    </Container>
  )
}
