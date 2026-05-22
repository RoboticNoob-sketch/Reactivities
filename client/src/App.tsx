import { ListItem, ListItemText, Typography } from "@mui/material";
import axios from "axios";
import { useState, useEffect} from "react";

function App() {
  const [activities, setActivities] = useState<Activity[]>([]);

  useEffect(() => {
    axios.get<Activity[]>('https://localhost:5001/api/activities')
      .then(response => setActivities(response.data))
      .catch(error => console.error('Error fetching activities:', error));

    return () => { }
  }, [])

  return (
    <>
      <Typography variant="h3" className="app" style={{ color: 'red' }}>Reactivities</Typography>
      <ul>
        {activities.map(activity => (
          <ListItem key={activity.id}>
            <ListItemText primary={activity.title} />
          </ListItem>
        ))}
      </ul>

    </>
  )
}

export default App
