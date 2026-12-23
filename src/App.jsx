import { useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import RestaurantCard from './components/RestaurantCard'
import LeaderBanner from './components/Leaderbanner'
import './App.css'
import Countdown from './components/Countdown'

const starting = [
  { id: "ramen", name: "Ramen Road", emoji: "🍜" },
  { id: "pizza", name: "Pizza Palace", emoji: "🍕" },
  { id: "sushi", name: "Sushi Go", emoji: "🍣" },
  { id: "taco", name: "Taco Town", emoji: "🌮" },
  { id: "burger", name: "Burger Barn", emoji: "🍔" }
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
    document.title = "👑" + leader;
  }, [leader]);

  function vote(id) {
    setVotes({ ...votes, [id]: votes[id] + 1 });      //[id]: ... -->> the id in the brackets is a computed key
  }

  function add() {
    const newOne = { id: crypto.randomUUID(), name: text, emoji: "🍜" };
    setRestaurants([newOne, ...restaurants]);
    setVotes({ ...votes, [newOne.id]: 0 });
    setText("");
  }

  return (
    <div>
      <LeaderBanner leader={leader} />
      <Countdown />
      {restaurants.map(r => (<RestaurantCard key={r.id} name={r.name} emoji={r.emoji} count={votes[r.id]} onVote={() => vote(r.id)} />))}
      <form onSubmit={e => { e.preventDefault(); add(); }}>
        <input value={text} onChange={e => setText(e.target.value)} placeholder="Suggest a Restaurant" />
        <p>You're suggesting: {text}</p>
        <button>Add</button>
      </form>
    </div>
  )
}
