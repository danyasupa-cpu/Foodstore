export default function Card({ price, descr, name, image }) {
  return (
    <div>
      <img src={image}></img>
      <h2>{name}</h2>
      <p>{descr}</p>
      <div className="price">{price}</div>
      <button>Купить</button>
    </div>
  );
}
