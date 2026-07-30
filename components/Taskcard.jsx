export default function TaskCard({
    task,
    column,
    deleteTask,
    moveTask
}){

    return(

        <div className="card">

            <p>{task.text}</p>

            <button
            onClick={()=>deleteTask(task.id,column)}>
                Delete
            </button>

            {
                column==="todo" &&
                <button
                onClick={()=>moveTask(task,"todo","progress")}>
                    Move →
                </button>
            }

            {
                column==="progress" &&
                <>
                    <button
                    onClick={()=>moveTask(task,"progress","todo")}>
                        ← Back
                    </button>

                    <button
                    onClick={()=>moveTask(task,"progress","done")}>
                        Done →
                    </button>
                </>
            }

            {
                column==="done" &&
                <button
                onClick={()=>moveTask(task,"done","progress")}>
                    ← Undo
                </button>
            }

        </div>

    );

}