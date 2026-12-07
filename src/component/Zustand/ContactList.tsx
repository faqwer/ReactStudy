import React, { useState } from 'react'
import phoneBookStore from '../../stores/phoneBookStore'
import { TextField } from '@mui/material'

const ContactList = () => {
  const { phoneBook } = phoneBookStore()
  const [name, setName] = useState('')

  return (
    <div>
      <TextField
        id="search"
        label="검색"
        variant="standard"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      {phoneBook.map((item) =>
        item.name.includes(name) ? (
          <div key={item.id}>
            <p>{item.name}</p>
            <p>{item.phoneNumber}</p>
          </div>
        ) : (
          ''
        ),
      )}
    </div>
  )
}

export default ContactList
