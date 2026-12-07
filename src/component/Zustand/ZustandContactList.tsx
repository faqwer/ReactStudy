import { Grid } from '@mui/material'
import React from 'react'
import ContactForm from './ContactForm'
import ContactList from './ContactList'

const ZustandContactList = () => {
  return (
    <Grid container spacing={2}>
      <Grid size={6}>
        <ContactForm />
      </Grid>
      <Grid size={6}>
        <ContactList />
      </Grid>
    </Grid>
  )
}

export default ZustandContactList
