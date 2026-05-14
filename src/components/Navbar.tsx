type Props = {
  header: string;
  onButtonClick: () => void;
};
function Navbar({ header, onButtonClick }: Props) {
  return (
    <nav>
      <h1>To Do List</h1>
      <p>{header}</p>
      <button onClick={onButtonClick}>أرسل اشارة الى الأب </button>
    </nav>
  );
}

export default Navbar;
