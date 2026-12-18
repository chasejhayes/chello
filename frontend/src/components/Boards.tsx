import type { Board } from "../types"



export const Boards = ({boards}: {boards: Board[]}) => {

  return (
      <div id="board_display">
        <ul id="board_cards">
          {boards.map((boards) =>
          <li id="board_item" key={boards.id}>
            <p className="title">{boards.name}</p>
            <p>Created by:{boards.creator}</p>
            <p>Due:{boards.dueDate}</p>
            <p>{boards.urgent}</p>
            <div>{boards.tasks ?
            <ul>{boards.tasks.map(task => <li key={task}>{task}</li> )}</ul> : null }</div>
            </li>)}
        </ul>
      </div>

  )
}
