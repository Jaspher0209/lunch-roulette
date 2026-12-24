import { Grid, Button, Stack, Link } from '@mui/material';
import { Container } from '@mui/system';
import { useState } from "react"

export default function RestaurantCard({ name, emoji, count, onVote }) {
  // ------using useState() instead------
  // let count = 0;
  // function vote(){
  //   count = count + 1;
  //   console.log(count);
  // }

  // ------cards dont keep the count around anymore --> lifting them up to the parent (App)------
  // const [count, setCount] = useState(0);        // inside useState() --> [currentValue: 0, function: setCount()] 
  //                                               // Hooks like useState() should always get on the top of a component / never inside an if() e.g.
  // function vote() {
  //   setCount(count + 1);
  // }

  return (
    <Grid container spacing={0} direction="row" sx={{ justifyContent: "center", alignItems: "center", }}>
      <Grid size={3} spacing={0.5}>
        <Link href="#menu" underline="none">
          <h3><span className="emoji">{emoji}</span> {name}</h3>
        </Link>
      </Grid>
      <Grid size={2}>
        <Stack direction="column" spacing={0.5}>
          <Button variant="text" size="small" onClick={onVote}>Vote</Button>
          <p>{count == 0 ? "No Votes yet" : " Votes: " + count}</p>
        </Stack>
      </Grid>
      <Grid size={2}>
          {count >= 3 && <span className="hot"> 🔥Popular</span>}
      </Grid>
    </Grid>


    // <div className="card">
    //   <h3>{name}</h3>
    //   <span className="emoji">{emoji}</span>
    //   <a href="#menu">🧾 Menu</a>
    //   <p>{count == 0 ? "No Votes yet" : " Votes: " + count}</p>
    //   {count >= 3 && <span className="hot"> 🔥Popular</span>}
    //   <button onClick={onVote}>Vote</button>
    // </div>
  );
} 