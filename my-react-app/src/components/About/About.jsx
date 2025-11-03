import axios from "axios";
import { useState, useEffect } from 'react';
import { Box, Typography, Button, CircularProgress, Container, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';

/**
 * About component fetches and displays information about iSchool @ RIT.
 *
 * It retrieves data from a remote API on mount, showing a loading indicator
 * until the data is fetched successfully. If there is an error during fetch,
 * an error message is displayed.
 *
 * The component renders the title and description of the About data,
 * and includes a button to open a dialog displaying a quote and its author.
 *
 * Uses Material UI components for layout and styling.
 *
 * @component
 * @returns {JSX.Element} The rendered About component.
 */
export default function About() {
    /**
     * Local state storing the fetched About data object.
     * @type {[Object, Function]} 
     */
    const [about, setAbout] = useState({});

    /**
     * Indicates whether the About data has been successfully loaded.
     * @type {[boolean, Function]} 
     */
    const [loaded, setLoaded] = useState(false);

    /**
     * Holds error information if the data fetching fails.
     * Null if no error.
     * @type {[string|null, Function]} 
     */
    const [error, setError] = useState(null);

    /**
     * Controls the open/close state of the quote dialog.
     * @type {[boolean, Function]}
     */
    const [open, setOpen] = useState(false);

    /**
     * Effect hook to fetch the About data once on component mount.
     * On success, updates 'about' state and sets 'loaded' to true.
     * On failure, logs error and sets 'error' message.
     */
    useEffect(() => {
        axios.get('https://people.rit.edu/~dsbics/proxy/https://ischool.gccis.rit.edu/api/about/')
            .then(response => {
                setAbout(response.data);
                setLoaded(true);
            })
            .catch(err => {
                console.error("Failed to fetch ABOUT data:", err);
                setLoaded(false);
                setError(`Failed to fetch ABOUT data: ${err.message}`);
            });
    }, []);

    /**
     * Opens the quote dialog.
     */
    const handleDialogOpen = () => {
        setOpen(true);
    };

    /**
     * Closes the quote dialog.
     */
    const handleDialogClose = () => {
        setOpen(false);
    };

    let content;
    if (error) {
        content = (
                <Typography color="error" variant="body1" sx={{mb: 4}}>
                    {error}
                </Typography>);
    } else if (!loaded) {
        content = <CircularProgress />;
    } else {
        content = (
                <>
                <Typography variant="h6" fontWeight="600" gutterBottom>
                    {about.title}
                </Typography>
                <Typography
                    variant="body1"
                    sx={{color: '#6D6D6D', m: 4, fontWeight: 400}}
                    >
                    {about.description}
                </Typography>
                <Button
                    variant="contained"
                    sx={{backgroundColor: '#4CAF50', px: 3, py: 1.5, fontWeight: 500}}
                    onClick={handleDialogOpen}
                    >
                    SHOW QUOTE
                </Button>
                
                <Dialog open={open} onClose={handleDialogClose}>
                    <DialogTitle>Quote</DialogTitle>
                    <DialogContent>
                        <Typography variant="body1">
                            {about.quote}
                        </Typography>
                        <Typography variant="body1">
                            - {about.quoteAuthor}
                        </Typography>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={handleDialogClose} color="primary">
                            Close
                        </Button>
                    </DialogActions>
                </Dialog>
                </>
                );
    }


    return (
            <Box
                sx={{
                                backgroundColor: '#F4EFA3',
                                py: 8,
                                textAlign: 'center',
                                color: '#4A4A4A',
                            }}
                >
                <Container maxWidth="md">
                    <Typography variant="h4" fontWeight="bold" gutterBottom>
                        iSchool @ RIT
                    </Typography>
                    {content}
                </Container>
            </Box>
            );
}