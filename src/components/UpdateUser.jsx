import React from 'react';
import { useLoaderData } from 'react-router';

const UpdateUser = () => {

    const user = useLoaderData()
    console.log(user);
    const handleUpdateUser = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        console.log(name, email)

        const updateUser = { name, email }

        // send data to the server
        fetch(`http://localhost:3000/users/${user._id}`, {
            method: 'PATCH',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updateUser)
        })
            .then(res => res.json())
            .then(data => {
                console.log('After update', data);
                if(data.modifiedCount){
                    alert("Update a user succesfully")
                }
            })
    }
    return (
        <div>
            <h2>Update a user</h2>
            <form onSubmit={handleUpdateUser}>
                <input type="text" name="name" id="" placeholder='name' />
                <br />
                <input type="email" name="email" id="" placeholder='email' />
                <br />
                <input type="submit" value="Update User" />
            </form>
        </div>
    );
};

export default UpdateUser;