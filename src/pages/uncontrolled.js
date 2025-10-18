

export default function Uncontrolled() {

    function handleOnSubmit(event) {
        event.preventDefault();
        console.log(event.target.email.value, event.target.password.value);
    }

    return (
        <div>
            <form 
                onSubmit={handleOnSubmit}
                className="p-4">
                <div>Login</div>
                <br/>
                <label>Email:</label>
                <br/>
                <input 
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
                    className="border-1 border-black"
                    name="password"
                    type="password"
                    required
                />
                <br/>
                <button className="border-1 border-black mt-2 p-2">
                    Login
                </button>
            </form>
        </div>
    )
}