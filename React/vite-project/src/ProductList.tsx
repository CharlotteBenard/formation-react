import type { Product } from "./App";
import ProductCard from "./ProductCard";

type ProductListProps = {
    products: Product[];
};

export function ProductList({ products }: ProductListProps) {
    if(products.length == 0) return <p>Aucun produit à afficher</p>
    return ( products.map(product => 
 <><ProductCard key={product.id} product={product} /><br/></> )
  );
}