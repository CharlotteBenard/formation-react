import { createContext, useContext, useState } from 'react';
import './App.css';
import { ProductList } from './ProductList';
import { SearchBar } from './SearchBar';

export type Product = {
  id: string;
  name: string;
  price: number;
  barcode: string;
  stock: number;
};

export function formatPrice(product: Product): string {
  return Intl.NumberFormat('fr-FR', {style: 'currency', currency: 'EUR' }).format(product.price);
}

const PRODUCTS: Product[] = [
  { id: '1', name: 'Doliprane', price: 12.90, barcode: '1234567890123', stock: 5 },
  { id: '2', name: 'Ibuprofène', price: 19.99, barcode: '2345678901234', stock: 10 },
  { id: '3', name: 'Spasfon', price: 5.49, barcode: '3456789012345', stock: 0 },
  { id: '4', name: 'Fervex', price: 10.20, barcode: '5678910111213', stock: 2 },
];

type Theme = 'light' | 'dark';

type ThemeContextType = {
  theme: Theme;
  toggle(): void
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

type ThemeProviderProps = {
  children?: React.ReactNode;
}

export function ThemeProvider({children}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>('light');
  return (
    <ThemeContext.Provider value={{theme, toggle: () => setTheme((t) => t == "light" ? "dark" : "light")}}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if(context == null) throw 'context is required'
  return context;
}

function App() {
  const [filteredProducts, setProducts] = useState(PRODUCTS);
  const {toggle} = useTheme();

  function filterProducts(searchText: string) {
    setProducts(PRODUCTS.filter((product) => product.name.toLowerCase().includes(searchText.toLowerCase())));
  }

  return <>
     <strong><h2>Produits : </h2></strong>
   <br/>
   <SearchBar onChange={filterProducts}/>
   <br/>
    <ProductList products = {filteredProducts}/>
    <button onClick={toggle}>Toggle theme</button>
  </>;
}

export default App
