import { useRef, useState, useEffect, lazy, Suspense } from "react";

// Heavy chunk (Rapier physics + postprocessing + drei + fiber) is split out and
// only fetched when the user scrolls near this section — keeps it out of the
// initial page load entirely.
const TechStackScene = lazy(() => import("./TechStackScene"));

const TechStack = () => {
  const [isActive, setIsActive] = useState(false);
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // `inView` latches once (mount + download the scene). `visible` toggles both
    // ways so we can pause the render loop while it's scrolled off screen.
    const ioView = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setInView(true);
      },
      { rootMargin: "200px" }
    );
    if (containerRef.current) ioView.observe(containerRef.current);

    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const threshold = document
        .getElementById("work")!
        .getBoundingClientRect().top;
      setIsActive(scrollY > threshold);
    };
    document.querySelectorAll(".header a").forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      element.addEventListener("click", () => {
        const interval = setInterval(() => {
          handleScroll();
        }, 10);
        setTimeout(() => {
          clearInterval(interval);
        }, 1000);
      });
    });
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      ioView.disconnect();
    };
  }, []);

  return (
    <div className="techstack" ref={containerRef}>
      <h2> My Techstack</h2>
      <Suspense fallback={null}>
        {inView && <TechStackScene isActive={isActive} visible={visible} />}
      </Suspense>
    </div>
  );
};

export default TechStack;
