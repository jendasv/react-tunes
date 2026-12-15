import {NavLink} from "react-router";
// import './TheNavigation.scss'
import styles from './TheNavigation.module.scss'

let activeStyle = ({ isActive }) =>
    isActive ? styles.active : ''


export function TheNavigation() {
    return (
        /*<nav className={'navigation'}>*/
        <nav className={styles.navigation}>
            <NavLink className={activeStyle} to="/">Home</NavLink>
            <NavLink className={activeStyle} to="/tunes">Tunes</NavLink>
            <NavLink className={activeStyle} to="/about">About</NavLink>
        </nav>
    );
}