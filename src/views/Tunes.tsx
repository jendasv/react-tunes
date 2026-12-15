// import React from "react";
import './Tunes.scss'
import {useState} from "react";
import {TunesSearchForm} from "../components/tunes/TunesSearchForm.tsx";
import {TunesList} from "../components/tunes/TunesList.tsx";
import {type  Song, type SongFromITunes} from "../types/";
import axios from 'axios'


export const Tunes: React.FC = () => {
    const url: string = `https://itunes.apple.com/search?term=%QUERY%&entity=%ENTITY%&limit=%LIMIT%`;
    const entity: string = 'song';
    const limit: number = 5;

    const [songsSet, setSongs] = useState<Song[]>([])
    const [isOpen, setIsOpen] = useState(false)

    const handleSearch = (data: string) => {
        setSongs([])
        setIsOpen(false)
        let searchUrl = url
            .replace('%QUERY%', encodeURI(data))
            .replace('%ENTITY%', entity)
            .replace('%LIMIT%', limit.toString())
            .replace('/\s/g', '')
        axios
            .get(searchUrl)
            .then(response => {
                let iTunesSongs: Song[] = response.data.results
                    .map((song: SongFromITunes) => {
                        return extractData(song)
                    })
                setSongs(iTunesSongs)
                setIsOpen(true)
            })
    }

    const extractData = ({
                             trackId: id,
                             artistName: artist,
                             previewUrl: audioFile,
                             artworkUrl100: artwork,
                             trackName: title,
                             collectionName: album
                         }: SongFromITunes): Song => {
        return {id, artist, audioFile, artwork, title, album}
    }

    return (
        <article className="tunes">
            <h1>Tunes</h1>
            <TunesSearchForm onSearch={handleSearch}/>
            <TunesList songs={songsSet} isOpen={isOpen}/>
        </article>
    )
}