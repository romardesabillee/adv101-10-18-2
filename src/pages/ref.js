import { useEffect, useRef } from "react"


export default function Ref() {
    const refName = useRef();
    const count = useRef(0);

    useEffect(() => {
        // const name = document.getElementById('name');
        // name.addEventListener('click', () => {
        //     name.classList.add('text-red-900');
        //     name.classList.add('text-7xl');
        // });

        refName.current.addEventListener('click', () => {
            refName.current.classList.toggle('text-red-900');
            refName.current.classList.toggle('text-7xl');
        });
    }, []);

    function handleOnClickButton () {
        count.current += 1;
    }

    return (
        <div>
            <div ref={refName} id="name">John</div>
            <div className="text-7xl">{count.current}</div>
            <br/>
            <button onClick={handleOnClickButton}>Click me</button>
        </div>
    )
}