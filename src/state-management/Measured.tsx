import { Profiler, useRef, type ReactNode } from 'react';

export default function Measured({ title, children }: { title: string; children: ReactNode }) {
  const outputRef = useRef<HTMLOutputElement>(null);
  const updatesRef = useRef(0);

  return (
    <section className="measured">
      <h3>{title}</h3>
      <p>
        업데이트 횟수: <output ref={outputRef}>0</output>
      </p>
      <Profiler
        id={title}
        onRender={(_id, phase) => {
          if (phase === 'mount') return;
          updatesRef.current += 1;
          // 측정 표시에 setState를 쓰면 측정 자체가 추가 업데이트를 일으킨다.
          if (outputRef.current)
            outputRef.current.textContent = String(updatesRef.current);
        }}
      >
        {children}
      </Profiler>
    </section>
  );
}
