import { useLoaderData } from 'react-router';
import Card from '@mui/material/Card';
import Link from '@mui/material/Link';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';

import { fetchCarriers } from '../api/client';

export const carriersLoader = fetchCarriers;

export default function CarriersView() {
  const carriers = useLoaderData<typeof carriersLoader>();

  return (
    <>
      <Typography component="h1" variant="h4" mb={3}>Carriers</Typography>
      {carriers.length === 0 ? (
        <Typography>No carriers available.</Typography>
      ) : (
        <Card>
          <List disablePadding>
            {carriers.map((carrier, index) => (
              <ListItem key={carrier.carrierId} divider={index < carriers.length - 1}>
                <ListItemText
                  primary={carrier.name}
                  secondary={carrier.phone ? (
                    <Link href={`tel:${carrier.phone.replace(/[^+\d]/g, '')}`}>{carrier.phone}</Link>
                  ) : 'Phone unavailable'}
                />
              </ListItem>
            ))}
          </List>
        </Card>
      )}
    </>
  );
}
