
import '../App.css'
import { Button } from '../components/Button'
import { Card } from '../components/card'
import { CreateContentModal } from '../components/CreateComponentModal'
import { Sidebar } from '../components/Sidebar'
import { PlusIcon } from '../icons/PlusIcon'
import { ShareIcon } from '../icons/ShareIcon'
import {useState, useEffect} from 'react'
import { useContent } from '../hooks/useContent'
import { BACKEND_URL } from '../config'
import axios from "axios"


function Dashboard() {
    const [modelOpen, setModelOpen] = useState(false);
    const {contents, refresh} = useContent();                       // ye cheez samajhna padega fir se

    useEffect(() => {
      refresh();
    }, [modelOpen])

 return (   // you can pass react component as a prop
  <div>
    <Sidebar />
    <div className = "p-4 ml-74 min-h-screen bg-gray-200">
      <CreateContentModal open = {modelOpen} onClose ={() => {
        setModelOpen(false);
      }}/>

      <div  className ={"flex p-2 justify-end"}>
          <Button onClick = {() => {setModelOpen(true)}} startIcon={<PlusIcon size = {'md'}/>} variant = "primary" size = "md" text = "Add Content" ></Button>
          <Button onClick = {async() => {
            const response = await axios.post(BACKEND_URL + "/api/v1/brain/share",{
              share:true
            },{
              headers: {
                "Authorization" : localStorage.getItem("token")
              }
            });
            const shareUrl = `http://localhost:5173/share/${response.data.hash}`;
            alert(shareUrl);
          }} startIcon = {<ShareIcon size = {"md"}/>} variant = "secondary" size = "md" text = "Share brain" ></Button>
      </div>
      <div className = "flex gap-4 flex-wrap">
        {/* <Card type = "youtube" link='https://youtu.be/cGigE7bW8c8?si=kpMbHnYocfEChdca' title='Youtube'/> */}
        {contents.map(({type,link,title}) => <Card
          type = {type}
          link = {link}
          title = {title} />)}
      </div>
    </div> 
  </div>
  
 )
}

export default Dashboard
