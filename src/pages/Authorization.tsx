import Input from "../components/Input";
import Text from "../components/Text";

const Authorization = () => {
  return (
    <div>
      <Text content="Authorization"></Text>
      <div>
        <Input placeholder="Type....." inputType="primary"></Input>
        <Input placeholder="Dont type :((" inputType="secondary"></Input>
      </div>
    </div>
  );
};

export default Authorization;
