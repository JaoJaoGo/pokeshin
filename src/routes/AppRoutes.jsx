import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import CharacterDetails from '../pages/CharacterDetails';
import NotFound from '../pages/NotFound';

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/characters/:id" element={<CharacterDetails />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}