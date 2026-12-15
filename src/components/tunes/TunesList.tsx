import type {JSX} from 'react'
import './TunesList.scss'
import {type Song} from "../../types/";
import {TunesSong} from "./TunesSong";
import {AnimatePresence, motion} from "motion/react";

const container = {
    hidden: {opacity: 1, transition: {staggerChildren: 0.05}},
    visible: {opacity: 1, transition: {staggerChildren: 0.05}},
}

const item = {
    hidden: {opacity: 0, scale: 0.75, transition: {duration: 0.3}},
    visible: {opacity: 1, scale: 1, transition: {duration: 0.3}},
}

interface Props {
    songs: Song[]
}


export function TunesList(props: Props): JSX.Element {
    const {songs} = props

    return (
        <div>
            <AnimatePresence mode={"wait"}>
                <motion.ul
                    key={songs.map((s: Song) => s.id).join("-")}
                    className="tunes-list"
                    variants={container}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                >
                    {songs.map((song: Song) => (
                        <motion.li
                            key={song.id}
                            variants={item}
                        >
                            <TunesSong song={song}/>
                        </motion.li>
                    ))}
                </motion.ul>
            </AnimatePresence>
        </div>
    )
}