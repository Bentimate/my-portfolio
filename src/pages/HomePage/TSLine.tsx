import './TSLine.css'

interface TSLineProps {
    heading: string;
    items: string[];
}
const TSLine = ({ heading, items }: TSLineProps) => {
    return (
        <div className='ts-line'>
            <h3>{heading}</h3>
            <ul className='tech-stack'>
                {items.map(x => {
                    return <li>{x}</li>
                })}
            </ul>
        </div>
    );
}
 
export default TSLine;