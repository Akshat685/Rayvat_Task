import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import {
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Box,
    CircularProgress,
    Alert,
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import { createProduct, updateProduct } from '../../redux/productSlice';

const ProductForm = ({ onClose, initialData = null }) => {
    const [formData, setFormData] = useState(
        initialData
            ? {
                  title: initialData.title || '',
                  price: initialData.price || '',
                  category: initialData.category || '',
                  description: initialData.description || '',
                  stock: initialData.stock || '',
                  id: initialData.id,
              }
            : {
                  title: '',
                  price: '',
                  category: '',
                  description: '',
                  stock: '',
              }
    );
    const dispatch = useDispatch();
    const { loading, error } = useSelector((state) => state.products);

    useEffect(() => {
        if (initialData) {
            setFormData({
                title: initialData.title || '',
                price: initialData.price || '',
                category: initialData.category || '',
                description: initialData.description || '',
                stock: initialData.stock || '',
                id: initialData.id,
            });
        }
    }, [initialData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const validateForm = () => {
        if (!formData.title?.trim()) {
            toast.warning('⚠️ Product title is required');
            return false;
        }
        if (formData.price === '' || isNaN(parseFloat(formData.price)) || parseFloat(formData.price) <= 0) {
            toast.warning('⚠️ Valid price is required');
            return false;
        }
        if (!formData.category?.trim()) {
            toast.warning('⚠️ Category is required');
            return false;
        }
        if (formData.stock === '' || isNaN(parseInt(formData.stock)) || parseInt(formData.stock) < 0) {
            toast.warning('⚠️ Valid stock is required');
            return false;
        }
        return true;
    };

    const handleSubmit = async () => {
        if (!validateForm()) return;

        const productPayload = {
            title: formData.title,
            price: parseFloat(formData.price),
            category: formData.category,
            description: formData.description,
            stock: parseInt(formData.stock, 10),
        };

        if (initialData?.id) {
            const result = await dispatch(updateProduct({ id: initialData.id, data: productPayload }));
            if (result.type.endsWith('/fulfilled')) {
                toast.dismiss();
                toast.success(' Product updated successfully!');
                onClose();
            } else {
                toast.dismiss();
                toast.error(result.payload || result.error?.message || '❌ Failed to update product');
            }
        } else {
            const result = await dispatch(createProduct(productPayload));
            if (result.type.endsWith('/fulfilled')) {
                toast.dismiss();
                toast.success(' Product created successfully!');
                onClose();
            } else {
                toast.dismiss();
                toast.error(result.payload || result.error?.message || '❌ Failed to create product');
            }
        }
    };

    return (
        <>
            <DialogTitle sx={{ fontWeight: 'bold', fontSize: '18px', backgroundColor: '#f5f7fa' }}>
                {initialData?.id ? '✏️ Edit Product' : '➕ Add New Product'}
            </DialogTitle>
            <DialogContent sx={{ py: 3 }}>
                {error && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {error}
                    </Alert>
                )}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <TextField
                        fullWidth
                        label="Product Title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                        variant="outlined"
                        size="small"
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                '&:hover fieldset': {
                                    borderColor: '#1976d2',
                                },
                            },
                        }}
                    />
                    <TextField
                        fullWidth
                        label="Price ($)"
                        name="price"
                        type="number"
                        inputProps={{ step: '0.01', min: '0' }}
                        value={formData.price}
                        onChange={handleChange}
                        required
                        variant="outlined"
                        size="small"
                    />
                    <TextField
                        fullWidth
                        label="Category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                        variant="outlined"
                        size="small"
                    />
                    <TextField
                        fullWidth
                        label="Description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        multiline
                        rows={3}
                        variant="outlined"
                    />
                    <TextField
                        fullWidth
                        label="Stock (units)"
                        name="stock"
                        type="number"
                        inputProps={{ min: '0' }}
                        value={formData.stock}
                        onChange={handleChange}
                        required
                        variant="outlined"
                        size="small"
                    />
                </Box>
            </DialogContent>
            <DialogActions sx={{ p: 2, backgroundColor: '#f5f7fa' }}>
                <Button type="button" onClick={onClose} disabled={loading} startIcon={<CancelIcon />}>
                    Cancel
                </Button>
                <Button
                    type="button"
                    onClick={handleSubmit}
                    variant="contained"
                    disabled={loading}
                    startIcon={<SaveIcon />}
                    sx={{
                        background: 'linear-gradient(45deg, #1976d2 30%, #1565c0 90%)',
                        color: 'white',
                    }}
                >
                    {loading ? <CircularProgress size={24} /> : 'Save'}
                </Button>
            </DialogActions>
        </>
    );
};

export default ProductForm;