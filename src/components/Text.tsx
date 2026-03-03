interface TextProps {
    content: string;
}

export const TextComp = (props: TextProps) => {
    const {content} = props;
    return <h1 className="font-nunito text-[#94c1fd] text-xl">{content}</h1>
}

export default TextComp;