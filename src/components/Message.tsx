import {faker} from '@faker-js/faker';
    const Message = ({text}: {text: string}) => {
        const name = faker.person.fullName();

        //BUG: Name regens every new message. old messages shopuld retain their name
        return<>
        <p className="message">
            {text} - {name}
        </p>
        </>
    };
export default Message