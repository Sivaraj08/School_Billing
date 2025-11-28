import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  AppBar,
  Toolbar,
  Button,
  TextField,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const StoreMasterReport = () => {
  const { storeName } = useParams();
  const navigate = useNavigate();
  const [view, setView] = useState("details");
  const [addProductDialog, setAddProductDialog] = useState(false);
  const [addBillDialog, setAddBillDialog] = useState(false);

  const [newProduct, setNewProduct] = useState({
    productName: "",
    quantity: "",
    cost: "",
  });

  const [newBill, setNewBill] = useState({
    studentName: "",
    rollNo: "",
    productId: "",
    quantity: "",
    dateTime: "",
  });

  const [storeReports, setStoreReports] = useState({
    "Store A": {
      details: [
        { storeId: 101, storeName: "Store A", contactName: "John", contactNumber: "1234567890" },
      ],
      products: [
        { productId: 0, productName: "Pencil", quantity: 100, cost: 10 },
        { productId: 1, productName: "Ink Pen", quantity: 100, cost: 50 },
        { productId: 2, productName: "Eraser", quantity: 50, cost: 5 },
      ],
      bills: [],
    },
    "Store B": {
      details: [
        { storeId: 102, storeName: "Store B", contactName: "Doe", contactNumber: "9876543210" },
      ],
      products: [],
      bills: [],
    },
  });

  const reportData = storeReports[storeName] || { details: [], products: [], bills: [] };

  const handleAddProduct = () => {
    const updatedReports = { ...storeReports };
    const newProductId = reportData.products.length
      ? reportData.products[reportData.products.length - 1].productId + 1
      : 0;

    updatedReports[storeName].products.push({
      productId: newProductId,
      ...newProduct,
      quantity: parseInt(newProduct.quantity),
      cost: parseInt(newProduct.cost),
    });

    setStoreReports(updatedReports);
    setAddProductDialog(false);
    setNewProduct({ productName: "", quantity: "", cost: "" });
  };

  const handleAddBill = () => {
    const updatedReports = { ...storeReports };
    const selectedProduct = reportData.products.find(
      (product) => product.productId === parseInt(newBill.productId)
    );

    if (selectedProduct && selectedProduct.quantity >= parseInt(newBill.quantity)) {
      selectedProduct.quantity -= parseInt(newBill.quantity);
      updatedReports[storeName].bills.push({
        ...newBill,
        quantity: parseInt(newBill.quantity),
        dateTime: new Date().toLocaleString(),
      });

      setStoreReports(updatedReports);
      setAddBillDialog(false);
      setNewBill({ studentName: "", rollNo: "", productId: "", quantity: "", dateTime: "" });
    } else {
      alert("Insufficient product quantity or invalid product.");
    }
  };

  const renderTableData = () => {
    if (view === "details") {
      return (
        <TableBody>
          {reportData.details.map((store, index) => (
            <TableRow key={index}>
              <TableCell>{store.storeId}</TableCell>
              <TableCell>{store.storeName}</TableCell>
              <TableCell>{store.contactName}</TableCell>
              <TableCell>{store.contactNumber}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      );
    }
    if (view === "products") {
      return (
        <TableBody>
          {reportData.products.map((product, index) => (
            <TableRow key={index}>
              <TableCell>{product.productId}</TableCell>
              <TableCell>{product.productName}</TableCell>
              <TableCell>{product.quantity}</TableCell>
              <TableCell>₹{product.cost}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      );
    }
    if (view === "bills") {
      return (
        <TableBody>
          {reportData.bills.map((bill, index) => (
            <TableRow key={index}>
              <TableCell>{bill.studentName}</TableCell>
              <TableCell>{bill.rollNo}</TableCell>
              <TableCell>{bill.productId}</TableCell>
              <TableCell>{bill.quantity}</TableCell>
              <TableCell>{bill.dateTime}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      );
    }
    return null;
  };

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
      <AppBar position="static" sx={{ backgroundColor: "#66bb6a", mb: 3 }}>
        <Toolbar>
          <Button color="inherit" startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)}>
            Back
          </Button>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            {storeName} Dashboard
          </Typography>
          <Button color="inherit" onClick={() => setView("products")}>
            Products ({reportData.products.length})
          </Button>
          <Button color="inherit" onClick={() => setView("bills")}>
            Bills ({reportData.bills.length})
          </Button>
        </Toolbar>
      </AppBar>

      <Box sx={{ padding: 2 }}>
        <Typography variant="h5" sx={{ mb: 2, color: "#66bb6a", fontWeight: "bold" }}>
          {storeName} Master Report
        </Typography>
        <TableContainer component={Paper}>
          <Table>
            <TableHead sx={{ backgroundColor: "#66bb6a" }}>
              <TableRow>
                {view === "details" && (
                  <>
                    <TableCell><b>Store ID</b></TableCell>
                    <TableCell><b>Store Name</b></TableCell>
                    <TableCell><b>Contact Name</b></TableCell>
                    <TableCell><b>Contact Number</b></TableCell>
                  </>
                )}
                {view === "products" && (
                  <>
                    <TableCell><b>Product ID</b></TableCell>
                    <TableCell><b>Product Name</b></TableCell>
                    <TableCell><b>Quantity</b></TableCell>
                    <TableCell><b>Cost</b></TableCell>
                  </>
                )}
                {view === "bills" && (
                  <>
                    <TableCell><b>Student Name</b></TableCell>
                    <TableCell><b>Roll No</b></TableCell>
                    <TableCell><b>Product ID</b></TableCell>
                    <TableCell><b>Quantity</b></TableCell>
                    <TableCell><b>Date & Time</b></TableCell>
                  </>
                )}
              </TableRow>
            </TableHead>
            {renderTableData()}
          </Table>
        </TableContainer>
      </Box>

      {view === "products" && (
        <Box sx={{ mt: 2 }}>
          <Button variant="contained" color="success" onClick={() => setAddProductDialog(true)}>
            Add Product
          </Button>
        </Box>
      )}
      {view === "bills" && (
        <Box sx={{ mt: 2 }}>
          <Button variant="contained" color="success" onClick={() => setAddBillDialog(true)}>
            Add Bill
          </Button>
        </Box>
      )}

      <Dialog open={addProductDialog} onClose={() => setAddProductDialog(false)}>
        <DialogTitle>Add Product</DialogTitle>
        <DialogContent>
          <TextField
            label="Product Name"
            fullWidth
            margin="dense"
            value={newProduct.productName}
            onChange={(e) => setNewProduct({ ...newProduct, productName: e.target.value })}
          />
          <TextField
            label="Quantity"
            fullWidth
            margin="dense"
            value={newProduct.quantity}
            onChange={(e) => setNewProduct({ ...newProduct, quantity: e.target.value })}
          />
          <TextField
            label="Cost"
            fullWidth
            margin="dense"
            value={newProduct.cost}
            onChange={(e) => setNewProduct({ ...newProduct, cost: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAddProductDialog(false)}>Cancel</Button>
          <Button onClick={handleAddProduct} color="success">
            Add
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={addBillDialog} onClose={() => setAddBillDialog(false)}>
        <DialogTitle>Add Bill</DialogTitle>
        <DialogContent>
          <TextField
            label="Student Name"
            fullWidth
            margin="dense"
            value={newBill.studentName}
            onChange={(e) => setNewBill({ ...newBill, studentName: e.target.value })}
          />
          <TextField
            label="Roll No"
            fullWidth
            margin="dense"
            value={newBill.rollNo}
            onChange={(e) => setNewBill({ ...newBill, rollNo: e.target.value })}
          />
          <TextField
            select
            label="Product"
            fullWidth
            margin="dense"
            value={newBill.productId}
            onChange={(e) => setNewBill({ ...newBill, productId: e.target.value })}
          >
            {reportData.products.map((product) => (
              <MenuItem key={product.productId} value={product.productId}>
                {product.productName} (ID: {product.productId})
              </MenuItem>
            ))}
          </TextField>
          <TextField
            label="Quantity"
            fullWidth
            margin="dense"
            value={newBill.quantity}
            onChange={(e) => setNewBill({ ...newBill, quantity: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAddBillDialog(false)}>Cancel</Button>
          <Button onClick={handleAddBill} color="success">
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default StoreMasterReport;
