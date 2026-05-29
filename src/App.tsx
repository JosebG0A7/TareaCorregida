import { useEffect, useState }
from "react";

import api from "./api";

import "./App.scss";

function App() {

  const [tasks, setTasks] =
    useState<any[]>([]);

  const [title, setTitle] =
    useState("");

  const [
    description,
    setDescription,
  ] = useState("");

  const [date, setDate] =
    useState("");

  /* GET TASKS */

  async function getTasks() {

    const response =
      await api.get(
        "/getTasks"
      );

    setTasks(response.data);

  }

  useEffect(() => {

    getTasks();

  }, []);

  /* ADD TASK */

  async function addTask() {

    if (
      !title ||
      !description ||
      !date
    ) return;

    await api.post(
      "/addTask",
      {

        title,

        description,

        date,

      }
    );

    setTitle("");

    setDescription("");

    setDate("");

    getTasks();

  }

  /* REMOVE TASK */

  async function removeTask(
    id: number
  ) {

    await api.delete(
      `/removeTask/${id}`
    );

    getTasks();

  }

  return (

    <div className="container">

      <div className="left">

        <h1>TO DO LIST</h1>

        <input
          type="text"
          placeholder="Nombre"
          value={title}
          onChange={(e) =>
            setTitle(
              e.target.value
            )
          }
        />

        <textarea
          placeholder="Descripción"
          value={description}
          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }
        />

        <input
          type="date"
          value={date}
          onChange={(e) =>
            setDate(
              e.target.value
            )
          }
        />

        <button
          onClick={addTask}
        >
          ADD TASK
        </button>

      </div>

      <div className="right">

        {tasks.map((task) => (

          <div
            className="card"
            key={task.id}
          >

            <h2>
              {task.title}
            </h2>

            <p>
              {
                task.description
              }
            </p>

            <span>
              Due Date:
              {" "}
              {task.date}
            </span>

            <button
              onClick={() =>
                removeTask(
                  task.id
                )
              }
            >
              X
            </button>

          </div>

        ))}

      </div>

    </div>

  );

}

export default App;