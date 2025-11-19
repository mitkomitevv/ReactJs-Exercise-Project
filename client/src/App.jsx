import { Route, Routes } from "react-router"
import Footer from "./components/footer/Footer"
import Header from "./components/header/Header"
import Home from "./components/Home/home"
import Catalog from "./components/catalog/Catalog"
import Details from "./details/Details"
import DeleteConfirmModal from "./deleteConfirmModal/DeleteConfirmModal"
import GameCreate from "./components/game-create/GameCreate"

function App() {
    return (
        <>
            <Header />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/games" element={<Catalog />} />
                <Route path="/games/:_id/details" element={<Details />} />
                <Route path='/games/:_id/delete' element={<DeleteConfirmModal />} />
                <Route path='/games/create' element={<GameCreate />} />
            </Routes>

            <Footer />
        </>
    )
}

export default App
