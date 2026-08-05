import { useContext } from "react";
import TaskContext from "../../contexts/TaskContext";
import "./ToDoList.css"
import trashcanIcon from "../../assets/trashcan-icon.png";

function ToDoList () {
    const tasks = useContext(TaskContext);

    function list(){
        const returnList = tasks.list.map((task) => {
            return(
                <li className="task" key={task.id}>
                    <p className="task-name">{task.name}</p>
                    <div className="right-div">
                        <p className="task-date">{task.date.toLocaleDateString("pt-BR", {timeZone: "UTC"})}</p>
                        <div className="check-remove">
                            <input className="check-button" type="checkbox" onChange={() => tasks.checkTask({id: task.id})} />
                            <button className="remove-task-button" onClick={() => tasks.removeTask({id: task.id})}>
                                <img className="trashcan-image" src={trashcanIcon} alt="Botão de remover tarefa" width={20}/>
                            </button>
                        </div>
                    </div>
                </li>
            )
        });

        return returnList;
    }

    return (
        <>
            {list()}
        </>
    )
}

export default ToDoList;