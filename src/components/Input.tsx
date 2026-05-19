type InputType = 'primary' | 'secondary';

interface InputProps {
  placeholder: string;
  inputType: InputType;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const Input: React.FC<InputProps> = (props: InputProps) => {
  const { placeholder, inputType, value, onChange } = props;
  const defaultClass = 'border border-3 border-[#94c1fd] rounded-md px-2 py-1 bg-sky-[#cfe3fc] font-nunito';

  const classes = {
    inputTypes: {
      primary:
        'placeholder-[#94c1fd] focus:border-[#7391db] focus:outline-none text-[#7391db]',
      secondary: 'border-[#dbebff] placeholder-[#dbebff]',
    },
  };

  return (
    <input
      placeholder={placeholder}
      disabled={inputType === 'secondary'}
      className={defaultClass + ' ' + classes.inputTypes[inputType]}
      value={value}
      onChange={onChange}
    />
  );
};

export default Input;