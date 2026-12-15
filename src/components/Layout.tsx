import type {JSX} from 'react'
import {TheNavigation} from "./TheNavigation.tsx";
import {Outlet} from "react-router";

export function Layout(): JSX.Element {
    return (
        <div className="App App-header">
            <header>
                <TheNavigation/>
            </header>
            <main className="content">
                <Outlet/>
            </main>
        </div>
    )
}