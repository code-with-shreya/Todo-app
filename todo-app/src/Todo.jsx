import { useState } from "react";

const TODO = () => {
  const [initial, setInitial] = useState("");
  const [data, setData] = useState([]);
  const getInput = (event) => {
    console.logsetInitial(event.target.value);
  };
  const getdata = () => {
    console.log(initial);
    let store = [...data, initial];
    setdata(store);
    setInitial("");
  };
  const deleteTask = (index) => {
    console.log(index);
    let filterData = data.filter((curElem, id) => {
      return id != index;
    });
  };
  console.log(data);
  return (
    <>
      <div className="container">
        <div className="inputTask">
          <input
            type="text"
            placeholder="Enter Your Task"
            value={initial}
            onChange={getInput}
          />
          <button onClick={getData}>Add</button>
        </div>
        {data.map((curVal, index) => {
          return (
            <>
              <div className="taskData">
                <p>{curVal}</p>
                <i
                  id="deleteIcon"
                  onClick={() => deleteTask(index)}
                  class="fa-solid fa-trash"
                ></i>
              </div>
            </>
          );
        })}
      </div>
    </>
  );
};

export default TODO;
