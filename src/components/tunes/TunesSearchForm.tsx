import {ChangeEvent, FormEvent, useRef} from 'react'
import "./TunesSearchForm.scss"
import {debounce} from 'lodash-es'

interface Props {
    onSearch: (data: string) => void
}

export function TunesSearchForm(props: Props)  {
    const searchInout = useRef<HTMLInputElement | null>(null)
    const handleInput = debounce((e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        searchForMusic()
    }, 500)

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        searchForMusic()
    }

    const searchForMusic = () => {
        let searchString = searchInout.current?.value
        if (searchString) {
            props.onSearch(searchString)
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                autoFocus
                ref={searchInout}
                className={'search'}
                type="text"
                onChange={handleInput}
            />
        </form>
    )
}