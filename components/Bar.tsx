"use client";

export const Bar = () => {
  const onClick = () => console.log("Hello from Bar");

  return (
    <section>
      This is bar. <button onClick={onClick}>Click me</button>
    </section>
  );
};
