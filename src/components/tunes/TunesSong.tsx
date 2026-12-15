import './TunesSong.scss'
import type {Song} from "../../types";
import {useMemo, useEffect} from "react";

interface Props {
    song: Song
}

export function TunesSong(props: Props) {
    const {song} = props

    const songify = useMemo( //caching
        () => (song: Song): string => {
            const title = song.artist + ' - ' + song.title
            return shorten(title)
        },
        [song.artist, song.title]
    )

    //side effect
    useEffect( //spouští při vykreslení / překreslení do stránky
        ()=> {
            // console.log('Song changed')
        },
        [] //prázdné pole - spustí jen jednou
    )

    const shorten = (str: string, maxLength: number = 80): string => {
        return str.length > maxLength ? str.substring(0, maxLength) + '...' : str
    }

    return (
        <article className="song">
            <div className="inside">
                <h2>{songify(song)}</h2>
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