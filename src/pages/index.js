import { useRouter } from "next/router";
import { useState } from "react"

export default function Login() {
    // const [email, setEmail] = useState('');
    // const [password, setPassword] = useState('');
    const router = useRouter();

    const [state, setState] = useState({
        email: '',
        password: '',
    });

    function handleOnChangeInput(event) {
        setState({
            ...state,
            [event.target.name]: event.target.value
        })
    }

    function handleButtonOnSubmit() {
        console.log(state);
        router.push('/dashboard');
    }

    return (
        <div>
            <form className="p-4">
                <div>Login</div>
                <br/>
                <label>Email:</label>
                <br/>
                {state.email}
                <br/>
                <input 
                    onChange={handleOnChangeInput}
                    value={state.email}
                    className="border-1 border-black"
                    name="email"
                    type="text"
                    autoComplete="off"
                    required
                />
                <br/>
                <label>Password:</label>
                <br/>
                <input 
                    onChange={handleOnChangeInput}
                    value={state.password}
                    className="border-1 border-black"
                    name="password"
                    type="password"
                    required
                />
                <br/>
                <button 
                    type="button"
                    onClick={handleButtonOnSubmit}
                    className="border-1 border-black mt-2 p-2">
                    Login
                </button>
            </form>
        </div>
    )
}