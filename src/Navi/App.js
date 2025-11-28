import React, { useState } from "react";
import {
  Box,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Collapse,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Grid,
  Fab,
} from "@mui/material";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import QRCode from "react-qr-code";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const App = () => {
  const navigate = useNavigate(); // Add navigation hook
  const [openMaster, setOpenMaster] = useState(false); // Tracks Master submenu
  const [openReports, setOpenReports] = useState(false); // Tracks Reports submenu
  const [selectedMenu, setSelectedMenu] = useState("studentMaster");
  const [students, setStudents] = useState([
    { name: "Adhi", class: "VIII", section: "A", rollNo: "1", photo: "" },
    { name: "Joker", class: "X", section: "B", rollNo: "14", photo: "" },
    { name: "Davis", class: "X", section: "A", rollNo: "30", photo: "" },
  ]);
  const [stores, setStores] = useState([
    { name: "Store A", contactName: "John", contactNumber: "1234567890" },
    { name: "Store B", contactName: "Doe", contactNumber: "9876543210" },
  ]);
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogType, setDialogType] = useState(""); // 'addStudent', 'addStore'
  const [newStudent, setNewStudent] = useState({ name: "", class: "", section: "", rollNo: "", photo: "" });
  const [newStore, setNewStore] = useState({ name: "", contactName: "", contactNumber: "" });
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedStore, setSelectedStore] = useState(null);
  const [searchQuery, setSearchQuery] = useState(""); // Track search input

  const handleAddStudent = () => {
    setStudents([...students, newStudent]);
    setNewStudent({ name: "", class: "", section: "", rollNo: "", photo: "" });
    setOpenDialog(false);
  };

  const handleAddStore = () => {
    setStores([...stores, newStore]);
    setNewStore({ name: "", contactName: "", contactNumber: "" });
    setOpenDialog(false);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  // Filter students based on the search query
  const filteredStudents = students.filter((student) => {
    return (
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.class.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.rollNo.includes(searchQuery)
    );
  });
  const renderStudentDetails = () => {
    if (!selectedStudent) return null;
    return (
      <Dialog open={!!selectedStudent} onClose={() => setSelectedStudent(null)}>
        <DialogTitle>{selectedStudent.name}</DialogTitle>
        <DialogContent>
          <Typography variant="body1">Class: {selectedStudent.class}</Typography>
          <Typography variant="body1">Section: {selectedStudent.section}</Typography>
          <Typography variant="body1">Roll No: {selectedStudent.rollNo}</Typography>
          <Box sx={{ mt: 2 }}>
            <QRCode value={JSON.stringify(selectedStudent)} />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSelectedStudent(null)} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    );
  };

  const renderContent = () => {
    if (selectedMenu === "studentMaster") {
      return (
        <Box>
          <Typography variant="h5" sx={{ mb: 2, color: "#66bb6a", fontWeight: "bold", fontFamily: "Roboto" }}>
            Student Master
          </Typography>
          
          {/* Search Bar */}
          <TextField
            fullWidth
            variant="standard"
            label="Search by Name, Class or Roll No"
            value={searchQuery}
            onChange={handleSearchChange}
            sx={{ mb: 3 }}
            InputProps={{
              startAdornment: <SearchIcon sx={{ color: "gray" }} />,
            }}
          />

          {/* Display filtered students */}
          <Grid container spacing={2}>
            {filteredStudents.map((student, index) => (
              <Grid item xs={6} sm={4} md={3} key={index}>
                <Paper
                  elevation={4}
                  sx={{
                    p: 2,
                    backgroundColor: "#66bb6a", // Softer green background
                    color: "#fff", // White text color
                    cursor: "pointer",
                    border: "2px solid #000", // Black border for emphasis
                  }}
                  onClick={() => setSelectedStudent(student)}
                >
                  <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                    {student.name}
                  </Typography>
                  <Typography>Class: {student.class} - {student.section}</Typography>
                  <Typography>Roll No: {student.rollNo}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
          <Fab
            color="primary"
            onClick={() => {
              setDialogType("addStudent");
              setOpenDialog(true);
            }}
            sx={{ position: "fixed", bottom: 16, right: 16 }}
          >
            <AddIcon />
          </Fab>
        </Box>
      );
    }

    if (selectedMenu === "storeMaster") {
      return (
        <Box>
          <Typography variant="h5" sx={{ mb: 2, color: "#66bb6a", fontWeight: "bold", fontFamily: "Roboto" }}>
            Store Master
          </Typography>
          <Grid container spacing={2}>
            {stores.map((store, index) => (
              <Grid item xs={6} sm={4} md={3} key={index}>
                <Paper
                  elevation={4}
                  sx={{
                    p: 2,
                    backgroundColor: "#66bb6a", // Softer green background
                    color: "#fff", // White text color
                    cursor: "pointer",
                    border: "2px solid #000", // Black border for emphasis
                  }}
                  onClick={() => setSelectedStore(store)}
                >
                  <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                    {store.name}
                  </Typography>
                  <Typography>Contact: {store.contactName}</Typography>
                  <Typography>Number: {store.contactNumber}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
          {/* Generate Report Button */}
          <Button
            variant="contained"
            color="primary"
            onClick={() => setSelectedMenu("storeReport")}
            sx={{ mt: 2 }}
          >
           Veiw Report
          </Button>
          <Fab
            color="primary"
            onClick={() => {
              setDialogType("addStore");
              setOpenDialog(true);
            }}
            sx={{ position: "fixed", bottom: 16, right: 16 }}
          >
            <AddIcon />
          </Fab>
        </Box>
      );
    }

    if (selectedMenu === "studentReport") {
      return (
        <Box sx={{ padding: 3 }}>
        <Typography variant="h5" sx={{ mb: 2, color: "#66bb6a", fontWeight: "bold", fontFamily: "Roboto" }}>
          Student Report
        </Typography>
        <TableContainer component={Paper}>
          <Table>
            <TableHead sx={{ backgroundColor: "#66bb6a" }}>
              <TableRow>
                <TableCell><b>Name</b></TableCell>
                <TableCell><b>Class</b></TableCell>
                <TableCell><b>Roll No</b></TableCell>
                <TableCell><b>Report</b></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {students.map((student, index) => (
                <TableRow key={index}>
                  <TableCell>{student.name}</TableCell>
                  <TableCell>{student.class}</TableCell>
                  <TableCell>{student.rollNo}</TableCell>
                  {/* Add a link to the student report page */}
                  <TableCell>
                  <Button
      variant="contained"
      color="primary"
      onClick={() => navigate(`/student-report/${student.rollNo}`)} // Navigate to student-specific report
    >
      View Student Report
    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
      );
    }

    if (selectedMenu === "storeReport") {
    
      return (
        <Box>
          <Typography
            variant="h5"  
            sx={{ mb: 2, color: "#66bb6a", fontWeight: "bold", fontFamily: "Roboto" }}
          >
            Store Report
          </Typography>
          <TableContainer component={Paper}>
            <Table>
              <TableHead sx={{ backgroundColor: "#66bb6a" }}>
                <TableRow>
                  <TableCell><b>Store Name</b></TableCell>
                  <TableCell><b>Contact Number</b></TableCell>
                  <TableCell><b>Report</b></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {stores.map((store, index) => (
                  <TableRow key={index}>
                    <TableCell>{store.name}</TableCell>
                    <TableCell>{store.contactNumber}</TableCell>
                    <TableCell>
                      <Button
                        variant="contained"
                        color="primary"
                        onClick={() => navigate(`/reports/${store.name}`)} // Navigate to the report page
                      >
                        View Store Report
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      );
    }
    
    
  };

  return (
    <Box sx={{ display: "flex", height: "100vh", backgroundColor: "#f5f5f5", fontFamily: "Roboto, sans-serif" }}>
      <Drawer
        variant="permanent"
        anchor="left"
        sx={{
          width: 240,
          "& .MuiDrawer-paper": {
            width: 240,
            boxSizing: "border-box",
            backgroundColor: "#66bb6a", // Softer green background for sidebar
            color: "#fff", // White text in sidebar
          },
        }}
      >
        <List>
          <ListItem button onClick={() => setOpenMaster(!openMaster)}>
            <ListItemText primary="Master" />
            {openMaster ? <ExpandLessIcon /> : <ExpandMoreIcon />}
          </ListItem>
          <Collapse in={openMaster} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItem button sx={{ pl: 4 }} onClick={() => setSelectedMenu("studentMaster")}>
                <ListItemText primary="Student Master" />
              </ListItem>
              <ListItem button sx={{ pl: 4 }} onClick={() => setSelectedMenu("storeMaster")}>
                <ListItemText primary="Store Master" />
              </ListItem>
            </List>
          </Collapse>
          <ListItem button onClick={() => setOpenReports(!openReports)}>
            <ListItemText primary="Reports" />
            {openReports ? <ExpandLessIcon /> : <ExpandMoreIcon />}
          </ListItem>
          <Collapse in={openReports} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItem button sx={{ pl: 4 }} onClick={() => setSelectedMenu("studentReport")}>
                <ListItemText primary="Student Report" />
              </ListItem>
              <ListItem button sx={{ pl: 4 }} onClick={() => setSelectedMenu("storeReport")}>
                <ListItemText primary="Store Report" />
              </ListItem>
            </List>
          </Collapse>
        </List>
      </Drawer>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
        }}
      >
        {renderContent()}
        {renderStudentDetails()}
      </Box>

      {/* Dialog for adding student or store */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        {dialogType === "addStudent" && (
          <>
            <DialogTitle>Add Student</DialogTitle>
            <DialogContent>
              <TextField
                label="Name"
                variant="outlined"
                fullWidth
                value={newStudent.name}
                onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                sx={{ mb: 2 }}
              />
              <TextField
                label="Class"
                variant="outlined"
                fullWidth
                value={newStudent.class}
                onChange={(e) => setNewStudent({ ...newStudent, class: e.target.value })}
                sx={{ mb: 2 }}
              />
              <TextField
                label="Section"
                variant="outlined"
                fullWidth
                value={newStudent.section}
                onChange={(e) => setNewStudent({ ...newStudent, section: e.target.value })}
                sx={{ mb: 2 }}
              />
              <TextField
                label="Roll No"
                variant="outlined"
                fullWidth
                value={newStudent.rollNo}
                onChange={(e) => setNewStudent({ ...newStudent, rollNo: e.target.value })}
                sx={{ mb: 2 }}
              />
              <TextField
                label="Photo URL"
                variant="outlined"
                fullWidth
                value={newStudent.photo}
                onChange={(e) => setNewStudent({ ...newStudent, photo: e.target.value })}
                sx={{ mb: 2 }}
              />
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setOpenDialog(false)} color="primary">
                Cancel
              </Button>
              <Button onClick={handleAddStudent} color="primary">
                Add Student
              </Button>
            </DialogActions>
          </>
        )}

        {dialogType === "addStore" && (
          <>
            <DialogTitle>Add Store</DialogTitle>
            <DialogContent>
              <TextField
                label="Store Name"
                variant="outlined"
                fullWidth
                value={newStore.name}
                onChange={(e) => setNewStore({ ...newStore, name: e.target.value })}
                sx={{ mb: 2 }}
              />
              <TextField
                label="Contact Name"
                variant="outlined"
                fullWidth
                value={newStore.contactName}
                onChange={(e) => setNewStore({ ...newStore, contactName: e.target.value })}
                sx={{ mb: 2 }}
              />
              <TextField
                label="Contact Number"
                variant="outlined"
                fullWidth
                value={newStore.contactNumber}
                onChange={(e) => setNewStore({ ...newStore, contactNumber: e.target.value })}
                sx={{ mb: 2 }}
              />
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setOpenDialog(false)} color="primary">
                Cancel
              </Button>
              <Button onClick={handleAddStore} color="primary">
                Add Store
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default App;
