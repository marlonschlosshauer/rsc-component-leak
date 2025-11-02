"use client";

export const Foo = () => {
  const onClick = () => console.log("Hello from Foo");

  return (
    <section>
      This is foo. <button onClick={onClick}>Click me</button>
    </section>
  );
};
