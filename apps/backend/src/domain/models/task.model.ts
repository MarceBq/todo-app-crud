type Task = {
  id: string;
  title: string;
  description: string;
  status: "progress" | "completed" | "pending" | "canceled";
};

export default Task;
