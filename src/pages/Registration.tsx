import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input";
import Text from "../components/Text";
import Button from "../components/Button";

const Registration = () => {
  const navigate = useNavigate();
    
    const [name, setName] = useState<string>('');
    const [surname, setSurname] = useState<string>('');
    const [phone, setPhone] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [login, setLogin] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [passwordAgain, setPasswordAgain] = useState<string>('');
    
    const [passwordError, setPasswordError] = useState<string>('');
    const [generalError, setGeneralError] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    
    const validatePassword = (pass: string): string => {
        if (pass.length < 6) {
            return 'Пароль должен содержать минимум 6 символов';
        }
        if (!/[A-Z]/.test(pass)) {
            return 'Пароль должен содержать хотя бы одну заглавную букву';
        }
        if (!/[0-9]/.test(pass)) {
            return 'Пароль должен содержать хотя бы одну цифру';
        }
        return '';
    };
    
    const doPasswordsMatch = (): boolean => {
        if (password !== passwordAgain) {
            setPasswordError('Пароли не совпадают');
            return false;
        }
        const validationError = validatePassword(password);
        if (validationError) {
            setPasswordError(validationError);
            return false;
        }
        setPasswordError('');
        return true;
    };
    
    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        setPassword(e.target.value);
        if (passwordAgain) {
            if (e.target.value !== passwordAgain) {
                setPasswordError('Пароли не совпадают');
            } else {
                const validationError = validatePassword(e.target.value);
                setPasswordError(validationError);
            }
        } else {
            setPasswordError('');
        }
    };
    
    const handlePasswordAgainChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        setPasswordAgain(e.target.value);
        if (password !== e.target.value) {
            setPasswordError('Пароли не совпадают');
        } else {
            const validationError = validatePassword(password);
            setPasswordError(validationError);
        }
    };
    
    const handleSubmit = async (): Promise<void> => {
        setGeneralError('');
        
        if (!doPasswordsMatch()) {
            return;
        }
        
        if (!name || !surname || !phone || !email || !login || !password) {
            setGeneralError('Пожалуйста, заполните все поля');
            return;
        }
        
        setIsLoading(true);
        
        try {
            const response = await fetch('http://localhost:5000/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: name,
                    surname: surname,
                    phone: phone,
                    email: email,
                    login: login,
                    password: password,
                    role: 'user'
                }),
            });
            
            const data = await response.json();
            
            if (data.success) {
                alert('Регистрация успешна! Теперь войдите в систему.');
                navigate('/login');
            } else {
                setGeneralError(data.error || 'Ошибка регистрации');
            }
        } catch (error) {
            setGeneralError('Ошибка подключения к серверу');
        } finally {
            setIsLoading(false);
        }
    };

  return (
        <div className='flex flex-col justify-center items-center gap-4 h-130'>
            <Text content="Регистрация"/>
            
            <Input 
                placeholder="Имя" 
                inputType="primary"
                value={name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
            />
            
            <Input 
                placeholder="Фамилия" 
                inputType="primary"
                value={surname}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSurname(e.target.value)}
            />
            
            <Input 
                placeholder="Номер телефона" 
                inputType="primary"
                value={phone}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPhone(e.target.value)}
            />
            
            <Input 
                placeholder="Email" 
                inputType="primary"
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            />
            
            <Input 
                placeholder="Логин" 
                inputType="primary"
                value={login}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLogin(e.target.value)}
            />
            
            <Input 
                placeholder="Пароль" 
                inputType="primary"
                value={password}
                onChange={handlePasswordChange}
            />
            
            <Input 
                placeholder="Повторите пароль" 
                inputType="primary"
                value={passwordAgain}
                onChange={handlePasswordAgainChange}
            />
            
            {passwordError && (
                <div className="text-red-500 text-sm mt-[-8px]">
                    {passwordError}
                </div>
            )}
            
            {generalError && (
                <div className="text-red-500 text-sm">
                    {generalError}
                </div>
            )}
            
            <Button 
                color="primary" size="small" title={isLoading ? "Регистрация..." : "Зарегистрироваться"} disabled={isLoading || !!passwordError}onClick={handleSubmit}
            />
        </div>
    );
};

export default Registration;
