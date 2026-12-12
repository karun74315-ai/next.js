import { Suspense } from "react";

type User = {
    id:number;
    name:string;
    username:string;
}

async function UserList() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
        throw new Error(`Failed to fetch users: ${response.status}`);
    }

    const users: User[] = await response.json();
    return (
        <ul>
            {users.map((user) => (
                <li key={user.id}>{user.name}</li>
            ))}
        </ul>
    );
}

export default function Classroom() {
    return(
        <div>
            <h1>classroom</h1>
            <Suspense fallback={<p>Loading users...</p>}>
                <UserList />
            </Suspense>
        </div>
    )
}