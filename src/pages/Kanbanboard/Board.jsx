// Board.jsx

import { useState, useMemo, useEffect } from "react";
import { createPortal } from "react-dom";

import DOMPurify from "dompurify";
import { throttle } from 'lodash';
import { DndContext, DragOverlay, PointerSensor, KeyboardSensor, useSensors, useSensor } from "@dnd-kit/core";
import { SortableContext, arrayMove } from "@dnd-kit/sortable";

import Container from "./components/Container";
import Task from "./components/Task";


const Board = () => {

    const MAX_TASKS = 20;
    const MAX_CONTAINER = 8;

    const [containers, setContainers] = useState(() => {
        const savedContainers =  loadFromLocalStorage("containers", [])

        if (savedContainers.length === 0) {
            localStorage.removeItem("containers");
            localStorage.removeItem("tasks");
            return [
                {id: 1337, title: "TASKS TO DO", color: '#1769aa'},
                {id: 4242, title: "COMPLETED TASKS", color: '#1769aa'}
            ]; 
        } else {
            const sanitizedDataContainers = savedContainers.map((container) => {
                // console.log(container); // Schau, was `container` enthält
                return {
                    id: isValidId(container.id) ? container.id : generateRandomId(),
                    title: container.title ? DOMPurify.sanitize(container.title) : "Default Title",
                    color: isValidColor(container.color) ? container.color : '#1769aa'
                };
            });
        return sanitizedDataContainers
        }
    });

    const [tasks, setTasks] = useState(() => {
        return loadFromLocalStorage("tasks", []);
    });

    useEffect(() => {
        if (tasks.length === 0 && containers.length > 0) {
            setTasks([
                {
                    id: 7731,
                    title: "Finish me off and move me to finished tasks",
                    containerId: 1337,
                    color: '#1769aa'
                },
                {
                    id: 2424,
                    title: "I have already been done",
                    containerId: 4242,
                    color: '#1769aa'
                },
            ]);
        } else {
            const sanitizedDataTasks = tasks.map((task) => ({
                // id: isValidId(task.id) ? task.id : generateRandomId()
                id: task.id,
                title: DOMPurify.sanitize(task.title),
                containerId:  isValidContainerId(task.containerId, containers.map((container) => container.id)) ? task.containerId : null,
                color: isValidColor(task.color) ? task.color : '#1769aa'
            }));
            setTasks(sanitizedDataTasks);
        }
    }, [containers]);

    // console.log('tasks', tasks)


    const containerId = useMemo(() => containers.map((con) => con.id),
    [containers]);
    const [activeContainer, setActiveContainer] = useState(null)
    // console.log('activeContainer', activeContainer)
    const [activeTask, setActiveTask] = useState(null)
    // console.log('activeTask', activeTask)


    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 3 // 3px
            }
        }),
        useSensor(KeyboardSensor)
    )

    // Save Containers and Task
    useEffect(() => {
        saveToLocalStorage("containers", containers)
    }, [containers])

    useEffect(() => {
        saveToLocalStorage("tasks", tasks);
    }, [tasks]);

    // console.log('Containers', containers)
    // console.log('Active Conatiner', activeContainer)

    const addContainer = () => {
        const containersAmount = containers.length
        if (containersAmount >= MAX_CONTAINER) {
            alert("The limit for containers has been reached.");
            return;
        }
        const id = generateRandomId()
        const newContainer = {
            id,
            title: `Container ${containers.length + 1}`,
            color: '#1769aa'
        }
        setContainers([...containers, newContainer]);

    }

    const updateContainer = (id, title) => {
        const updatedContainers = containers.map((con) => {
            if (con.id === id) {
                return {...con, title}
            }
            return con
            
        })
        setContainers(updatedContainers)
    }

    const updateContainerColor = (id, color) => {
        const updatedContainers = containers.map((con) => {
            if (con.id === id) {
                return {...con, color}
            }
            return con
        })
        setContainers(updatedContainers)
    }

    const deleteContainer = (id) => {
        const filteredContainers = containers.filter((con) => con.id !== id)
        setContainers(filteredContainers)

        const filteredTasks = tasks.filter((task) => task.containerId !== id)
        setTasks(filteredTasks)
    }
    
    const addTask = (containerId) => {
        const tasksAmount = tasks.length
        if (tasksAmount >= MAX_TASKS) {
            alert("The limit for tasks has been reached.");
            return;
        }

        const id = generateRandomId()
        const taskContainer = containers.find((con) => con.id === containerId);
        const taskColor = taskContainer ? taskContainer.color : '#1769aa'
        const newTask = {
            id,
            title: `Task ${tasks.length + 1}`,
            color: taskColor,
            containerId,
            
        }
        setTasks([...tasks, newTask])
    }
    
    const updateTasks = (id, title) => {
        const updatedTasks = tasks.map((task) => {
            if (task.id === id) {
                return {...task, title}
            }
            return task
            
        })
        setTasks(updatedTasks) 
    }

    const deleteTask = (id) => {
        const filteredTasks = tasks.filter((task) => task.id !== id)
        setTasks(filteredTasks)
    }

    const onDragStart = (event) => {
        // console.log('Drag Start', event)
        if (event.active.data.current?.type === 'Container') {
            setActiveContainer(event.active.data.current.container)
        }
        
        if (event.active.data.current?.type === 'Task') {
            setActiveTask(event.active.data.current.task)
        }
    }

    const onDragEnd = (event) => {
        setActiveContainer(null);
        setActiveTask(null);
        const {active, over} = event;
        if (!over) return;

        const activeId = active.id
        const overId = over.id

        if (activeId == overId) return;

        // Check whether a container or task is being moved
        const isActiveAContainer = active.data.current?.type === 'Container';

        if (isActiveAContainer) {

            setContainers((containers) => {
                const activeContainerIndex = containers.findIndex(
                    (con) => con.id === activeId
                )
    
                const overContainerIndex = containers.findIndex(
                    (con) => con.id === overId
                )
                return arrayMove(containers, activeContainerIndex, overContainerIndex)
            })
        }
    }

    const onDragOver = throttle((event) => {
        const {active, over} = event;
        if(!over) return;

        const activeId = active.id
        const overId = over.id

        // console.log('activeId', activeId)
        // console.log('overID',overId)

        if (activeId === overId) return;

        const isActiveATask = active.data.current?.type === 'Task'
        // console.log('isActiveATask', isActiveATask)
        const isOverATask = over.data.current?.type === 'Task'
        // console.log('isOverATask', isOverATask)

        if (!isActiveATask) return;

        if (isActiveATask && isOverATask) {
            setTasks(tasks => {
                const activeIndex = tasks.findIndex(t => t.id === activeId);
                const overIndex = tasks.findIndex(t => t.id === overId);
                tasks[activeIndex].containerId  = tasks[overIndex].containerId 
                return arrayMove(tasks, activeIndex, overIndex)
            })
        }

        const isOverAContainer = over.data.current?.type === 'Container';
        if (isActiveATask && isOverAContainer) {
            setTasks(tasks => {
                const activeIndex = tasks.findIndex(t => t.id === activeId);
                tasks[activeIndex].containerId = overId;
                return arrayMove(tasks, activeIndex, activeIndex)

            })
        }

    }, 100)

    return (
        <main className="
            flex
            flex-col
            w-screen
            min-h-screen
            items-center
            justify-center
            gap-5
            overflow-hidden
            "
        >   
        
        {/* Container */}
        <DndContext onDragStart={onDragStart} onDragEnd={onDragEnd} onDragOver={onDragOver} sensors={sensors}>
        <section className="
            min-w-[98%]
            max-w-[98%]
            overflow-x-auto
            scrollbar-thin
            scrollbar-thumb-gray-300
            scrollbar-track-gray-50
            dark:scrollbar-thumb-gray-600
            dark:scrollbar-track-secondary-dark
            "
            aria-label="Kanban Board"
                >
                
                <div className="
                    flex
                    flex-row
                    m-10
                    gap-28
                    min-w-max
                    flex-shrink-0
                    "
                >
                    <SortableContext items={containerId}>
                    {containers.map((container) => (
                            <Container
                                key={container.id}
                                container={container}
                                updateContainer={updateContainer}
                                updateContainerColor ={updateContainerColor}
                                deleteContainer={deleteContainer}
                                tasks={tasks.filter((task) => task.containerId === container.id)}
                                addTask={addTask}
                                updateTasks={updateTasks}
                                deleteTask={deleteTask}
                            />
                        ))}
                    </SortableContext>
                    
                </div>
            </section>
           
            {/* Button */}
            <button className="
                bg-primary-light
                dark:bg-primary-dark
                text-white
                font-semibold
                cursor-pointer
                rounded-lg
                w-[150px]
                h-[50px]
                border-2
                dark:border-gray-600
                hover:dark:border-rose-600
                p-2
                hover:scale-110
                active:scale-105
                "
                onClick={addContainer}
            >
                Add Container
            </button>
            {createPortal(
                <DragOverlay>
                    {activeContainer && (
                    <Container
                        container={activeContainer}
                        updateContainer={updateContainer}
                        tasks={tasks.filter((task) => task.containerId === activeContainer.id)}
                    /> )}
                    {activeTask && (
                        <Task
                            task={activeTask}
                        />

                    )} 
                </DragOverlay>, document.body
            )}
        </DndContext>
          
        </main>
    )
}

export default Board;


const loadFromLocalStorage = (key, defaultValue) => {
    const saved = localStorage.getItem(key);
    // console.log(`Loading ${key} from localStorage:`, saved);
    return saved ? JSON.parse(saved) : defaultValue;
};

const saveToLocalStorage = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value))
}

const generateRandomId = () => {
    // Random number between 1000 and 9999
    return Math.floor(1000 + Math.random() * 9000); 
};

const isValidId = (id) => {
    if (Number.isInteger(id) && id >= 1000 && id <= 9999) {
        return true
    } else {
        console.warn("Invalid id from the localStorage.");
        return false;
    }
}

const isValidColor = (color) => {
    if (/^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})$/.test(color)) {
        return true;
    } else {
        console.warn("Invalid  Hex color from the localStorage.");
        return false;
    }
}

const isValidContainerId = (containerId, containerIds) => {
    if (containerIds.includes(containerId)) {
        return true;
    } else {
        console.warn(`Invalid containerId: ${containerId} is not in containerIds`, containerIds);
        return false;
    }
};

