
import { Input } from "../components/Input"
import { Button } from "../components/Button"
import { useRef } from "react";
import axios from "axios";
import { BACKEND_URL } from "../config";   // importing your backend_url "http://localhost:3000"
import { useNavigate } from "react-router-dom"; // let you programatically navigate b/w routes inside your React componenet

export function Signup(){
     // userRef ka datatype = HTMLInputElement cuz we are accessing DOM element which is an html input element
    const usernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();

    async function signup(){
        const username = usernameRef.current?.value;  // ? cuz ts error showing this value can be null cuz we set useRef initially to null
        const password = passwordRef.current?.value;
        // axios.post(`${BACKEND_URL}`)
            // or 👇  giving link and the body
        await axios.post(BACKEND_URL + "/api/v1/signup", {
                username,
                password
        })
        navigate("/signin");  //only /signin and not /api/v1/signin because these signup , signin and dashboard are in same folder , so directly accessing them
        alert("You have signed up!")
    }

    return <div className="h-screen w-screen bg-gray-200 flex justify-center items-center">
        <div className="bg-white rounded p-8 flex flex-col border rounded-xl min-w-48 ">
            <Input ref = {usernameRef} placeholder="Username" />
            <Input ref = {passwordRef} placeholder="Password" />
            <div>
                <Button onClick = {signup} loading ={false} variant = "primary" size = "md" text = "Signup" fullWidth = {true}  />  
                {/* // boolean value {} ismain pass krni hoti hain */}
            </div>
        </div>
    </div>
}