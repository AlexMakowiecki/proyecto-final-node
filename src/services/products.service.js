const products = [
  { id: "a1", name: "Teclado", price: 40000, category: "perifericos" },
  { id: "b2", name: "Mouse", price: 15000, category: "perifericos" },
  { id: "c3", name: "Monitor", price: 180000, category: "pantallas" },
];

export const getAllProducts = async () => {
  return products;
};

export const getProductById = async (id) => {
  return products.find((product) => (product.id === id))
};

export const createProduct = async ({ name, price, category }) => {
  const newProduct = { id: String(Date.now()), name, price, category };
  products.push(newProduct);
  return newProduct;
};

export const deleteProduct = async (id) => {
  const index = products.findIndex((product) => product.id === id);
  products.splice(index, 1);
};
