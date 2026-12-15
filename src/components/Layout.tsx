import {TheNavigation} from "./TheNavigation.tsx";
import {Link, Outlet} from "react-router";
import logo from "../assets/logo.svg";

export function Layout() {
    return (
        <div className="App App-header">
            <header>
                <TheNavigation/>
            </header>
            <main className="content">
                <Outlet/>
            </main>
            {/*<footer>*/}
            {/*    <Link to="/"><img src={logo} className="App-logo" alt="logo"/></Link>*/}
            {/*</footer>*/}
        </div>
    )
}