"use client";
import { useState } from "react";


type User = {
    id:number;
    name:string;
    username:string;
}
export default function Filter({users}:{users:User[]}) {
    const [searchTerm, setSearchTerm] = useState("");
    const filteruser = users.filter((user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>

            <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            <ul>
                {filteruser.map((user:User)=>(
                    <li key={user.id}>{user.name}</li>
                ))}
            </ul>

        </div>
    );
}