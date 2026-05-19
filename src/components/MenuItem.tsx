interface ItemProps {
  id: number;
  title: string;
  onClick: () => void;
  children?: React.JSX.Element;
}

const MenuItem = (props: ItemProps) => {
  const { id, title, onClick, children } = props;

  return (
    <div 
      className="font-nunito rounded-xl w-auto h-10 bg-white text-[#94c1fd] shadow-md gap-4 border-2 border-solid border-[#94c1fd] text-center items-center p-2 cursor-pointer hover:bg-[#94c1fd] hover:text-white transition-colors"
      onClick={onClick}
    >
      <span>{title}</span>
    </div>
  );
};

export default MenuItem;