import { useState, useMemo } from 'react';
import { 
  TableContainer, 
  Table, 
  TableHead, 
  TableRow, 
  TableCell, 
  TableBody, 
  Paper, 
  Box,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Typography,
  Chip
} from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  background: theme.palette.mode === 'dark'
    ? 'linear-gradient(135deg, rgba(30, 30, 30, 0.95) 0%, rgba(30, 30, 30, 0.9) 100%)'
    : 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.9) 100%)',
  borderRadius: '20px',
  boxShadow: theme.palette.mode === 'dark'
    ? '0 10px 40px rgba(0,0,0,0.3)'
    : '0 10px 40px rgba(0,0,0,0.1)',
  overflow: 'hidden',
}));

const StyledTable = styled(Table)(({ theme }) => ({
  '& .MuiTableCell-head': {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: '#fff',
    fontWeight: 700,
    fontSize: '0.95rem',
  },
  '& .MuiTableRow-root': {
    transition: 'all 0.2s ease',
    '&:nth-of-type(even)': {
      backgroundColor: theme.palette.mode === 'dark'
        ? 'rgba(102, 126, 234, 0.1)'
        : 'rgba(102, 126, 234, 0.05)',
    },
    '&:hover': {
      backgroundColor: theme.palette.mode === 'dark'
        ? 'rgba(102, 126, 234, 0.2)'
        : 'rgba(102, 126, 234, 0.1)',
      transform: 'scale(1.01)',
    },
  },
  '& .MuiTableCell-body': {
    borderBottom: theme.palette.mode === 'dark'
      ? '1px solid rgba(102, 126, 234, 0.2)'
      : '1px solid rgba(102, 126, 234, 0.1)',
    color: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.9)' : 'inherit',
  },
}));

const RatingCell = styled(TableCell)(({ rating }) => ({
  '&::before': {
    content: '"⭐"',
    marginRight: '4px',
  },
  color: rating >= 4.5 ? '#43e97b' : rating >= 4.0 ? '#4facfe' : '#f5576c',
  fontWeight: 600,
}));

const FilterContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  gap: 2,
  marginBottom: 2,
  flexWrap: 'wrap',
  alignItems: 'center',
  padding: '1.5rem',
  background: theme.palette.mode === 'dark'
    ? 'rgba(30, 30, 30, 0.5)'
    : 'rgba(255, 255, 255, 0.5)',
  borderRadius: '16px',
  boxShadow: theme.palette.mode === 'dark'
    ? '0 4px 20px rgba(0,0,0,0.2)'
    : '0 4px 20px rgba(0,0,0,0.05)',
}));

const StyledFormControl = styled(FormControl)(({ theme }) => ({
  minWidth: 200,
  '& .MuiOutlinedInput-root': {
    borderRadius: '12px',
    background: theme.palette.mode === 'dark'
      ? 'rgba(255,255,255,0.1)'
      : 'rgba(255,255,255,0.9)',
    '& fieldset': {
      borderColor: theme.palette.mode === 'dark'
        ? 'rgba(255,255,255,0.2)'
        : 'rgba(102, 126, 234, 0.3)',
    },
    '&:hover fieldset': {
      borderColor: '#667eea',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#667eea',
    },
  },
  '& .MuiInputLabel-root': {
    color: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.7)' : '#666',
  },
}));

export default function ProductTable({ data }) {
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [engagementFilter, setEngagementFilter] = useState('All');
  const [ratingFilter, setRatingFilter] = useState('All');

  const categories = useMemo(() => {
    if (!data || data.length === 0) return [];
    const uniqueCategories = [...new Set(data.map(item => item.category))];
    return uniqueCategories.sort();
  }, [data]);

  const filteredData = useMemo(() => {
    if (!data || data.length === 0) return [];

    let filtered = [...data];

    if (categoryFilter !== 'All') {
      filtered = filtered.filter(item => item.category === categoryFilter);
    }

    if (engagementFilter !== 'All') {
      switch (engagementFilter) {
        case 'Under 70':
          filtered = filtered.filter(item => (item.engagementScore || 0) < 70);
          break;
        case '70 - 80':
          filtered = filtered.filter(item => (item.engagementScore || 0) >= 70 && (item.engagementScore || 0) <= 80);
          break;
        case '80 - 90':
          filtered = filtered.filter(item => (item.engagementScore || 0) > 80 && (item.engagementScore || 0) <= 90);
          break;
        case 'Over 90':
          filtered = filtered.filter(item => (item.engagementScore || 0) > 90);
          break;
        default:
          break;
      }
    }

    if (ratingFilter !== 'All') {
      switch (ratingFilter) {
        case '4.5+':
          filtered = filtered.filter(item => item.rating >= 4.5);
          break;
        case '4.0 - 4.5':
          filtered = filtered.filter(item => item.rating >= 4.0 && item.rating < 4.5);
          break;
        case 'Under 4.0':
          filtered = filtered.filter(item => item.rating < 4.0);
          break;
        default:
          break;
      }
    }

    return filtered;
  }, [data, categoryFilter, engagementFilter, ratingFilter]);

  if (!data || data.length === 0) {
    return (
      <StyledTableContainer component={Paper}>
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>No products available</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </StyledTableContainer>
    );
  }

  const hasActiveFilters = categoryFilter !== 'All' || engagementFilter !== 'All' || ratingFilter !== 'All';

  return (
    <Box>
      <FilterContainer>
        <Typography variant="h6" sx={{ fontWeight: 700, mr: 'auto' }}>
          Filters
        </Typography>
        
        <StyledFormControl size="small">
          <InputLabel>Category</InputLabel>
          <Select
            value={categoryFilter}
            label="Category"
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <MenuItem value="All">All Categories</MenuItem>
            {categories.map((category) => (
              <MenuItem key={category} value={category}>
                {category}
              </MenuItem>
            ))}
          </Select>
        </StyledFormControl>

        <StyledFormControl size="small">
          <InputLabel>Engagement Score</InputLabel>
          <Select
            value={engagementFilter}
            label="Engagement Score"
            onChange={(e) => setEngagementFilter(e.target.value)}
          >
            <MenuItem value="All">All Scores</MenuItem>
            <MenuItem value="Under 70">Under 70</MenuItem>
            <MenuItem value="70 - 80">70 - 80</MenuItem>
            <MenuItem value="80 - 90">80 - 90</MenuItem>
            <MenuItem value="Over 90">Over 90</MenuItem>
          </Select>
        </StyledFormControl>

        <StyledFormControl size="small">
          <InputLabel>Rating</InputLabel>
          <Select
            value={ratingFilter}
            label="Rating"
            onChange={(e) => setRatingFilter(e.target.value)}
          >
            <MenuItem value="All">All Ratings</MenuItem>
            <MenuItem value="4.5+">4.5+ Stars</MenuItem>
            <MenuItem value="4.0 - 4.5">4.0 - 4.5 Stars</MenuItem>
            <MenuItem value="Under 4.0">Under 4.0 Stars</MenuItem>
          </Select>
        </StyledFormControl>

        {hasActiveFilters && (
          <Chip
            label={`${filteredData.length} results`}
            color="primary"
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: '#fff',
              fontWeight: 600,
            }}
          />
        )}
      </FilterContainer>

      <StyledTableContainer component={Paper}>
        <StyledTable>
          <TableHead>
            <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Engagement Score</TableCell>
            <TableCell>Swipes</TableCell>
            <TableCell>Returns</TableCell>
            <TableCell>Purchases</TableCell>
            <TableCell>Rating</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                  <Typography variant="body1" color="text.secondary">
                    No products found matching the selected filters.
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              filteredData.map((p) => (
                <TableRow key={p.id}>
                  <TableCell sx={{ fontWeight: 600 }}>{p.name}</TableCell>
                  <TableCell>
                    <Box
                      sx={{
                        display: 'inline-block',
                        px: 1.5,
                        py: 0.5,
                        borderRadius: '8px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: '#fff',
                        fontSize: '0.85rem',
                        fontWeight: 500,
                      }}
                    >
                      {p.category}
                    </Box>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#667eea' }}>{p.engagementScore || 0}</TableCell>
                  <TableCell>{p.swipes.toLocaleString()}</TableCell>
                  <TableCell>{p.returns}</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#43e97b' }}>{p.purchases}</TableCell>
                  <RatingCell rating={p.rating}>{p.rating}</RatingCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </StyledTable>
      </StyledTableContainer>
    </Box>
  );
}
