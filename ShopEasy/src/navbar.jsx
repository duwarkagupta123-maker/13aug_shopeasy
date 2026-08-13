import './navbar.css'
export function Navbar() {
    const menuitems = ["Home","Products","About","Contact","MY HOME"];
    return (
        <nav className='navbar'>
            <h3>ShopEasy</h3>
            <ul className="links">
                {
                    menuitems.map(item => (<li key={item}>{item}</li>))
                }
            </ul>
            <button>Login</button>
        </nav>
    )
}