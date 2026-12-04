import { useLoaderData } from 'react-router';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

import { fetchCategories } from '../api/client';

export const categoriesLoader = fetchCategories;

export default function CategoriesView() {
  const categories = useLoaderData<typeof categoriesLoader>();

  return (
    <>
      <Typography component="h1" variant="h4" mb={3}>Categories</Typography>
      {categories.length === 0 && <Typography>No categories yet.</Typography>}
      <Grid container spacing={2}>
        {categories.map((category) => (
          <Grid key={category.categoryId} size={{ xs: 12, sm: 6, lg: 4 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography component="h2" variant="h6">{category.name}</Typography>
                <Typography variant="body2" color="text.secondary">{category.description}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
}
