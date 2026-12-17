import { products } from "./data/products.js";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import ProductCard from "./components/ProductCard.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <section className="page-intro">
          <h1>New in</h1>
          <p>Bold colors, relaxed fits and a semicolon on everything.</p>
        </section>
        <section className="product-grid">
          {/* map() instead of for...of: map returns a new list that JSX can render */}
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              category={product.category}
              price={product.price}
              image={product.image}
              stock={product.stock}
            />
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
