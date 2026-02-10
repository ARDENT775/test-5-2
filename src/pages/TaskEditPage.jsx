import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Home from '../assets/home.svg'
import Delete from '../assets/delete.svg'
import Change from '../assets/change.svg'
import axios from 'axios'

const BASE_URL = 'http://localhost:8000/tasks';

const PRIORITY_STYLES = {
  high: { badge: 'bg-red-500', text: 'text-white', label: 'High' },
  normal: { badge: 'bg-green-500', text: 'text-white', label: 'Normal' },
  low: { badge: 'bg-yellow-500', text: 'text-white', label: 'Meddle' },
}

export default function TaskEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);

  const p = useMemo(() => {
    if (!task) return PRIORITY_STYLES.normal;
    return PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.normal;
  }, [task]);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await axios.get(`${BASE_URL}/${id}`);
        setTask(data);
      } catch (e) {
        console.error("Ошибка загрузки задачи:", e);
      }
    })();
  }, [id]);

  const handleDelete = async () => {
    try {
      await axios.delete(`${BASE_URL}/${id}`);
      navigate("/");
    } catch (e) {
      console.error("Ошибка удаления:", e);
    }
  };

  if (!task) {
    return (
      <div className="min-h-screen bg-white text-black font-['Inter']">
        <div className="w-full pt-6">
          <div className="mx-auto w-[1200px] flex justify-center gap-16 text-[13px]">
            <Link to="/" className="text-black text-[20px] font-normal">
              Task Manager
            </Link>
            <Link to="/about" className="text-black/80 text-[20px] font-normal">
              О приложении
            </Link>
          </div>
        </div>

        <div className="mx-auto w-[1200px] pt-20 text-black/60">Загрузка...</div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-white text-black font-['Inter']">
      <div className="w-full pt-6">
        <div className="mx-auto w-[1200px] flex justify-center gap-16 text-[13px]">
          <Link to="/" className="text-black text-[20px] font-normal">
            Task Manager
          </Link>
          <Link to="/about" className="text-black/80 text-[20px] font-normal">
            О приложении
          </Link>
        </div>
      </div>

      <div className="mx-auto w-[1200px] pt-14">
        <div className="relative w-[626px] h-[300px] rounded-[16px] border-2 border-black bg-white px-6 py-5">
          <button
            onClick={() => navigate(-1)}
            className="text-[20px] text-blue-500 flex items-center gap-2">
            <img src={Home} alt="" />Назад
          </button>

          <div className="flex items-center justify-between mt-4">
            <div className="text-[20px] font-semibold text-black">
              №{task.id} {task.title}
            </div>

            <div
              className={`px-4 py-[4px] rounded-full text-[14px] font-normal ${p.badge} ${p.text}`}>
              {p.label}
            </div>
          </div>

          <p className="mt-2 w-[444px] text-[14px] leading-[1.3] text-black/70  overflow-hidden pr-2">
          выполнить домашнее задание четко по дедлайну и по указанному условию, сделать всё на высшем уровне чтобы препод просто афигел от твоей дзшки.   выполнить домашнее задание четко по дедлайну и по указанному условию, сделать всё на высшем уровне чтобы препод просто афигел от твоей дзшки.
          </p>

          <div className="absolute flex items-center justify-between bottom-4 left-6 right-6">
            <button
              onClick={handleDelete}
              className="w-[37px] h-[37px] flex items-center justify-center"
              title="Удалить">
              <img src={Delete} alt="" />
            </button>

            <button
              className="w-[22px] h-[22px] flex items-center justify-center"
              title="Редактировать">
              <img src={Change} alt="" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
