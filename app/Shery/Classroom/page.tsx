import Filter from "@/app/components/filter";
import { Suspense } from "react";
import Loading from "./loading";


async function UserList() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
        throw new Error(`Failed to fetch users: ${response.status}`);
    }

    const users = await response.json();
    
    return (
        <Filter users={users}/>
    );
}

export default function Classroom() {
    return(
        <div>
            <h1>classroom</h1>
            <Suspense fallback={<p><Loading /></p>}>
                <UserList />
            </Suspense>
        </div>
    )
}