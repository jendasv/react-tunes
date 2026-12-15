import {useState} from 'react'
import './App.scss'
import {Route, Routes} from "react-router";
import {Layout} from "./components/Layout.tsx";
import {Home} from "./views/Home.tsx";
import {Tunes} from "./views/Tunes.tsx";
import {About} from "./views/About.tsx";


function App() {
    const [count, setCount] = useState(0)

    return (
        <>
            <Routes>
                <Route path="/" element={<Layout/>}>
                    <Route index element={<Home/>} />
                    <Route path="/tunes" element={<Tunes/>} />
                    <Route path="/about" element={<About/>} />
                </Route>
            </Routes>
        </>

    )
}

export default App
