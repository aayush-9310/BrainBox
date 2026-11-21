

import { Input } from "../components/Input"
import { Button } from "../components/Button"
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";


export function Signin(){
    // userRef ka datatype = HTMLInputElement cuz we are accessing DOM element which is an html input element
    const passwordRef = useRef<HTMLInputElement>(null);
    const usernameRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();

    async function signin(){
        const username = usernameRef.current?.value;  // ? cuz ts error showing this value can be null cuz we set useRef initially to null
        const password = passwordRef.current?.value;
        // axios.post(`${BACKEND_URL}`)
            // or 👇  giving link and the body
        const response = await axios.post(BACKEND_URL + "/api/v1/signin", {
                username,
                password
        })
        const jwt = response.data.token;
        localStorage.setItem("token", jwt);
        navigate("/dashboard"); //only /dashboard and not /api/v1/dashboard because these signup , signin and dashboard are in same folder , so directly accessing them
    }

    return <div className="h-screen w-screen bg-gray-200 flex justify-center items-center">
        <div className="bg-white rounded p-8 flex flex-col border rounded-xl min-w-48 ">
            <Input ref = {usernameRef} placeholder="Username" />
            <Input ref = {passwordRef} placeholder="Password" />
            <div>
                <Button onClick = {signin} loading ={false} variant = "primary" size = "md" text = "Signin" fullWidth = {true}  />  
                {/* // boolean value {} ismain pass krni hoti hain */}
            </div>
        </div>
    </div>
}
