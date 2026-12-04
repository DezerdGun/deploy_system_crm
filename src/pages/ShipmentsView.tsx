import { Link as RouterLink, useLoaderData } from 'react-router';
import Card from '@mui/material/Card';
import Link from '@mui/material/Link';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import { fetchOrders } from '../api/client';

export async function shipmentsLoader() {
  const orders = await fetchOrders();
  return orders.flatMap(({ orderId, orderNumber, shipment }) =>
    shipment ? [{ orderId, orderNumber, shipment }] : []
  );
}

export default function ShipmentsView() {
  const shipments = useLoaderData<typeof shipmentsLoader>();

  return (
    <>
      <Typography component="h1" variant="h4" mb={3}>Shipments</Typography>
      {shipments.length === 0 ? (
        <Typography>No shipments recorded yet.</Typography>
      ) : (
        <TableContainer component={Card}>
          <Table aria-label="Shipments">
            <TableHead>
              <TableRow>
                <TableCell>Order</TableCell>
                <TableCell>Carrier</TableCell>
                <TableCell>Tracking number</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {shipments.map(({ orderId, orderNumber, shipment }) => (
                <TableRow key={orderId} hover>
                  <TableCell>
                    <Link component={RouterLink} to={`/orders/${orderId}`}>{orderNumber}</Link>
                  </TableCell>
                  <TableCell>{shipment.carrierName}</TableCell>
                  <TableCell>{shipment.trackingNumber || 'Pending'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </>
  );
}
