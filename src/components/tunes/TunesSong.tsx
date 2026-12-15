import './TunesSong.scss'
import type {Song} from "../../types";
import {type JSX, useMemo, useEffect} from "react";

interface Props {
    song: Song
}

const shorten = (str: string, maxLength: number = 80): string => {
    return str.length > maxLength ? str.substring(0, maxLength) + '...' : str
}

export function TunesSong(props: Props): JSX.Element {
    const {song} = props

    const songTitle = useMemo( //caching
        () => shorten(song.artist + ' - ' + song.title),
        [song.artist, song.title]
    )

    //side effect
    useEffect( //runs on render / re-render to the page
        ()=> {},
        [] //empty array - runs only once
    )

    return (
        <article className="song">
            <div className="inside">
                <h2>{songTitle}</h2>
                <div className="player">
                    {song.artwork && (<img src={song.artwork} alt="Album art"/>)}
                    <audio controls src={song.audioFile}/>
                </div>
            </div>
            <footer className="meta">
                {song.album}
            </footer>
        </article>
    )
}