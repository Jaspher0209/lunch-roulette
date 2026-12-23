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
    <div className="card">
      <span className="emoji">{emoji}</span>
      <h3>{name}</h3>
      <a href="#menu">🧾 Menu</a>
      <p>{count == 0 ? "No Votes yet" : " Votes: " + count}</p>
      {count >= 3 && <span className="hot"> 🔥Popular</span>}
      <button onClick={onVote}>Vote</button>
    </div>
  );
} 