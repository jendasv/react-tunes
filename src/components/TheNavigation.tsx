import type {JSX} from 'react'
import {NavLink} from "react-router";
// import './TheNavigation.scss'
import styles from './TheNavigation.module.scss'

const activeStyle = ({ isActive }: { isActive: boolean }): string =>
    isActive ? styles.active : ''


export function TheNavigation(): JSX.Element {
    return (
        /*<nav className={'navigation'}>*/
        <nav className={styles.navigation}>
            <NavLink className={activeStyle} to="/">Home</NavLink>
            <NavLink className={activeStyle} to="/tunes">Tunes</NavLink>
            <NavLink className={activeStyle} to="/about">About</NavLink>
        </nav>
    );
}