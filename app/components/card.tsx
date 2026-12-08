// props
type CardProps = {
    title: string;
    Description?: string;
}



export default function Card({ title, Description }: CardProps) {
    return( 
        <div>
            <h1>{title}</h1>
            {Description && <p>{Description}</p>}
        </div>
    )
}