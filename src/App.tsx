import React, {FC, useState} from 'react';
import './App.css';
import AddPizzaForm from "./components/AddPizzaForm";
import DisplayPizza from "./components/DisplayPizza";
import SinglePizza from "./components/SinglePizza";


type  Pizza = {
  id: number,
  title: string,
  price: number,
  img: string,
}

const  App: FC  = ()=>  {

  const [pizzasList, setPizzasList] = useState<Pizza[]>([]);

  const addPizza = (newPizza: Pizza) => {
    setPizzasList([...pizzasList, newPizza]);
  }

  console.log(pizzasList)

  return (
    <div className="App">
      <div className='wrapper'>
        <span className='heading'> Our Pizzas</span>
        <AddPizzaForm  addPizza={addPizza} />
        <DisplayPizza  pizzasList={pizzasList}/>
      </div>
    </div>
  );
}

export default App;
