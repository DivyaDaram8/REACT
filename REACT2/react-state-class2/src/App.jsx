import LudoBoard from './LudoBoard';
import './App.css'
import TodoList from './TodoList';
import Lottery from './Lottery';
import TicketNum from './TicketNum';
import Ticket from './Ticket';
import { sum } from "./helper";

function App() {

  let winCondition = (ticket) =>{
    //  return sum(ticket) === 15
     return ticket.every((num) => num === ticket[0]);
  }

  return (
    <>
      {/* <LudoBoard /> */}
      {/* <TodoList /> */}
      {/* <Lottery /> */}
      {/* <TicketNum num={5}/>
      <TicketNum num={4}/>
      <TicketNum num={3}/> */}
      {/* <Ticket ticket={[0,1,2]} />
      <Ticket ticket={[5,6,4,4,6,7]} /> */}
      <Lottery n={3} winCondition = {winCondition}/>
    </>
  );
}

export default App
