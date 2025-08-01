import { useState } from "react";
import axios from 'axios'
import * as XLSX from 'xlsx';


function App() {

  const [msg, setmsg] = useState("")
  const [status, setstatus] = useState(false)
  const [emaillist,setemaillist] = useState([])

  const handlemsg = (event) => {
    setmsg(event.target.value)

  }

  const handlefile = (event) => {
    const file = event.target.files[0]
    console.log(file)
    const reader = new FileReader()
    reader.onload = function (event) {

      const data = event.target.result
      const workbook = XLSX.read(data, { type: "binary" });
      const sheetName = workbook.SheetNames[0]
      const worksheet = workbook.Sheets[sheetName]
      const emaillist = XLSX.utils.sheet_to_json(worksheet, { header: 'A' })
      const totalmail = emaillist.map(function(item){return item.A})
      console.log(totalmail)
      setemaillist(totalmail)
    }
    reader.readAsBinaryString(file)
  }

  function send() {
    setstatus(true)
    axios.post('http://localhost:5000/sendmail', { msg: msg,emaillist:emaillist })
      .then(function (data) {
        if (data.data == true) {
          alert("Email sent successfully")
          setstatus(false)
        } else {
          alert("Failed to send email")
          console.log(data)
        }
      })
  }

  return (
    <div>
      <div className="bg-blue-950 text-white text-center px-4 py-3">
        <h1 className="text-2xl font-medium">BulkMail</h1>
      </div>

      <div className="bg-blue-800 text-white text-center px-4 py-3">
        <h1 className="font-medium">We can help your business with sending multiple emails at once</h1>
      </div>

      <div className="bg-blue-600 text-white text-center px-4 py-3">
        <h1 className="font-medium">Drag and Drop</h1>
      </div>

      <div className="bg-blue-400 text-center px-4 py-3 flex flex-col items-center">
        <textarea onChange={handlemsg} value={msg} className="w-[80%] h-32 px-2 border border-black rounded-md outline-none" placeholder="Enter the email text..."></textarea>
        <div className="border-4 border-dashed mt-4 mb-5 px-3 py-3">
           <input type="file" onChange={handlefile}></input>
        </div>
        <p>Total Emails in the file: {emaillist.length}</p>
        <button onClick={send} className="w-fit bg-blue-950 text-white px-3 py-2 border rounded-md outline-none border-none mt-3">
          {status ? "Sending..." : "Send"}</button>
      </div>
      <div className="bg-blue-300 text-white text-center px-6 py-8">

      </div>
      <div className="bg-blue-100 text-white text-center px-6 py-8">

      </div>
    </div>
  );
}

export default App;
