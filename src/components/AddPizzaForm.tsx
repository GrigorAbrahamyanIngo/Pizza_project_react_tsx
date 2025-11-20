import React, {ChangeEvent, FC, FormEvent, useState} from 'react';
import './style.css';

type  Pizza = {
  id: number,
  title: string,
  price: number,
  img: string,
}

interface AddPizzaFormProps {
  addPizza: (newPizza: Pizza) => void;
}
interface NewPizzaForm {title: string, price: string, img: string}

const initState: NewPizzaForm = {
  title: '',
  price: '',
  img: ''
}

const AddPizzaForm: FC<AddPizzaFormProps> = ({addPizza}) => {
  const [newPizza, setNewPizza] = useState<NewPizzaForm>(initState);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {

    const {name, value} = e.target;
    setNewPizza({
      ...newPizza,
      [name]: value,
    })
  }
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const {title, price, img} = newPizza;
    if(title && price && img){
      addPizza({
        title,
        img,
        price: Number(price),
        id: Date.now()
      });
      setNewPizza(initState);
    }

  }


  return (
    <form onSubmit={handleSubmit}>
      <input name='title' type='text' placeholder='Title' onChange={handleChange} value={newPizza.title} />
      <input name='price' type='text' placeholder='Price' onChange={handleChange} value={newPizza.price} />
      <input name='img' type='text' placeholder='Imege' onChange={handleChange} value={newPizza.img} />
      <button type='submit' >+ Submit</button>
    </form>
  )
}

export default AddPizzaForm;