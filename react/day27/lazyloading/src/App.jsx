import { useState, lazy, Suspense } from "react";

import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

const Checkout = lazy(() => import("./pages/Checkout"));

function App() {

  const [showCheckout, setShowCheckout] = useState(false);

  return (
    <div>
      <Navbar />

      <ProductList />

      <Cart />

      <button onClick={() => setShowCheckout(true)}>
        Checkout
      </button>

      {showCheckout && (
        <Suspense fallback={<h2>Loading Checkout...</h2>}>
          <Checkout />
        </Suspense>
      )}

    </div>
  );
}

export default App;