
import { useEffect, useState } from "react";
import { BACKEND_URL } from "../config";
import axios from 'axios';

export function useContent(){
      const [contents, setContents] = useState([]);

      function refresh(){
        axios.get(BACKEND_URL + "/api/v1/content", {
            headers : {
                "Authorization" : localStorage.getItem("token")
            }
        }).then((response) => {                //{.then is using cuz useEffect can't have async} 
                setContents(response.data.content)
            })
      }

      //refresh the content in every ten seconds and also cleanup the previous interval
      useEffect(() =>{
        refresh()
        let interval = setInterval(() =>{
            refresh()
        }, 10 * 1000)

        return() => {
            clearInterval(interval);
        }
      },[])

      return {contents,refresh};
}

 