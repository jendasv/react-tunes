import './Home.scss'
import logo from '../assets/logo.svg';
import {type JSX, useState} from "react";

export function Home(): JSX.Element {
    const [title] = useState('React, wheel!!')

    return (
        <div className="home">
            <img className={'logo'} alt="logo" src={logo}/>

            <h1>{title}</h1>

            <p>
                Hot singles in your area. <br/>
                Hotter angular in your&nbsp;
                <a
                    href="https://angular.io/docs"
                    target="_blank"
                    rel="noopener noreferrer"
                >documentation</a
                >.
            </p>
        </div>
    )
}