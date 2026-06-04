import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
    Container,
    Card,
    CardContent,
    Typography,
    Button,
    Box,
    CircularProgress,
    Alert,
    Dialog,
} from '@mui/material';
import { productService } from '../../services/productService';
import ProductForm from './ProductForm';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const reduxProduct = useSelector((state) => 
        state.products.items.find(p => p.id === parseInt(id))
    );
    
    const [product, setProduct] = useState(reduxProduct || null);
    const [loading, setLoading] = useState(!reduxProduct);
    const [error, setError] = useState(null);
    const [openEdit, setOpenEdit] = useState(false);

    useEffect(() => {
        if (reduxProduct) {
            setProduct(reduxProduct);
            setLoading(false);
            return;
        }

        const fetchProduct = async () => {
            try {
                const data = await productService.getProductById(id);
                setProduct(data);
                setError(null);
            } catch (err) {
                setError(err.message || 'Failed to load product');
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id, reduxProduct]);

    useEffect(() => {
        if (reduxProduct) {
            setProduct(reduxProduct);
        }
    }, [reduxProduct]);

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return (
            <Container maxWidth="md" sx={{ py: 4 }}>
                <Alert severity="error">{error}</Alert>
            </Container>
        );
    }

    if (!product) {
        return (
            <Container maxWidth="md" sx={{ py: 4 }}>
                <Alert severity="warning">Product not found</Alert>
            </Container>
        );
    }

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Card sx={{ boxShadow: 4, borderRadius: 3, overflow: 'hidden' }}>
                <CardContent sx={{ p: 4, background: '#fff' }}>
                    <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2', mb: 2 }}>
                        {product.title}
                    </Typography>
                    <Typography color="textSecondary" gutterBottom sx={{ mb: 1 }}>
                        Category: <strong>{product.category}</strong>
                    </Typography>
                    <Typography variant="h5" color="primary" gutterBottom sx={{ mb: 2, fontWeight: 'bold' }}>
                        ${typeof product.price === 'string' ? parseFloat(product.price).toFixed(2) : product.price.toFixed(2)}
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#555', lineHeight: 1.8, mb: 3 }}>
                        {product.description}
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 3 }}>
                        <Box sx={{ p: 2, backgroundColor: '#f0f4ff', borderRadius: 2, minWidth: 180 }}>
                            <Typography variant="subtitle2" color="textSecondary">
                                📦 Stock Available
                            </Typography>
                            <Typography variant="h6" sx={{ fontWeight: 'bold', mt: 1 }}>
                                {product.stock} units
                            </Typography>
                        </Box>
                        <Box sx={{ p: 2, backgroundColor: '#f7f7f7', borderRadius: 2, minWidth: 180 }}>
                            <Typography variant="subtitle2" color="textSecondary">
                                ⭐ Rating
                            </Typography>
                            <Typography variant="h6" sx={{ fontWeight: 'bold', mt: 1 }}>
                                {product.rating ?? 'N/A'}
                            </Typography>
                        </Box>
                    </Box>
                    <Box sx={{ mt: 2, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                        <Button
                            variant="contained"
                            onClick={() => setOpenEdit(true)}
                            sx={{ background: 'linear-gradient(45deg, #1976d2 30%, #1565c0 90%)', color: 'white' }}
                        >
                            ✏️ Edit
                        </Button>
                        <Button variant="outlined" onClick={() => navigate('/products')}>
                            ← Back to List
                        </Button>
                    </Box>
                </CardContent>
            </Card>

            <Dialog
                open={openEdit}
                onClose={() => setOpenEdit(false)}
                maxWidth="sm"
                fullWidth
                PaperProps={{ sx: { borderRadius: 3 } }}
            >
                <ProductForm initialData={product} onClose={() => setOpenEdit(false)} />
            </Dialog>
        </Container>
    );
};

export default ProductDetail;