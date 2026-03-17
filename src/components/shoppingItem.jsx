export default function ShoppingItem({ name, quantity, id, setShoppingList }) {
  const handleClick = () => {
    setShoppingList((prev) => prev.filter(item => item.id !== id));
    console.log(id);
  };

  





  return (
<article className="ShoppingItem">
  <p className="quantity-controls">
    <input type="checkbox" name="" id="" />
    <h3>{name}</h3>
    <input 
      name="quantity"
      type="number" 
      value={Number(quantity || 1)} /*denne henter veriene fra forrige knapp til legg til og tar med verdien lenger ned*/


      onChange={(e) => {
        const newQuantity = Number(e.target.value) || 1;
        setShoppingList(prev =>
          prev.map(item =>
            item.id === id
              ? { ...item, quantity: newQuantity }
              : item
          )
        );
      }}

      min="1"
      className="quantity"
    />
  </p>
 
</article>

  );
}


/*<button onClick={handleClick}>Fjern vare</button>*/