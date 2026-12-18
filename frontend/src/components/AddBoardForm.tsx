import { useState } from "react"
import type { NewBoardProps} from "../types"

// export interface NewBoard{
//     name: string;
//     creator: string;
//     dueDate: string;
//     urgent: boolean;
//     tasks: string[];
// } 


export const AddBoardForm = ({setBoards, boards}: NewBoardProps)=> {

    const [name, setName] = useState('')
    const [creator, setCreator] = useState('')
    const [dueDate, setDueDate] = useState('')
    const [urgent, setUrgent] = useState(false)

    const boardCreation = (e: React.SyntheticEvent) => {
        e.preventDefault()

        const boardToAdd = {
            name: name,
            creator: creator,
            dueDate: dueDate,
            urgent: urgent,
            id: "123"
        }

        const newBoards = [boardToAdd, ...boards]

        setBoards(newBoards)
        setName('')
        setCreator('')
        setDueDate('')
        setUrgent(false)


    }


    return (
        <div>
            <form onSubmit={boardCreation}>
                <label>Name: </label>
                <input value={name} onChange={(e) => setName(e.target.value)} />

                <label>Creator: </label>
                <input value={creator} onChange={(e) => setCreator(e.target.value)} />

                <label>Date Due: </label>
                <input value={dueDate} onChange={(e) => setDueDate(e.target.value)} />


                <label>Urgent: </label>

                <input type="radio" id="urgentTrue" name="urgentButton" value="true" required onChange={() => setUrgent(true)} />
                <label htmlFor="urgentTrue">true</label>

                <input type="radio" id="urgentFalse" name="urgentButton" value="false" onChange={() => setUrgent(false)} />
                <label htmlFor="urgentFalse">false</label>

                <button type="submit">Submit</button>

            </form>
        </div >
    )
}
