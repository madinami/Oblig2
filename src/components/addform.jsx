import "../style/form.css"

export default function AddForm({ shoppingItem, setShoppingItem, setShoppingList }) {
  // Funksjon som kjøres hver gang brukeren skriver i input eller textarea
  const handleChange = (e) => {
    const { name, value } = e.target;
    setShoppingItem((prev) => ({ ...prev, [name]: value })); // Oppdaterer shoppingItem-staten
  };

  const handleClick = (e) => {
    e.preventDefault();
    const uniqId = crypto.randomUUID();
    setShoppingList((prev) => [...prev, { id: uniqId, ...shoppingItem }]);
    console.log(shoppingItem);
    setShoppingItem({ name: "", quantity: "", notat: "" }); 
  };

  return (
    <form className="AddForm" onSubmit={handleClick}>
      <label htmlFor="item">Varenavn:</label>
      <input
        name="name"
        type="text"
        id="item"
        placeholder="F.eks egg"
        value={shoppingItem.name || ""}
        onChange={handleChange}
      />

      <label htmlFor="itemQuantity">Antall:</label>
      <input
        name="quantity"
        type="number"
        id="itemQuantity"
        placeholder="F.eks: 3"
        value={shoppingItem.quantity || ""}
        onChange={handleChange}
      />

      <button type="submit">Legg til varen</button>
    </form>
  );
}
