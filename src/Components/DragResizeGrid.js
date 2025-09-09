import React from 'react';
import { Box } from '@mui/material';

const DragResizeGrid = ({ children, gridSize = 10, showGrid = true }) => {
  const snapToGrid = (value) => {
    return Math.round(value / gridSize) * gridSize;
  };

  const handleDrag = (e, element) => {
    const newX = snapToGrid(e.clientX);
    const newY = snapToGrid(e.clientY);
    return { x: newX, y: newY };
  };

  const handleResize = (e, element, direction) => {
    const newWidth = snapToGrid(e.clientX - element.x);
    const newHeight = snapToGrid(e.clientY - element.y);
    return { width: newWidth, height: newHeight };
  };

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundSize: showGrid ? `${gridSize}px ${gridSize}px` : 'none',
        backgroundImage: showGrid
          ? 'linear-gradient(to right, rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.1) 1px, transparent 1px)'
          : 'none',
        '& .resize-handle': {
          position: 'absolute',
          width: '10px',
          height: '10px',
          backgroundColor: '#2196f3',
          border: '2px solid white',
          borderRadius: '50%',
          zIndex: 1000,
          '&:hover': {
            transform: 'scale(1.2)',
            cursor: 'pointer'
          },
          '&.corner': {
            cursor: 'nwse-resize'
          },
          '&.edge': {
            cursor: 'ns-resize'
          }
        }
      }}
    >
      {children}
      {showGrid && (
        <Box
          sx={{
            position: 'absolute',
            top: 10,
            right: 10,
            backgroundColor: 'rgba(255,255,255,0.8)',
            padding: '4px 8px',
            borderRadius: '4px',
            fontSize: '12px',
            color: '#666'
          }}
        >
          Grid: {gridSize}px
        </Box>
      )}
    </Box>
  );
};

export default DragResizeGrid;
