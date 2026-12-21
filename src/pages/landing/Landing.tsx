import { baseURL } from "../../libs/config"

fetch(`${baseURL}/users`)
  .then(res => res.json())
  .then(console.log)


function Landing() {
  return (
    <div>
      landing
    </div>
  )
}

export default Landing
