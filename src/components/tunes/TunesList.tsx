import './TunesList.scss'
import {type Song} from "../../types/";
import {TunesSong} from "./TunesSong";
import {AnimatePresence, motion, stagger} from "motion/react";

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
    isOpen: boolean
}


export function TunesList(props: Song) {
    const {songs, isOpen} = props

    const features = ['a', 'b', 'c', 'd', 'e']

    return (

        // <ul
        //     className={'tunes-list'}
        // >
        //     <AnimatePresence>
        //         {songs.map((song, i) => (
        //             <motion.li
        //                 key={song.id}
        //                 initial={{ opacity: 0, scale: 0.75 }}
        //                 animate={{ opacity: 1, scale: 1 }}
        //                 exit={{ opacity: 0, scale: 0.75 }}
        //                 transition={{ duration: 0.3, delay: i * 0.05, ease: 'easeInOut'}}
        //             >
        //                 <TunesSong song={song}/>
        //             </motion.li>
        //         ))}
        //     </AnimatePresence>
        // </ul>


        // <AnimatePresence>
        //         //     <motion.ul
        //         //         className="tunes-list"
        //         //         variants={listVariants}
        //         //         animate={isOpen ? 'open' : 'closed'}
        //         //     >
        //         //         <AnimatePresence>
        //         //         {songs.map((song, i) => (
        //         //             <motion.li
        //         //                 key={song.id}
        //         //                 initial={'closed'}
        //         //                 animate={'open'}
        //         //                 exit={'closed'}
        //         //                 variants={setItemVariants(i)}
        //         //             >
        //         //                 <TunesSong song={song}/>
        //         //             </motion.li>
        //         //         ))}
        //         //         </AnimatePresence>
        //         //     </motion.ul>
        //         // </AnimatePresence>
        <div>
            <AnimatePresence mode={"wait"}>
                <motion.ul
                    key={songs.map(s => s.id).join("-")}
                    className="tunes-list"
                    variants={container}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                >
                    {songs.map((song, i) => (
                        <motion.li
                            key={song.id}
                            variants={item}
                        >
                            <TunesSong song={song}/>
                        </motion.li>
                    ))}
                </motion.ul>
            </AnimatePresence>
            {/*<motion.ul
                variants={container}
                initial="hidden"
                animate="visible"
            >
                {features.map((feature, i) => {
                    return (
                        <motion.li
                            key={i}
                            variants={item}
                        >
                            {feature}
                        </motion.li>)
                })}
            </motion.ul>*/}
        </div>


    )
}