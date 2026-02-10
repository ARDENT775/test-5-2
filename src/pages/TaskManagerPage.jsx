import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const BASE_URL = "http://localhost:8000/tasks";

const PRIORITY_STYLES = {
  high: { badge: "bg-red-500", text: "text-white", label: "High" },
  normal: { badge: "bg-green-500", text: "text-white", label: "Normal" },
  low: { badge: "bg-yellow-400", text: "text-white", label: "Middle" },
};

function TaskCard({ task, onDelete }) {
  const p = PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.normal;

  return (
    <div className="relative w-[283px] h-[300px] mt-10 rounded-[24px] border-2 border-black bg-white px-5 py-5">
      <div className={`absolute top-[20px] right-[14px] px-3 py-[3px] rounded-full text-[14px] font-['Inter'] font-normal ${p.badge} ${p.text}`}>
        {p.label}
      </div>

      <div className="flex flex-col h-full">
        <div className="text-[20px] mt-[35px] font-['Inter'] font-normal text-[#000000]">
          №{task.id} {task.title}
        </div>

        <p className="w-[260px] mt-[9px] text-[14px] font-normal font-['Inter'] line-clamp-3 text-[#000000] leading-[1] h-[44px] overflow-hidden">
          {task.description}
        </p>

        <div className="mt-auto flex flex-col items-center gap-[7px] pb-1">
          <button className="w-[191px] h-[28px] rounded-full border border-[#000000] bg-white text-[14px] font-['Inter'] text-[#000000]">
            Открыть
          </button>

          <Link
            to={`/tasks/${task.id}`}
            className="w-[191px] h-[28px] rounded-full border border-[#000000] bg-white text-[14px] font-['Inter'] text-[#000000] flex items-center justify-center">
            Изменить
          </Link>

          <button
            onClick={() => onDelete(task.id)}
            className="w-[191px] h-[28px] rounded-full border border-[#000000] bg-white text-[14px] font-['Inter'] text-[#000000]">
            Удалить
          </button>
        </div>
      </div>
    </div>
  );
}

export default function TaskManagerPage() {
  const [filterOpen, setFilterOpen] = useState(false);
  const [filter, setFilter] = useState("Все");

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("");

  const [errors, setErrors] = useState({
    title: "",
    description: "",
    priority: "",
  });

  const loadTasks = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(BASE_URL);
      setTasks(data);
    } catch (e) {
      console.error("Ошибка загрузки задач:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${BASE_URL}/${id}`);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (e) {
      console.error("Ошибка удаления:", e);
    }
  };

  const filteredTasks = useMemo(() => {
    if (filter === "Все") return tasks;
    if (filter === "Активные") return tasks.filter((t) => t.status === false);
    if (filter === "Выполненные") return tasks.filter((t) => t.status === true);
    return tasks;
  }, [tasks, filter]);

  const handleCreate = async (e) => {
    e.preventDefault();

    const newErrors = { title: "", description: "", priority: "" };
    if (!title.trim()) newErrors.title = "*Укажите название";
    if (!description.trim()) newErrors.description = "*Укажите описание";
    if (!priority) newErrors.priority = "*Укажите приоритет";

    setErrors(newErrors);

    if (newErrors.title || newErrors.description || newErrors.priority) return;

    try {
      const newTask = {
        title: title.trim(),
        description: description.trim(),
        status: false,
        priority,
      };

      const { data } = await axios.post(BASE_URL, newTask);

      setTasks((prev) => [...prev, data]);

      setTitle("");
      setDescription("");
      setPriority("");
      setErrors({ title: "", description: "", priority: "" });
    } catch (e2) {
      console.error("Ошибка создания задачи:", e2);
    }
  };

  return (
    <div className="min-h-screen text-black bg-white">
      <div className="w-full pt-6">
        <div className="mx-auto w-[1200px] flex justify-center gap-16 text-[13px]">
          <Link to="/" className="relative font-['Inter'] text-[20px] font-normal text-black">
            Task Manager
            <span className="absolute left-0 right-0 -bottom-2 mx-auto h-[2px] w-[108px] bg-blue-500 rounded-full" />
          </Link>

          <Link to="/about" className="text-black/80 font-['Inter'] text-[20px] font-normal">
            О приложении
          </Link>
        </div>
      </div>

      <div className="mx-auto w-[1200px] pt-10">
        <div className="flex items-center justify-between mt-10">
          <h1 className="text-[35px] font-['Inter'] mb-[56px] font-semibold text-[#0475FF]">
            Задачи
          </h1>

          <div className="relative">
            <button
              onClick={() => setFilterOpen((s) => !s)}
              className="w-[244px] h-[42px] rounded-full border border-[#000000]
               flex items-center justify-center gap-2 text-[20px] font-['Inter']
               text-black bg-white">
              Фильтры
              <span className="text-[25px] leading-none">▾</span>
            </button>

            {filterOpen && (
              <div
                className="absolute right-0 top-[48px] w-[244px] bg-white border border-[#000000]
                 shadow-[0_2px_5px_0_rgba(0,0,0,0.2)]">
                {["Все", "Активные", "Выполненные"].map((item) => (
                  <button
                    key={item}
                    onClick={() => {
                      setFilter(item);
                      setFilterOpen(false);
                    }}
                    className="w-full h-[40px] text-[20px] font-['Inter'] text-black text-center
                     border-b border-black/40 last:border-b-0 hover:bg-black/5">
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <h2 className="text-[30px] font-['Inter'] font-semibold text-[#0475FF]">
          Список задач
        </h2>

        <div className="mt-8 grid grid-cols-4 gap-x-[48px] gap-y-[34px]">
          {loading ? (
            <div className="text-black/60 font-['Inter']">Загрузка...</div>
          ) : (
            filteredTasks.map((t) => (
              <TaskCard key={t.id} task={t} onDelete={handleDelete} />
            ))
          )}
        </div>

        <form onSubmit={handleCreate} className="pb-16 mt-16">
          <h2 className="text-[35px] font-['Inter'] font-semibold text-[#0475FF]">
            Форма добавления
          </h2>

          <div className="mt-8 grid grid-cols-3 gap-x-[70px] items-start">
            <div className="w-[320px]">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Название"
                className="w-full h-[36px] rounded-full border font-['Inter'] border-[#000000] px-5 text-[16px] outline-none bg-white"/>
              {errors.title && (
                <div className="mt-2 text-[16px] font-['Inter'] text-[#FF0000]">
                  {errors.title}
                </div>
              )}
            </div>

            <div className="w-[320px]">
              <input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Описание"
                className="w-full h-[36px] rounded-full border font-['Inter'] border-[#000000] px-5 text-[16px] outline-none bg-white"
              />
              {errors.description && (
                <div className="mt-2 text-[16px] font-['Inter'] text-[#FF0000]">
                  {errors.description}
                </div>
              )}
            </div>

            <div className="w-[360px]">
              <div className="w-full h-[36px] rounded-full border font-['Inter'] border-[#000000] px-4 flex items-center justify-between bg-white">
                <span className="text-[16px] font-['Inter'] text-[#000000]">
                  Приоритет
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPriority("normal")}
                    className={`px-3 py-[3px] rounded-full text-[11px] text-white
                      ${priority === "normal" ? "bg-green-500" : "bg-green-500/50"}`}>
                    Normal
                  </button>

                  <button
                    type="button"
                    onClick={() => setPriority("low")}
                    className={`px-3 py-[3px] rounded-full text-[11px] text-white
                      ${priority === "low" ? "bg-yellow-400" : "bg-yellow-400/60"}`}>
                    Middle
                  </button>

                  <button
                    type="button"
                    onClick={() => setPriority("high")}
                    className={`px-3 py-[3px] rounded-full text-[11px] text-white
                      ${priority === "high" ? "bg-red-500" : "bg-red-500/60"}`}>
                    High
                  </button>
                </div>
              </div>

              {errors.priority && (
                <div className="mt-2 text-[16px] font-['Inter'] text-[#FF0000]">
                  {errors.priority}
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-center mt-8">
            <button
              type="submit"
              className="w-[195px] h-[50px] rounded-full bg-[#53B4FF] font-['Inter'] text-[#FFFFFF] text-[18px] border border-2 border-[#000000]">
              Создать задачу
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
