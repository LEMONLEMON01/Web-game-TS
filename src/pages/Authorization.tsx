import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from "../components/Input";
import Text from "../components/Text";
import Button from "../components/Button";
import { Link, NavLink } from "react-router-dom";

const Authorization = () => {
  const navigate = useNavigate();
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ login, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('user', JSON.stringify(data.user));
        
        navigate('/');
      } else {
        setError(data.error || 'Неверный логин или пароль');
      }
    } catch (err) {
      setError('Ошибка соединения с сервером');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col justify-center items-center h-100 gap-4">
      <Text content="Authorization" />
      
      <div className="flex flex-col justify-center items-center gap-4">
        <Input 
          placeholder="Type login" 
          inputType="primary"
          value={login}
          onChange={(e) => setLogin(e.target.value)}
        />
        <Input 
          placeholder="Type password" 
          inputType="primary"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      
      {error && (
        <div className="text-red-500 text-sm">
          {error}
        </div>
      )}
      
      <Button 
        color="primary" 
        size="small" 
        title={loading ? "Loading..." : "Submit"}
        disabled={loading}
        onClick={handleLogin}
      />

      <p className='font nunito'>Нет аккаунта?</p>
      <Link to="/registration">Зарегистрироваться</Link>
    </div>
  );
};

export default Authorization;