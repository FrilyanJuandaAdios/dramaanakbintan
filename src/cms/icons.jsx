const paths = { up: "M4 12.5 10 6.5l6 6", down: "M4 7.5l6 6 6-6", remove: "M5 5l10 10M15 5 5 15" };

export function IconButton({ icon, label, ...props }) {
  return (
    <button type="button" aria-label={label} title={label} {...props}
      className="grid h-11 w-11 shrink-0 place-items-center rounded-md hover:bg-[#dedede] disabled:invisible">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={paths[icon]} />
      </svg>
    </button>
  );
}

export const move = (list, from, to) => {
  const next = [...list];
  next.splice(to, 0, next.splice(from, 1)[0]);
  return next;
};
