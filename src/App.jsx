import { useState } from 'react';
import AddForm from './components/AddForm';
import ShoppingList from './components/ShoppingList';

export default function App() {
  const [shoppingList, setShoppingList] = useState([]);
  const [shoppingItem, setShoppingItem] = useState({ name: "", quantity: "", notat: "" });

  return (
    <div className="App">
      <h1>Min Handleliste</h1>
      <AddForm shoppingItem={shoppingItem} setShoppingItem={setShoppingItem} setShoppingList={setShoppingList} />
      <ShoppingList shoppingItems={shoppingList} setShoppingList={setShoppingList} />
    </div>
  );
}
