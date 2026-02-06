import { useEffect } from "react";

function Stats() {

  useEffect(() => {
    const counters = document.querySelectorAll("[data-count]");
    counters.forEach(counter => {
      let i = 0;
      const update = () => {
        const target = +counter.dataset.count;
        if (i < target) {
          i++;
          counter.innerText = i;
          setTimeout(update, 20);
        }
      };
      update();
    });
  }, []);

  return (
    <section className="stats reveal">
      <div className="stat"><h3 data-count="120">0</h3><p>Projects</p></div>
      <div className="stat"><h3 data-count="75">0</h3><p>Clients</p></div>
      <div className="stat"><h3 data-count="6">0</h3><p>Years Experience</p></div>
    </section>
  );
}

export default Stats;
