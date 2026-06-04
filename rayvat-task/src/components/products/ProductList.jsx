import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
    Container,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Button,
    Box,
    Typography,
    CircularProgress,
    Alert,
    Paper,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Chip,
    InputAdornment,
    TextField,
    Pagination,
} from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import SearchIcon from '@mui/icons-material/Search';
import { fetchProducts, deleteProduct, clearError } from '../../redux/productSlice';
import { logout } from '../../redux/authSlice';
import ProductForm from './ProductForm';

const ProductList = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { items, total, loading, error } = useSelector((state) => state.products);
    const { user } = useSelector((state) => state.auth);
    const [openForm, setOpenForm] = useState(false);
    const [deleteConfirm, setDeleteConfirm] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [page, setPage] = useState(1);
    const rowsPerPage = 20;

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    const handleDelete = async (id) => {
        const result = await dispatch(deleteProduct(id));
        if (result.type.endsWith('/fulfilled')) {
            toast.dismiss();
            toast.success(' Product deleted successfully!');
            setDeleteConfirm(null);
        } else {
            toast.dismiss();
            toast.error(result.payload || result.error?.message || '❌ Failed to delete product');
        }
    };

    const handleLogout = () => {
        dispatch(logout());
        toast.info('👋 Logged out successfully');
        navigate('/login');
    };

    const filteredItems = items.filter((product) =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const pageCount = Math.max(1, Math.ceil(filteredItems.length / rowsPerPage));
    const paginatedItems = filteredItems.slice((page - 1) * rowsPerPage, page * rowsPerPage);

    useEffect(() => {
        setPage(1);
    }, [searchTerm, filteredItems.length]);

    if (!user) {
        navigate('/login');
        return null;
    }

    return (
        <Container maxWidth="lg" sx={{ py: 4, backgroundColor: '#f5f7fa', minHeight: '100vh' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1976d2', mb: 1 }}>
                        📦 Products Dashboard
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                        Manage your products efficiently
                    </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => setOpenForm(true)}
                        sx={{
                            background: 'linear-gradient(45deg, #4caf50 30%, #45a049 90%)',
                            color: 'white',
                            fontWeight: 'bold',
                        }}
                    >
                        Add Product
                    </Button>
                    <Button
                        variant="outlined"
                        endIcon={<LogoutIcon />}
                        onClick={handleLogout}
                        sx={{ borderColor: '#dc004e', color: '#dc004e' }}
                    >
                        Logout
                    </Button>
                </Box>
            </Box>

            <Box sx={{ mb: 3, display: 'flex', gap: 2, alignItems: 'center' }}>
                <TextField
                    fullWidth
                    placeholder="🔍 Search products by name or category..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    variant="outlined"
                    size="small"
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon />
                            </InputAdornment>
                        ),
                    }}
                />
                <Chip
                    label={`Total: ${total}`}
                    color="primary"
                    icon={<Typography sx={{ ml: 1 }}>📊</Typography>}
                    sx={{ px: 2, py: 3, fontSize: '16px', fontWeight: 'bold' }}
                />
            </Box>

            {error && (
                <Alert
                    severity="error"
                    onClose={() => dispatch(clearError())}
                    sx={{ mb: 3 }}
                    icon="❌"
                >
                    {error}
                </Alert>
            )}

            {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', p: 6 }}>
                    <CircularProgress size={50} />
                </Box>
            ) : (
                <>
                    <TableContainer component={Paper} sx={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)' }}>
                        <Table>
                            <TableHead sx={{ backgroundColor: '#1976d2' }}>
                                <TableRow>
                                    <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>ID</TableCell>
                                    <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Product Name</TableCell>
                                    <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Price</TableCell>
                                    <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Category</TableCell>
                                    <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Stock</TableCell>
                                    <TableCell align="center" sx={{ color: 'white', fontWeight: 'bold' }}>Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {paginatedItems.map((product) => (
                                    <TableRow
                                        key={product.id}
                                        hover
                                        sx={{
                                            '&:hover': {
                                                backgroundColor: '#f0f7ff',
                                                transition: 'all 0.2s ease',
                                            },
                                        }}
                                    >
                                        <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>{product.id}</TableCell>
                                        <TableCell sx={{ maxWidth: 200, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                            {product.title}
                                        </TableCell>
                                        <TableCell sx={{ fontWeight: 'bold', color: '#4caf50' }}>
                                            ${typeof product.price === 'string' ? parseFloat(product.price).toFixed(2) : product.price.toFixed(2)}
                                        </TableCell>
                                        <TableCell>
                                            <Chip
                                                label={product.category}
                                                size="small"
                                                variant="outlined"
                                                sx={{ backgroundColor: '#e3f2fd' }}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <Chip
                                                label={`${product.stock} units`}
                                                size="small"
                                                color={product.stock > 20 ? 'success' : 'warning'}
                                                variant="filled"
                                            />
                                        </TableCell>
                                        <TableCell align="center">
                                            <Button
                                                size="small"
                                                variant="outlined"
                                                startIcon={<VisibilityIcon />}
                                                onClick={() => navigate(`/products/${product.id}`)}
                                                sx={{ mr: 1, color: '#1976d2', borderColor: '#1976d2' }}
                                            >
                                                View
                                            </Button>
                                            <Button
                                                size="small"
                                                variant="outlined"
                                                startIcon={<DeleteIcon />}
                                                color="error"
                                                onClick={() => setDeleteConfirm(product.id)}
                                            >
                                                Delete
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2, px: 2 }}>
                        <Typography variant="body2" color="textSecondary">
                            Showing {paginatedItems.length === 0 ? 0 : (page - 1) * rowsPerPage + 1} - {(page - 1) * rowsPerPage + paginatedItems.length} of {filteredItems.length} products
                        </Typography>
                        <Pagination
                            count={pageCount}
                            page={page}
                            onChange={(event, value) => setPage(value)}
                            color="primary"
                            shape="rounded"
                        />
                    </Box>
                </>
            )}

            <Dialog open={openForm} onClose={() => setOpenForm(false)} maxWidth="sm" fullWidth>
                <ProductForm onClose={() => setOpenForm(false)} />
            </Dialog>

            <Dialog
                open={!!deleteConfirm}
                onClose={() => setDeleteConfirm(null)}
                PaperProps={{
                    sx: {
                        borderRadius: 2,
                        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
                    },
                }}
            >
                <DialogTitle sx={{ fontWeight: 'bold', fontSize: '18px' }}>🗑️ Delete Product?</DialogTitle>
                <DialogContent sx={{ py: 2 }}>
                    <Typography color="textSecondary">
                        Are you sure you want to delete this product? This action cannot be undone.
                    </Typography>
                </DialogContent>
                <DialogActions sx={{ p: 2 }}>
                    <Button onClick={() => setDeleteConfirm(null)} variant="outlined">
                        Cancel
                    </Button>
                    <Button
                        onClick={() => handleDelete(deleteConfirm)}
                        color="error"
                        variant="contained"
                        startIcon={<DeleteIcon />}
                    >
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default ProductList;