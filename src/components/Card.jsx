import {
  Box,
  Button,
  CardContent,
  ImageListItem,
  Card as MUICard,
  Typography,
} from '@mui/material';
import MyDialog from './Dialog';
import { useState } from 'react';

const Card = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(!isOpen);
  };

  return (
    <Box>
      <MUICard sx={{ width: '20rem', height: '20rem' }}>
        <CardContent>
          <Typography textAlign={'left'}>{item.title}</Typography>
          <Box display={'block'} m={'0 auto'} width={'fit-content'}>
            <img src={item.images[0]} width={'200px'} />
          </Box>
          <Button variant="contained" onClick={handleOpen}>
            Mais informações
          </Button>
        </CardContent>
      </MUICard>
      <MyDialog item={item} isOpen={isOpen} handleOpen={handleOpen} />
    </Box>
  );
};

export default Card;
