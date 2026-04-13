import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './Layout'
import Accueil from './pages/Accueil'
import Projets from './pages/Projets'
import Contact from './pages/Contact'
import ProjectDetail from './pages/ProjetDetail'
function App() {
    return(

        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Layout />} >
                   <Route index element={<Accueil pseudo="Miss Smart"/>} />
                    <Route path='projets' element={<Projets />} />
                    <Route path='Contact' element={<Contact />} /> 
                    <Route path='projets/:id' element={<ProjectDetail />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App