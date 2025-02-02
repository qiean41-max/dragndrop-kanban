// Task.jsx

import { FaTrash } from "react-icons/fa";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from '@dnd-kit/utilities';

import { sanitizeInput } from "../../../shared/utils";
import { useDarkMode } from "../../../components/Layout/DarkModeContext";
import { useState } from "react";



const Task = (props) => {
    const {task, updateTasks, deleteTask} = props
    const { darkMode } = useDarkMode();

    const [editMode, setEditMode] = useState(false);

    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging
    } = useSortable({
        id: task.id,
        data: {
            type: 'Task',
            task
        },
        disabled: editMode
    })

    const style = {
            transform: CSS.Transform.toString(transform),
            transition,
          };
    
    if (isDragging) {
        return (
            <div className="
            text-white
            dark:text-gray-300
            p-2.5
            h-[120px]
            min-h-[120px]
            w-[340px]
            max-w[340px]
            border-2
            rounded-2xl
            mt-4
            flex
            items-center
            justify-between
            "
            style={{
                borderColor: darkMode ? '#e11d48' : task.color
            }}
            >
         
            </div>
        )
    }

    return(
        <article className="
            border-gray-200
            text-white
            font-semibold
            dark:border-gray-700
            dark:hover:border-rose-600
            dark:text-gray-300
            dark:font-normal
            p-2.5
            h-[120px]
            min-h-[120px]
            w-[340px]
            max-w[340px]
            border-2
            rounded-2xl
            cursor-grab
            mt-4
            flex
            items-center
            justify-between
            "
            ref={setNodeRef}
            style={{
                ...style,
                backgroundColor: darkMode ? '#202225' : task.color
            }}
            {...attributes}
            {...listeners}
            onClick={() => setEditMode(true)}
            aria-label={`Task: ${task.title}`}
        >
            <div>
                {!editMode && task.title}
                {editMode && (
                     <input className="
                     focus:border-gray-200
                     dark:focus:border-gray-400
                     border
                     rounded
                     outline-none
                     px-2
                     "
                     style={{
                        backgroundColor: darkMode ? '#202225' : task.color
                    }}
                     value={task.title}
                     maxLength={60}
                     onChange={e => {
                        const sanitizedValue = sanitizeInput(e.target.value);
                        console.log('sanitizedValue', sanitizedValue)
                        updateTasks(task.id, sanitizedValue)}
                     }
                     autoFocus
                     onBlur={() => setEditMode(false)}
                     onKeyDown={e => {
                         if (e.key !== 'Enter') return;
                         setEditMode(false)
                     }}
                     aria-label="Edit Task Title"
                 />

                )}
               
            </div>
        
        < FaTrash className="
            dark:text-white
            opacity-10
            hover:opacity-100
            hover:scale-110
            active:scale-105
            cursor-pointer
            "
            onClick={() => deleteTask(task.id)}
            aria-label="Delete Task"
        />
        </article>
        );
}

export default Task;

