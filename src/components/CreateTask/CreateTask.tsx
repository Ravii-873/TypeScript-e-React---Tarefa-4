import React from "react";
import { useContext, useRef } from "react";
import TaskContext from "../../contexts/TaskContext";
import "./CreateTask.css"

function CreateTask () {
    const tasks = useContext(TaskContext);

    const nameInputRef = useRef<HTMLInputElement>(null);
    const dateInputRef = useRef<HTMLInputElement>(null);

    function addInputsTask(event: React.SubmitEvent<HTMLFormElement>){
        event.preventDefault();

        const nameHTML = nameInputRef.current;
        const date = dateInputRef.current?.valueAsDate;
        // Validation
        if(!nameHTML || !date || nameHTML.value === ""){
            alert("Insira valores válidos para criação de tarefa!");
            return;
        }else{
            // Name has to be string (nameHTML could be null)
            const name = nameHTML.value;
            tasks.addTask({name, date});
            // Resets input's fields
            if(nameInputRef.current)
                nameInputRef.current.value = "";
            if(dateInputRef.current)
                dateInputRef.current.valueAsDate = null;
        }
    }


    function create(){
        return(
            <form id="form" onSubmit={addInputsTask}>
                <input ref={nameInputRef} className="input" id="name" name="name" type="text" maxLength={60} placeholder="O que você precisa agendar hoje?" />
                <input ref={dateInputRef} className="input" id="date" name="date" type="date"/>
                <button className="submit-btn" id="create" type="submit">Create</button>
            </form>
        )
    }

    return (
        <>
            {create()}
        </>
    )
}

export default CreateTask;