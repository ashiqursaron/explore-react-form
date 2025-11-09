import React, { useState } from 'react';

const ControlledField = () => {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');


    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(name, email, password);
        if(password.length < 6){
            setError('6 characters or longer passwords needed.');
        }
        else{
            setError('');
        }
    }
    const handleNameChange = e => {
        setName(e.target.value)
    }

    const handleEmailChange = e => {
        setEmail(e.target.value);
    }

    const handlePasswordOnChange = e => {
        console.log(e.target.value);
        setPassword(e.target.value);
        console.log('submitted');
        if(password.length < 6 ){
            setError('Password must be 6 characters or longer.');
        }
        else{
            setError('');
        }
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" onChange={handleEmailChange} defaultValue={name} placeholder='name'/>
                <br />
                <input type="email" onChange={handleEmailChange} defaultValue={email} name="email" placeholder='Email' required/>
                <br />
                <input type="password" onChange={handlePasswordOnChange} defaultValue={password} name='password'  placeholder='Password' required/>
                <br />
                <input type="submit" value="Submit" />
            </form>
            <p style={{color: 'red'}}>
                <small>{error}</small>
            </p>
        </div>
    );
};

export default ControlledField;