type InputType = 'primary' | 'secondary';

interface InputProps {
  placeholder: string;
  inputType: InputType;
}

export const Input: React.FC<InputProps> = (props: InputProps) => {
  const { placeholder, inputType } = props;
  const defaultClass = 'border border-3 border-[#94c1fd] rounded-md px-2 py-1 bg-sky-[#cfe3fc] font-nunito';

  const classes = {
    inputTypes: {
      primary:
        'placeholder-[#94c1fd]  focus:border-[#7391db] focus:outline-none text-[#7391db]',
      secondary: 'border-[#dbebff] placeholder-[#dbebff]',
    },
  };

  return (
    <input
      placeholder={placeholder}
      disabled={inputType === 'secondary'}
      className={defaultClass + ' ' + classes.inputTypes[inputType]}
    ></input>
  );
};

export default Input;