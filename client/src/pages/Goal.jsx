import axios from "axios";
import ClearIcon from "@mui/icons-material/Clear";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const Goal = () => {
  const BASE_URL = import.meta.env.VITE_API_URL;
  const [goal, setGoal] = useState({ title: "" });
  const [goals, setGoals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const getAuthConfig = () => {
    const token = localStorage.getItem("token");
    return {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
  };

  const handleChange = (e) => {
    setGoal({ [e.target.name]: e.target.value });
  };

  const fetchGoals = () => {
    setIsLoading(true);
    const config = getAuthConfig(); // Get latest config
    axios
      .get(`${BASE_URL}/api/goals`, config)
      .then((res) => {
        setGoals(Array.isArray(res.data.data) ? res.data.data : []);
      })
      .catch((err) => {
        console.log(err?.response?.data?.message);
        setGoals([]);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const addTask = () => {
    const config = getAuthConfig(); // Get latest config
    axios
      .post(`${BASE_URL}/api/goals`, goal, config)
      .then((res) => {
        console.log(res);
        setGoal({ title: "" });
        fetchGoals();
      })
      .catch((err) => {
        console.log(err?.response?.data?.message);
        toast.error(err?.response?.data?.message || "Could not add goal");
      });
  };

  const onClickHanlder = () => {
    if (goal.title.trim() !== "") {
      addTask();
    }
  };

  const onKeyDownHandler = (e) => {
    if (e.key === "Enter" && e.target.value.trim() !== "") {
      addTask();
    }
  };

  const deleteGoal = (goalId) => {
    const config = getAuthConfig(); // Get latest config
    axios
      .delete(`${BASE_URL}/api/goals/${goalId}`, config)
      .then((res) => {
        console.log(res.data.message);
        fetchGoals();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  if (isLoading) {
    return (
      <h1 className="text-center text-2xl italic py-4 font-semibold">
        Loading Goals...
      </h1>
    );
  }

  return (
    <div>
      {goals.length < 3 ? (
        <h1 className="text-center text-xl sm:text-2xl md:text-3xl lg:text-4xl italic py-2 font-semibold">
          Write Your{" "}
          <span className=" text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-orange-300">
            Goals
          </span>{" "}
          here
        </h1>
      ) : (
        <h1 className="text-center text-xl sm:text-2xl md:text-3xl lg:text-4xl italic py-2 font-semibold">
          Your{" "}
          <span className=" text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-orange-300">
            Goals
          </span>{" "}
          here
        </h1>
      )}
      {goals.length < 3 && (
        <div className="px-4 py-3 w-full flex items-center justify-center">
          <input
            type="text"
            name="title"
            placeholder="Enter Your Goal here..."
            id="title"
            className="border border-gray-400 outline-none px-2 py-2 rounded w-full md:w-[90%] lg:w-[80%] text-lg font-semibold"
            value={goal.title}
            onChange={handleChange}
            onKeyDown={onKeyDownHandler}
          />
          <button
            onClick={onClickHanlder}
            disabled={!goal.title.trim()}
            className={`px-5 py-2 rounded ms-1 font-semibold cursor-pointer text-white 
              ${goal.title.trim() ? "bg-blue-700 hover:bg-blue-600" : "bg-gray-400 cursor-not-allowed"}`}
          >
            Add
          </button>
        </div>
      )}
      <div className="goals">
        <ul className="px-15 py-4">
          {goals.map((goal) => (
            <div
              key={goal._id}
              className="flex justify-between gap-5 sm:gap-8 md:gap-12 lg:gap-14 w-full items-center"
            >
              <li className="text-[15px] sm:text-lg py-2 list-decimal font-semibold italic">
                {goal.title}
              </li>
              <ClearIcon
                sx={{ color: "#f00a", fontSize: "19px", cursor: "pointer" }}
                onClick={() => deleteGoal(goal._id)}
              />
            </div>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Goal;

