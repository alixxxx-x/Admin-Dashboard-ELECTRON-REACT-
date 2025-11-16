import { useState } from "react";
import FullCalendar from "@fullcalendar/react";
import { formatDate } from "@fullcalendar/core";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import listPlugin from "@fullcalendar/list";
import { Box, List, ListItem, ListItemText, Typography, useTheme, Modal, TextField, Button } from "@mui/material";
import Header from "../../Components/Header";
import { tokens } from "../../theme";

const Calendar = () => {
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);
    const [currentEvents, setCurrentEvents] = useState([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [newEventInfo, setNewEventInfo] = useState(null);
    const [eventTitle, setEventTitle] = useState("");

    const handleDateClick = (selected) => {
        setNewEventInfo(selected);
        setModalOpen(true);
    };

    const handleAddEvent = () => {
        if (eventTitle && newEventInfo) {
            const calendarAPI = newEventInfo.view.calendar;
            calendarAPI.unselect();
            calendarAPI.addEvent({
                id: `${newEventInfo.startStr}-${eventTitle}`,
                title: eventTitle,
                start: newEventInfo.startStr,
                end: newEventInfo.endStr,
                allDay: newEventInfo.allDay,
            });
        }
        setEventTitle("");
        setModalOpen(false);
        setNewEventInfo(null);
    };

    const handleEventClick = (selected) => {
        if (window.confirm(`Are you sure you want to delete the event '${selected.event.title}'`)) {
            selected.event.remove();
        }
    };

    return (
        <Box m="20px">
            <Header title="CALENDAR" subtitle="Full Calendar Interactive Page" />
            <Box display="flex" justifyContent="space-between">
                {/*calendar sidebar*/}
                <Box flex="1 1 20%" backgroundColor={colors.primary[400]} p="15px" borderRadius="4px">
                    <Typography variant="h5">Events</Typography>
                    <List>
                        {currentEvents.map((event) => (
                            <ListItem key={event.id} sx={{ backgroundColor: colors.greenAccent[400], margin: "10px 0", borderRadius: "2px" }}>
                                <ListItemText
                                    primary={event.title}
                                    secondary={
                                        <Typography>
                                            {formatDate(event.start, {
                                                year: "numeric",
                                                month: "short",
                                                day: "numeric",
                                            })}
                                        </Typography>
                                    }
                                />
                            </ListItem>
                        ))}
                    </List>
                </Box>
                {/*Calendar*/}
                <Box flex="1 1 100%" ml="15px">
                    <FullCalendar
                        height="75vh"
                        plugins={[
                            dayGridPlugin,
                            timeGridPlugin,
                            interactionPlugin,
                            listPlugin,
                        ]}
                        headerToolbar={{
                            left: "prev,next today",
                            center: "title",
                            right: "dayGridMonth,timeGridWeek,timeGridDay,listMonth"
                        }}
                        initialView="dayGridMonth"
                        editable={true}
                        selectable={true}
                        selectMirror={true}
                        dayMaxEvents={true}
                        select={handleDateClick}
                        eventClick={handleEventClick}
                        eventsSet={(events) => setCurrentEvents(events)}
                        initialEvents={[
                            { id: "1234", title: "All-day event", start: "2025-10-14" },
                            { id: "4321", title: "Timed event", start: "2025-10-18" },
                        ]}
                    />
                </Box>
            </Box>
            {/* Modal for adding event */}
            <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
                <Box
                    sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        bgcolor: 'background.paper',
                        boxShadow: 24,
                        p: 4,
                        borderRadius: 2,
                        minWidth: 300,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2,
                    }}
                >
                    <Typography variant="h6">Add Event</Typography>
                    <TextField
                        label="Event Title"
                        value={eventTitle}
                        onChange={(e) => setEventTitle(e.target.value)}
                        autoFocus
                    />
                    <Button variant="contained" color="primary" onClick={handleAddEvent}>
                        Add
                    </Button>
                </Box>
            </Modal>
        </Box>
    );
};

export default Calendar;