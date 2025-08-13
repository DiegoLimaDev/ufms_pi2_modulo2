import { Box, Typography } from '@mui/material';
import theme from '../styles/theme';

const Header = () => {
  return (
    <Box
      bgcolor={theme.colors.primary}
      height={theme.sizes.big}
      padding={'1rem'}
    >
      <Typography
        color={theme.colors.auxiliar}
        fontSize={theme.sizes.small}
        textAlign={'center'}
      >
        Projeto Integrador II - Módulo 2
      </Typography>
    </Box>
  );
};

export default Header;
