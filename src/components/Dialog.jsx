import { Box, Dialog, Typography } from '@mui/material';
import theme from '../styles/theme';

const MyDialog = ({ item, isOpen, handleOpen }) => {
  return (
    <Dialog open={isOpen} onClose={handleOpen}>
      <Box height={'20rem'} width={'20rem'} p={2}>
        <Typography
          textAlign={'center'}
          fontSize={theme.sizes.medium}
          fontWeight={'600'}
        >
          {item.price}
        </Typography>
        <Typography
          textAlign={'left'}
          fontSize={theme.sizes.oneRem}
          fontWeight={'600'}
        >
          {item.description}
        </Typography>

        <Typography
          textAlign={'center'}
          fontSize={theme.sizes.small}
          fontWeight={'600'}
        >
          Unidades: {item.stock}
        </Typography>
      </Box>
    </Dialog>
  );
};

export default MyDialog;
