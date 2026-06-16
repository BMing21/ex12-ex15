import { useEffect, useState } from "react";

export default function Exercise13() {
  const [posts, setPosts] = useState([]);
  const [timeRemaining, setTimeRemaining] = useState(10);

  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const [value, setValue] = useState("");
  const [isValid, setIsValid] = useState(true);

  // Fetch Posts
  useEffect(() => {
    const fetchPosts = async () => {
      const res = await fetch(
        "https://jsonplaceholder.typicode.com/posts?userId=1",
      );
      const data = await res.json();
      setPosts(data);
    };

    fetchPosts();
  }, []);

  // Countdown
  useEffect(() => {
    if (timeRemaining <= 0) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeRemaining]);

  // Resize
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Validation
  useEffect(() => {
    setIsValid(value.length >= 5);
  }, [value]);

  return (
    <div>
      <h1>Exercise 13 - useEffect</h1>

      <h2>1. User Posts</h2>
      {posts.slice(0, 3).map((post) => (
        <p key={post.id}>{post.title}</p>
      ))}

      <h2>2. Countdown</h2>
      <p>Time Remaining: {timeRemaining}</p>

      <h2>3. Window Size</h2>
      <p>
        {windowSize.width} x {windowSize.height}
      </p>

      <h2>4. Validation</h2>
      <input value={value} onChange={(e) => setValue(e.target.value)} />

      {!isValid && <p style={{ color: "red" }}>Minimum 5 characters</p>}
    </div>
  );
}
