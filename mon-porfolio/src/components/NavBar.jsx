import { Link, NavLink } from 'react-router-dom'

const liens = [
    {to: '/', label: 'Accueil', end: true},
    {to: '/projets', label: 'Projets',},
    {to: '/contact', label: 'Contact',},
]

const activeClass = "text-white font-semibold border-b-2 border-pink-400 pb-1";
const inactiveClass = "text-gray-400 hover:text-white transition-colors";

function Navbar() {
    return (
        <nav className="flex justify-between items-center px-8 py-4 bg-gray-900 text-white">
            <Link to="/" className='text-xl font-bold'>Mon porfolio</Link>
            <ul className='flex gab-6 list-none'>
                {liens.map(({to, label, end}) =>
                    <li key={to}>
                        <NavLink to={to} end={end}
                             className={({ isActive }) => isActive ? activeClass : inactiveClass}
                        >
                            &nbsp;&nbsp;{label}  |   
                        </NavLink>
                    </li>
                )}
            </ul>
        </nav>
    )
}

export default Navbar