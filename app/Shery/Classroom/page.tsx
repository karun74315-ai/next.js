// import { useRestartServer } from "next/dist/next-devtools/dev-overlay/components/errors/error-overlay-toolbar/use-restart-server";


type user = {
    id:number;
    name: string;
    username: string;

}

export default async function Classroom(){
    const response = await fetch('https://jsonplaceholder.typicode.com/users/1')
    const user = await response.json()

    return(
        <div>
           <h1> hello </h1>
           <p> This is classroom page</p>
           <ul>
            {user.map((user:user)=>(
                <li key={user.id}>{user.name}</li>
            ))}
           </ul>

        </div>
    )
}