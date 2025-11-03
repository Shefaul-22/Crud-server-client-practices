import React, { use, useState } from 'react';
import User from './UserDetails';
import { Link } from 'react-router';

const Users = ({ usersPromise }) => {

    const initialUsers = use(usersPromise)
    console.log(initialUsers)
    const [users, setUsers] = useState(initialUsers)

    const handleUser = e => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        console.log(name, email);

        const newUser = { name, email }

        // save this user data to the database (via server)
        fetch('http://localhost:3000/users', {
            method: 'POST',
            headers: {
                'content-type': 'application/json',

            },
            body: JSON.stringify(newUser)

        })
            .then(res => res.json())
            .then(data => {
                console.log('After saving user', data);
                if (data.insertedId) {
                    newUser._id = data.insertedId;
                    const newUsers = [...users, newUser];
                    setUsers(newUsers)
                    alert('users added successfully');
                    e.target.reset();
                }
            })

    }

    const handleDeleteUser = (id) => {
        console.log('user deleted',id);

        fetch(`http://localhost:3000/users/${id}`,{
            method: 'DELETE'
        })
        .then(res => res.json())
        .then(data => {
            console.log('After delete', data);
            if(data.deletedCount){
                alert('Deleted successfully')
                const remainingUsers = users.filter(user => user._id !== id);
                setUsers(remainingUsers);
            }
        
        })

    }
    return (
        <div>
            <h3>Users: {users.length}</h3>
            <form onSubmit={handleUser}>
                <input type="text" name="name" id="" placeholder='Your Name' />
                <br />
                <input type="email" name="email" id="" placeholder='Your email' />
                <br />
                <input type="submit" value="Add User" id="" />

            </form>

            <div>
                {
                    users.map(user => <p key={user._id} >Name: {user.name} Email: {user.email}

                    <Link to={`/users/${user._id}`}> Details </Link>
                    <Link to = {`/update/${user._id}`}> Edit</Link>

                        <button onClick={() => handleDeleteUser(user._id)}>X</button>
                    </p>

                    )
                }
            </div>
        </div>
    );
};

export default Users;