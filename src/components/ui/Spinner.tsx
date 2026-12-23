/** Small ring shown before the text of a button that is working. Takes the text's size and colour. */
export default function Spinner() {
  return (
    <span
      aria-hidden="true"
      className="spinner inline-block h-[1em] w-[1em] shrink-0 rounded-full border-2 border-current border-r-transparent"
    />
  );
}
