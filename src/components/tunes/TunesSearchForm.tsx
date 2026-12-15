import {type ChangeEvent, type FormEvent, type JSX, useRef} from 'react'
import "./TunesSearchForm.scss"
import {debounce} from 'lodash-es'

interface Props {
    onSearch: (data: string) => void
}

export function TunesSearchForm(props: Props): JSX.Element {
    const searchInout = useRef<HTMLInputElement | null>(null)
    const handleInput = debounce((searchString: string): void => {
        searchForMusic(searchString)
    }, 500)

    const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault()
        searchForMusic(searchInout.current?.value)
    }

    const searchForMusic = (searchString?: string): void => {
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
                onChange={(e: ChangeEvent<HTMLInputElement>) => handleInput(e.target.value)}
            />
        </form>
    )
}