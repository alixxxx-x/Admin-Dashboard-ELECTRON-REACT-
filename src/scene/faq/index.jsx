import { Box, useTheme, Typography } from '@mui/material';
import Header from '../../Components/Header';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { tokens } from '../../theme';

const FAQ = () => {
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);

    return(
        <Box m="20px">
            <Header title="FAQ" subtitle="Frequently Asked Questions Page" />
            
            <Accordion defaultExpanded>

                <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                    <Typography color={colors.greenAccent[500]} variant="h5">
                        An Important Question
                    </Typography>
                </AccordionSummary>

                <AccordionDetails>
                    <Typography>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima id reprehenderit sit accusamus. Nihil tempora aliquam, officia natus assumenda explicabo porro, omnis a ullam, dolores vel non? Temporibus, facere consequatur?
                    </Typography>
                </AccordionDetails>
            </Accordion>
            <Accordion defaultExpanded>

                <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                    <Typography color={colors.greenAccent[500]} variant="h5">
                        Another Important Question
                    </Typography>
                </AccordionSummary>

                <AccordionDetails>
                    <Typography>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima id reprehenderit sit accusamus. Nihil tempora aliquam, officia natus assumenda explicabo porro, omnis a ullam, dolores vel non? Temporibus, facere consequatur?
                    </Typography>
                </AccordionDetails>
            </Accordion>
            <Accordion defaultExpanded>

                <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                    <Typography color={colors.greenAccent[500]} variant="h5">
                        Your Favorite Question
                    </Typography>
                </AccordionSummary>

                <AccordionDetails>
                    <Typography>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima id reprehenderit sit accusamus. Nihil tempora aliquam, officia natus assumenda explicabo porro, omnis a ullam, dolores vel non? Temporibus, facere consequatur?
                    </Typography>
                </AccordionDetails>
            </Accordion>
            <Accordion defaultExpanded>

                <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                    <Typography color={colors.greenAccent[500]} variant="h5">
                        Some Random Question
                    </Typography>
                </AccordionSummary>

                <AccordionDetails>
                    <Typography>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima id reprehenderit sit accusamus. Nihil tempora aliquam, officia natus assumenda explicabo porro, omnis a ullam, dolores vel non? Temporibus, facere consequatur?
                    </Typography>
                </AccordionDetails>
            </Accordion>
            <Accordion defaultExpanded>

                <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                    <Typography color={colors.greenAccent[500]} variant="h5">
                        The Final Question
                    </Typography>
                </AccordionSummary>

                <AccordionDetails>
                    <Typography>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima id reprehenderit sit accusamus. Nihil tempora aliquam, officia natus assumenda explicabo porro, omnis a ullam, dolores vel non? Temporibus, facere consequatur?
                    </Typography>
                </AccordionDetails>
            </Accordion>
            
        </Box>
    )
}

export default FAQ;