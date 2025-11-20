import React, {FC} from "react";
import SinglePizza from "./SinglePizza";

type  Pizza = {
  id: number,
  title: string,
  price: number,
  img: string,
}
type  DisplayPizzaProps = {
  pizzasList: Pizza[],
}

const DisplayPizza: FC<DisplayPizzaProps> = ({pizzasList}) => {
  return (
    <div>
      {pizzasList.map((pizza: Pizza) => {
        return (
         <SinglePizza  key={pizza.id} pizza={pizza} />
        )
      })}
    </div>
  )
}

export default DisplayPizza;