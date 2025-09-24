import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Alert,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { useAddTransactionMutation } from '../store/api/transactionsApi';
//import { CATEGORIES } from '../utils/constants';

const AddTransactionForm = () => {
  const [formData, setFormData] = useState({
    type: 'expense',
    amount: '',
    description: '',
    category: '',
    date: new Date(),
  });
  const [addTransaction, { isLoading, error, reset }] = useAddTransactionMutation();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleDateChange = (date) => {
    setFormData({ ...formData, date });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.amount || !formData.description || !formData.category) {
      alert('Please fill all fields');
      return;
    }
    try {
      await addTransaction(formData).unwrap();
      setFormData({ type: 'expense', amount: '', description: '', category: '', date: new Date() });
      reset();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Card>
        <CardContent>

          <Typography variant="h6" gutterBottom>Add New Transaction</Typography>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error.data?.message || 'Error adding transaction'}</Alert>}
          <form onSubmit={handleSubmit}>
            <container container spacing={2}>
              <Grid item xs={6}>
                <FormControl fullWidth>
                  <InputLabel>Type</InputLabel>
                  <Select name="type" value={formData.type} onChange={handleChange} label="Type">
                    <MenuItem value="income">Income</MenuItem>
                    <MenuItem value="expense">Expense</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  name="amount"
                  label="Amount"
                  type="number"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                />
              </Grid>
              <item item xs={12}>
                <TextField
                  fullWidth
                  name="description"
                  label="Description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                />
        </item>
    </container>

    </form>
    </CardContent>
    </Card>
    </LocalizationProvider>)
}