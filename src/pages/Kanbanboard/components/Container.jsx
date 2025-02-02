// Container.jsx

import { IoIosAdd } from "react-icons/io";
import { FaTrash } from "react-icons/fa";
import { IoIosColorPalette } from "react-icons/io";


import { SortableContext, useSortable } from "@dnd-kit/sortable";
import { CSS } from '@dnd-kit/utilities';

import { TwitterPicker } from "react-color";


import { useDarkMode } from "../../../components/Layout/DarkModeContext";
import Task from "./Task";
import { sanitizeInput } from "../../../shared/utils";
import { useMemo, useState } from "react";



const Container = (props) => {
    const { container, updateContainer, updateContainerColor, deleteContainer, tasks, addTask, updateTasks, deleteTask } = props
    const { darkMode } = useDarkMode();

    const taskId = useMemo(() => tasks.map((task) => task.id))
    const [editMode, setEditMode] = useState(false)
    const [showColorPicker, setShowColorPicker] = useState(false)

    const pickerColors =  [
        '#bf360c', '#e65100', '#004d40', '#006064',
        '#1769aa', '#303f9f', '#616161', '#d32f2f', '#c2185b',
        '#9900EF'
        ]

    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging
    } = useSortable({
        id: container.id,
        data: {
            type: 'Container',
            container
        },
        disabled: editMode || showColorPicker
       
    })

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
      };

    if (isDragging) {
        return (
            <article className="
            dark:bg-secondary-dark
            w-[450px]
            h-[650px]
            rounded-xl
            border-4
            dark:border-2
            flex
            flex-col
            "
            ref={setNodeRef}
            style={{
                ...style,
                borderColor: darkMode ? '#f43f5e' : container.color
            }}
        >
        </article>

        )
    }

    return (
        <section className="
            relative
            "
        >
            {showColorPicker && (
                  <div className="
                    absolute
                    top-16
                    -right-16

                    "
                    style={{transform:"scale(0.8)"}}
                   >
                      <TwitterPicker 
                      triangle="hide"
                      colors={pickerColors}
                      onChangeComplete={(color) => {
                        console.log('color', color.hex)
                        updateContainerColor(container.id, color.hex);
                        setShowColorPicker(false)
                      }}
                      />
                  </div>
            )}
        <article className="
            bg-white
            dark:bg-secondary-dark
            w-[450px]
            h-[650px]
            rounded-xl
            border-4
            border-gray-300
            dark:border-gray-600
            flex
            flex-col
            "
            ref={setNodeRef}
            style={style}
            aria-label={`Container: ${container.title}`}
        >
             {/* Header */}
            <header className="
                h-[70px]
                rounded-md
                p-3
                cursor-grab
                flex
                justify-between
                items-center
                "
                style={{backgroundColor: darkMode ? '#202225' : container.color}}
                {...attributes}
                {...listeners}
                onClick={() => 
                    setEditMode(true)}
            
            >
                {/* Title */}
                <div className="
                    flex
                    items-center
                    justify-center
                    text-white
                    dark:text-gray-300
                    font-semibold
                    px-2
                    py-1
                    text-md
                    rounded-full
                    cursor-text
                    "
                >
                    <div>
                        {!editMode && container.title}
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
                                backgroundColor: darkMode ? '#202225' : container.color
                            }}
                              value={container.title}
                              maxLength={20}
                              onChange={(e) => {
                                const sanitizedValue = sanitizeInput(e.target.value);
                                console.log('sanitizedValue', sanitizedValue)
                                updateContainer(container.id, sanitizedValue)}
                              }
                              autoFocus 
                              onBlur={() => setEditMode(false)}
                              onKeyDown={e => {
                                  if (e.key !== 'Enter') return;
                                  setEditMode(false)
                              }}
                          />
                        )}
                </div>
                </div>
                {/*Header Icons */}
                {!darkMode && (
                    <div className="
                    w-[100px]
                    h-[90%]
                    flex
                    flex-row
                    items-center
                    justify-between
                    pl-8
                    "
                >
                    <ColorIcon onClick={() => setShowColorPicker(!showColorPicker)}/>
                    <TrashIcon onClick={() => deleteContainer(container.id)} />
                </div>
                )}
                {darkMode && (
                    <TrashIcon onClick={() => deleteContainer(container.id)} />
                )} 
            </header>
            {/* Content */}
            <div className="
                flex-1
                flex
                flex-col
                items-center
                overflow-y-auto
                scrollbar-thin
                scrollbar-thumb-gray-200
                scrollbar-track-gray-50
                dark:scrollbar-thumb-secondary-dark
                dark:scrollbar-track-primary-dark
                "
            >
                <SortableContext items={taskId}>
                {tasks.map((task) => (
                    <Task
                    key={task.id}
                    task={task}
                    updateTasks={updateTasks}
                    deleteTask={deleteTask}
                    />
                    )
                )}
                </SortableContext>    
            </div>
            {/* Footer */}
            <footer className="
                h-[30px]
                rounded-md
                items-center
                mt-2
                flex
                justify-center
                "
                style={{backgroundColor: darkMode ? '#202225' : container.color}}
            >
                {/* Button */}
                <button className="
                    text-white
                    h-[70%]
                    rounded-full
                    shadow-lg
                    border-1
                    pr-2
                    items-center
                    hover:scale-110
                    hover:shadow-2xl
                    active:scale-100
                    flex
                    flex-row
                    "
                    onClick={() => addTask(container.id)}
                >
                    <IoIosAdd className="text-2xl" />
                    <p className="font-medium"> Add Task </p>
                </button>
               

            </footer>
        </article>
        </section>
    );
}

export default Container;


const TrashIcon = ({ onClick }) => {
    return (
        <FaTrash className="
            text-white
            opacity-10
            hover:opacity-100
            hover:scale-110
            active:scale-105
            cursor-pointer
            "
            onClick={(e) => {
                e.stopPropagation(); // Verhindert die Weiterleitung des Klicks
                if (typeof onClick === "function") {
                    onClick(); // Führt die Funktion aus, wenn sie definiert ist
                } else {
                    console.error("onClick ist keine Funktion.");
                }
            }}
        />
    )
}

const ColorIcon = ( { onClick }) => {
    return (
            <div>
                <IoIosColorPalette className="
                text-white
                opacity-90
                hover:opacity-100
                hover:scale-110
                active:scale-105
                cursor-pointer
                "
                onClick={(e) => {
                    e.stopPropagation(); // Verhindert die Weiterleitung des Klicks
                    if (typeof onClick === "function") {
                        onClick(); // Führt die Funktion aus, wenn sie definiert ist
                    } else {
                        console.error("onClick ist keine Funktion.");
                    }
                }}
                />

        </div>
    )
}
