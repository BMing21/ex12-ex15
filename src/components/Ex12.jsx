import { useState } from "react";

export default function Exercise12() {
  // Counter
  const [count, setCount] = useState(0);

  // Controlled Input
  const [text, setText] = useState("");

  // Toggle
  const [show, setShow] = useState(false);

  // Todo List
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  // Color Switcher
  const [color, setColor] = useState("red");

  // Search Filter
  const [search, setSearch] = useState("");

  // Drag Drop
  const [items, setItems] = useState(["Item 1", "Item 2", "Item 3", "Item 4"]);
  const [draggingItem, setDraggingItem] = useState(null);

  const addTodo = () => {
    if (!todo.trim()) return;
    setTodos([...todos, todo]);
    setTodo("");
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const filteredItems = ["Apple", "Banana", "Orange", "Mango"].filter((item) =>
    item.toLowerCase().includes(search.toLowerCase()),
  );

  const handleDrop = (index) => {
    const newItems = [...items];
    const dragged = newItems[draggingItem];

    newItems.splice(draggingItem, 1);
    newItems.splice(index, 0, dragged);

    setItems(newItems);
  };

  return (
    <div>
      <h1>Exercise 12 - useState</h1>

      <h2>1. Counter</h2>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>

      <h2>2. Controlled Input</h2>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <p>{text}</p>

      <h2>3. Toggle Visibility</h2>
      <button onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
      {show && <p>Hello React</p>}

      <h2>4. Todo List</h2>
      <input value={todo} onChange={(e) => setTodo(e.target.value)} />
      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => deleteTodo(index)}>Delete</button>
          </li>
        ))}
      </ul>

      <h2>5. Color Switcher</h2>
      <select value={color} onChange={(e) => setColor(e.target.value)}>
        <option>red</option>
        <option>blue</option>
        <option>green</option>
        <option>yellow</option>
      </select>

      <div
        style={{
          width: 200,
          height: 100,
          backgroundColor: color,
          marginTop: 10,
        }}
      />

      <h2>6. Search Filter</h2>
      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filteredItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h2>7. Drag & Drop</h2>

      <ul>
        {items.map((item, index) => (
          <li
            key={index}
            draggable
            onDragStart={() => setDraggingItem(index)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleDrop(index)}
            onDragEnd={() => setDraggingItem(null)}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
