import ShoppingItem from "./ShoppingItem";

export default function ShoppingList({ shoppingItems, setShoppingList }) {
  return (
    <section className="flex-r">
      {shoppingItems.map((item) => (
        <ShoppingItem
          key={item.id}
          name={item.name}
          quantity={item.quantity}
          id={item.id}
          setShoppingList={setShoppingList}
        />
      ))}
    </section>
  );
}



