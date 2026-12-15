type ProfilePageProps = {
     params: Promise<{ name : string}>
}

export default async function RohanProfilePage({params}:ProfilePageProps){

     const users =[ {
        id:1,
        name:"Rohan",
        email:"rohan@gmai.com",
        bio:"web dev"
     },
     {
        id:2,
        name:"Bhanu",
        email:"bhanu@gmai.com",
        bio:"java dev"
     },
     {
        id:3,
        name:"Nikhil",
        email:"nikhil@gmai.com",
        bio:"mern dev"
     }

    ]

   const pageParams = await params


   const username = pageParams.name


   const user = users.find((user)=> user.name.toLowerCase() === username.toLowerCase())


    return(
       <main>
        <h1>{user?.name} Profile Page</h1>
        <p>{user?.email}</p>
        <p>{user?.bio}</p>
       </main>
    )
}