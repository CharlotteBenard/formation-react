
type SearchBarProps = {
    onChange: Function
}

export function SearchBar({onChange}: SearchBarProps) {
    return (
<input  placeholder='Rechercher un produit' onChange={(e) => onChange(e.target.value)}></input>
    );
}