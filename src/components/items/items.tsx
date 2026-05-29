import "./items.scss";

type Props = {
  title: string;
  description: string;
  date: string;
  removeTask: () => void;
};

function Items({
  title,
  description,
  date,
  removeTask,
}: Props) {
  return (
    <div className="task-card">

      <button
        className="delete-btn"
        onClick={removeTask}
      >
        X
      </button>

      <h2>{title}</h2>

      <p>{description}</p>

      <span>{date}</span>

    </div>
  );
}

export default Items;