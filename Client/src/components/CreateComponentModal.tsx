import {useState} from 'react'
import { CrossIcon } from '../icons/CrossIcon'
import { Button } from './Button'
import { Input } from './Input'
import { useRef } from 'react'
import axios from 'axios';
import { BACKEND_URL } from '../config'


 // 👇 ye to isne padhaya hi nhi tha
enum ContentType{
    Youtube = "Youtube",
    Twitter = "twitter",
    Facebook = "facebook",
    LinkedIn = "LinkedIn",
    Instagram = "Instagram"
}

// controlled component
export function CreateContentModal({open, onClose}){

    const titleRef = useRef<HTMLInputElement>(null);
    const linkRef = useRef<HTMLInputElement>(null);
    const [type, setType] = useState(ContentType.Youtube);

    async function addContent(){
        const title = titleRef.current?.value;
        const link = linkRef.current?.value;

        await axios.post(BACKEND_URL + "/api/v1/content",{
            title : title,
            link : link,
            type : type,
        }, {
            headers : {
                "Authorization": localStorage.getItem("token")            
            }
        })
        onClose();    // closes when you click submit button
    }

    // Open ka use yahan ho rha h bhai 👇
        // if open == false hua to ye kuch render nhi karega

    return <div>

        {open && <div>
            <div onClick = {onClose} className='overlay w-screen h-screen bg-slate-500 opacity-80 fixed top-0 left-0 flex justify-center'>
         
             </div>

            <div onClick={(e) => e.stopPropagation()}
 className='w-screen h-screen fixed left-0 flex justify-center'>
                <div className = "flex flex-col justify-center ">
                    <span className =" bg-white opacity-100 rounded-lg p-2">
                        <div className = "flex justify-end cursor-pointer">
                            <div onClick = {onClose}>
                                <CrossIcon size = "md" />
                            </div>
                        </div>
                        <div>
                            <Input ref = {titleRef} placeholder = {"Title"}/>
                            <Input ref = {linkRef} placeholder = {"Link"}/>
                        </div>
                        <div>
                            <h1>Type</h1>
                            <div className = "flex justify-center gap-1 p-2">
                                <Button size = "sm" text = "Youtube" variant = {type === ContentType.Youtube ? "primary":"secondary"} onClick ={() =>{ setType(ContentType.Youtube)}} />
                                <Button size = "sm" text = "Twitter" variant = {type === ContentType.Twitter ? "primary":"secondary"} onClick ={() =>{ setType(ContentType.Twitter)}} />
                                <Button size = "sm" text = "Facebook" variant = {type === ContentType.Facebook ? "primary":"secondary"} onClick ={() =>{ setType(ContentType.Facebook)}} />
                                <Button size = "sm" text = "Instagram" variant = {type === ContentType.Instagram ? "primary":"secondary"} onClick ={() =>{ setType(ContentType.Instagram)}} />
                                <Button size = "sm" text = "LinkedIn" variant = {type === ContentType.LinkedIn ? "primary":"secondary"} onClick ={() =>{ setType(ContentType.LinkedIn)}} />
                            </div>
                        </div>
                        <div className = "flex justify-center">
                            <Button onClick = {addContent} variant = "primary" text="Submit" size = "sm"/>
                        </div>
                    </span>
                </div>
            </div>

           

            
        </div>}
        
    </div>
}

