import { formatPrice, useTheme, type Product } from "./App.tsx";

type ProductCardProps = {
    product: Product;
};

function ProductCard({product}: ProductCardProps) {
    const {theme} = useTheme();
   return <>
  <div style={{color: theme == 'light' ? 'red': 'green'}}>
        <p><label>Nom : <span>{product.name}</span></label></p>
        <p><label>Prix : <span>{formatPrice(product)}</span></label></p>
        <p><label>Stock : <span>{product.stock}</span></label></p>
        </div>
    </>;
}

export default ProductCard;