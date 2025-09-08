import React, { useState, useRef, useCallback } from 'react';
import {
  DndProvider,
  useDrag,
  useDrop,
  useDragLayer
} from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Button,
  Card,
  CardContent,
  Fab,
  Grid,
  Paper,
  Divider,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Switch,
  FormControlLabel,
  Tooltip,
  Zoom,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  ContentCopy as DuplicateIcon,
  Image as ImageIcon,
  Title as TextIcon,
  DragIndicator as DragIcon,
  Edit as EditIcon,
  Palette as PaletteIcon,
  MoreVert as MoreIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  Save as SaveIcon,
  PresentToAll as PresentIcon,
  CloudUpload as UploadIcon
} from '@mui/icons-material';

// Custom drag layer for better drag preview
const CustomDragLayer = () => {
  const { itemType, isDragging, item, currentOffset } = useDragLayer((monitor) => ({
    itemType: monitor.getItemType(),
    isDragging: monitor.isDragging(),
    item: monitor.getItem(),
    currentOffset: monitor.getSourceClientOffset()
  }));

  if (!isDragging || !currentOffset) {
    return null;
  }

  const { x, y } = currentOffset;

  return (
    <Box
      sx={{
        position: 'fixed',
        pointerEvents: 'none',
        zIndex: 2000,
        left: 0,
        top: 0,
        width: '100%',
        height: '100%'
      }}
    >
      {itemType === 'slide' && (
        <Paper
          sx={{
            transform: `translate(${x}px, ${y}px)`,
            width: 120,
            height: 80,
            backgroundColor: 'primary.main',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: 0.8
          }}
        >
          <Typography>Slide {item.index + 1}</Typography>
        </Paper>
      )}
    </Box>
  );
};

// Slide Item Component for the drawer
const SlideItem = ({ slide, index, isActive, onClick, onDelete, onDuplicate, onMove }) => {
  const [{ isDragging }, drag] = useDrag({
    type: 'slide',
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: 'slide',
    hover: (draggedItem) => {
      if (draggedItem.index !== index) {
        onMove(draggedItem.index, index);
        draggedItem.index = index;
      }
    },
  });

  return (
    <Box
      ref={(node) => drag(drop(node))}
      sx={{
        mb: 2,
        position: 'relative',
        opacity: isDragging ? 0.5 : 1,
        cursor: 'pointer',
        transform: isActive ? 'scale(1.02)' : 'scale(1)',
        transition: 'transform 0.2s ease-in-out',
        '&:hover': {
          '& .slide-actions': {
            opacity: 1
          }
        }
      }}
      onClick={() => onClick(index)}
    >
      <Paper
        sx={{
          height: 80,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: isActive ? 'primary.main' : 'grey.100',
          color: isActive ? 'primary.contrastText' : 'text.primary',
          border: isActive ? 2 : 1,
          borderColor: isActive ? 'primary.main' : 'grey.300',
          position: 'relative'
        }}
      >
        <Typography variant="body2">Slide {index + 1}</Typography>
        <Box
          className="slide-actions"
          sx={{
            position: 'absolute',
            top: 4,
            right: 4,
            opacity: 0,
            transition: 'opacity 0.2s ease-in-out',
            display: 'flex',
            gap: 0.5
          }}
        >
          <Tooltip title="Duplicate">
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                onDuplicate(index);
              }}
              sx={{ backgroundColor: 'background.paper' }}
            >
              <DuplicateIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(index);
              }}
              sx={{ backgroundColor: 'background.paper' }}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </Paper>
    </Box>
  );
};

// Resizable Element Component
const ResizableElement = ({ element, onUpdate, onSelect, isSelected }) => {
  const [isResizing, setIsResizing] = useState(false);
  const [resizeDirection, setResizeDirection] = useState('');
  const elementRef = useRef();

  const handleMouseDown = (e, direction) => {
    e.stopPropagation();
    setIsResizing(true);
    setResizeDirection(direction);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const handleMouseMove = useCallback((e) => {
    if (!isResizing || !elementRef.current) return;

    const rect = elementRef.current.getBoundingClientRect();
    const parentRect = elementRef.current.parentElement.getBoundingClientRect();
    
    let newWidth = element.width;
    let newHeight = element.height;
    let newX = element.x;
    let newY = element.y;

    const deltaX = e.clientX - rect.left;
    const deltaY = e.clientY - rect.top;

    if (resizeDirection.includes('e')) {
      newWidth = Math.max(50, rect.width + deltaX);
    }
    if (resizeDirection.includes('s')) {
      newHeight = Math.max(50, rect.height + deltaY);
    }
    if (resizeDirection.includes('w')) {
      newWidth = Math.max(50, rect.width - deltaX);
      newX = element.x + deltaX;
    }
    if (resizeDirection.includes('n')) {
      newHeight = Math.max(50, rect.height - deltaY);
      newY = element.y + deltaY;
    }

    onUpdate({
      ...element,
      width: newWidth,
      height: newHeight,
      x: newX,
      y: newY
    });
  }, [isResizing, resizeDirection, element, onUpdate]);

  const handleMouseUp = useCallback(() => {
    setIsResizing(false);
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  }, [handleMouseMove]);

  return (
    <Box
      ref={elementRef}
      sx={{
        position: 'absolute',
        left: `${element.x}px`,
        top: `${element.y}px`,
        width: `${element.width}px`,
        height: `${element.height}px`,
        border: isSelected ? '2px dashed' : '1px solid',
        borderColor: isSelected ? 'primary.main' : 'grey.300',
        backgroundColor: element.type === 'text' ? 'transparent' : 'grey.100',
        cursor: 'move',
        overflow: 'hidden',
        borderRadius: 1,
        '&:hover': {
          boxShadow: 1
        }
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(element.id);
      }}
    >
      {element.type === 'text' ? (
        <Box
          contentEditable
          suppressContentEditableWarning
          onBlur={(e) => onUpdate({ ...element, content: e.target.innerText })}
          sx={{ 
            width: '100%', 
            height: '100%', 
            p: 1,
            outline: 'none',
            fontSize: element.fontSize || '1rem',
            fontWeight: element.fontWeight || 'normal',
            color: element.color || 'text.primary',
            fontFamily: element.fontFamily || 'inherit'
          }}
        >
          {element.content}
        </Box>
      ) : (
        <Box
          component="img"
          src={element.content}
          alt=""
          sx={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      )}
      
      {isSelected && (
        <>
          <Box
            className="resize-handle"
            sx={{
              position: 'absolute',
              width: 12,
              height: 12,
              backgroundColor: 'primary.main',
              border: '2px solid white',
              borderRadius: '50%',
              cursor: 'nwse-resize'
            }}
            style={{ top: -6, left: -6 }}
            onMouseDown={(e) => handleMouseDown(e, 'nw')}
          />
          <Box
            className="resize-handle"
            sx={{
              position: 'absolute',
              width: 12,
              height: 12,
              backgroundColor: 'primary.main',
              border: '2px solid white',
              borderRadius: '50%',
              cursor: 'nesw-resize'
            }}
            style={{ top: -6, right: -6 }}
            onMouseDown={(e) => handleMouseDown(e, 'ne')}
          />
          <Box
            className="resize-handle"
            sx={{
              position: 'absolute',
              width: 12,
              height: 12,
              backgroundColor: 'primary.main',
              border: '2px solid white',
              borderRadius: '50%',
              cursor: 'nesw-resize'
            }}
            style={{ bottom: -6, left: -6 }}
            onMouseDown={(e) => handleMouseDown(e, 'sw')}
          />
          <Box
            className="resize-handle"
            sx={{
              position: 'absolute',
              width: 12,
              height: 12,
              backgroundColor: 'primary.main',
              border: '2px solid white',
              borderRadius: '50%',
              cursor: 'nwse-resize'
            }}
            style={{ bottom: -6, right: -6 }}
            onMouseDown={(e) => handleMouseDown(e, 'se')}
          />
        </>
      )}
    </Box>
  );
};

// Formatting Toolbar for Text Elements
const FormattingToolbar = ({ element, onUpdate, onClose }) => {
  const [fontSize, setFontSize] = useState(element.fontSize || '1rem');
  const [fontWeight, setFontWeight] = useState(element.fontWeight || 'normal');
  const [color, setColor] = useState(element.color || '#000000');

  const applyFormatting = () => {
    onUpdate({
      ...element,
      fontSize,
      fontWeight,
      color
    });
  };

  return (
    <Paper
      sx={{
        p: 1,
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        position: 'absolute',
        top: -45,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 10
      }}
    >
      <TextField
        size="small"
        label="Size"
        type="number"
        value={parseInt(fontSize)}
        onChange={(e) => setFontSize(`${e.target.value}px`)}
        sx={{ width: 70 }}
      />
      <TextField
        size="small"
        select
        label="Weight"
        value={fontWeight}
        onChange={(e) => setFontWeight(e.target.value)}
        sx={{ width: 100 }}
      >
        <MenuItem value="normal">Normal</MenuItem>
        <MenuItem value="bold">Bold</MenuItem>
        <MenuItem value="lighter">Light</MenuItem>
      </TextField>
      <TextField
        size="small"
        type="color"
        label="Color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
        sx={{ width: 70 }}
      />
      <Button variant="contained" size="small" onClick={applyFormatting}>
        Apply
      </Button>
      <IconButton size="small" onClick={onClose}>
        <DeleteIcon />
      </IconButton>
    </Paper>
  );
};

// Main Slide Editor Component
const SlideEditor1 = () => {
  const [slides, setSlides] = useState([
    {
      id: 0,
      title: 'Welcome Slide',
      elements: [
        {
          id: 'el1',
          type: 'text',
          content: 'Welcome to Slide Editor',
          x: 100,
          y: 100,
          width: 300,
          height: 60,
          fontSize: '2rem',
          fontWeight: 'bold',
          color: '#1976d2'
        }
      ]
    },
    {
      id: 1,
      title: 'Content Slide',
      elements: [
        {
          id: 'el2',
          type: 'text',
          content: 'Add your content here',
          x: 150,
          y: 150,
          width: 250,
          height: 40
        }
      ]
    }
  ]);
  
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [selectedElementId, setSelectedElementId] = useState(null);
  const [imageDialogOpen, setImageDialogOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [showFormatting, setShowFormatting] = useState(false);
  const slideContainerRef = useRef();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const addNewSlide = () => {
    const newSlide = {
      id: slides.length,
      title: `Slide ${slides.length + 1}`,
      elements: []
    };
    setSlides([...slides, newSlide]);
    setActiveSlideIndex(slides.length);
  };

  const deleteSlide = (index) => {
    if (slides.length <= 1) return;
    
    const newSlides = slides.filter((_, i) => i !== index);
    setSlides(newSlides);
    
    if (activeSlideIndex >= index) {
      setActiveSlideIndex(Math.max(0, activeSlideIndex - 1));
    }
  };

  const duplicateSlide = (index) => {
    const slideToDuplicate = slides[index];
    const newSlide = {
      ...slideToDuplicate,
      id: slides.length,
      title: `${slideToDuplicate.title} (Copy)`,
      elements: slideToDuplicate.elements.map(el => ({
        ...el,
        id: `${el.id}-copy-${Date.now()}`
      }))
    };
    
    const newSlides = [...slides];
    newSlides.splice(index + 1, 0, newSlide);
    setSlides(newSlides);
    setActiveSlideIndex(index + 1);
  };

  const moveSlide = (fromIndex, toIndex) => {
    const newSlides = [...slides];
    const [movedSlide] = newSlides.splice(fromIndex, 1);
    newSlides.splice(toIndex, 0, movedSlide);
    setSlides(newSlides);
    
    if (activeSlideIndex === fromIndex) {
      setActiveSlideIndex(toIndex);
    } else if (activeSlideIndex > fromIndex && activeSlideIndex <= toIndex) {
      setActiveSlideIndex(activeSlideIndex - 1);
    } else if (activeSlideIndex < fromIndex && activeSlideIndex >= toIndex) {
      setActiveSlideIndex(activeSlideIndex + 1);
    }
  };

  const addTextElement = () => {
    const newElement = {
      id: `text-${Date.now()}`,
      type: 'text',
      content: 'Double click to edit',
      x: 50,
      y: 50,
      width: 200,
      height: 40
    };
    
    const newSlides = [...slides];
    newSlides[activeSlideIndex].elements.push(newElement);
    setSlides(newSlides);
    setSelectedElementId(newElement.id);
  };

  const addImageElement = (url) => {
    if (!url) return;
    
    const newElement = {
      id: `image-${Date.now()}`,
      type: 'image',
      content: url,
      x: 50,
      y: 50,
      width: 200,
      height: 150
    };
    
    const newSlides = [...slides];
    newSlides[activeSlideIndex].elements.push(newElement);
    setSlides(newSlides);
    setSelectedElementId(newElement.id);
    setImageDialogOpen(false);
    setImageUrl('');
  };

  const deleteElement = () => {
    if (!selectedElementId) return;
    
    const newSlides = [...slides];
    newSlides[activeSlideIndex].elements = newSlides[activeSlideIndex].elements.filter(
      el => el.id !== selectedElementId
    );
    setSlides(newSlides);
    setSelectedElementId(null);
  };

  const updateElement = (updatedElement) => {
    const newSlides = [...slides];
    const elementIndex = newSlides[activeSlideIndex].elements.findIndex(
      el => el.id === updatedElement.id
    );
    
    if (elementIndex !== -1) {
      newSlides[activeSlideIndex].elements[elementIndex] = updatedElement;
      setSlides(newSlides);
    }
  };

  const handleSlideClick = (e) => {
    // Deselect element if clicking on empty space
    if (e.target === slideContainerRef.current) {
      setSelectedElementId(null);
      setShowFormatting(false);
    }
  };

  const activeSlide = slides[activeSlideIndex];
  const selectedElement = activeSlide.elements.find(el => el.id === selectedElementId);

  return (
    <DndProvider backend={HTML5Backend}>
      <CustomDragLayer />
      <Box sx={{ display: 'flex', height: '100vh', flexDirection: 'column' }}>
        <AppBar position="static" color="default" elevation={1}>
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Slide Editor
            </Typography>
            <Tooltip title="Save Presentation">
              <IconButton color="primary">
                <SaveIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Present">
              <IconButton color="primary">
                <PresentIcon />
              </IconButton>
            </Tooltip>
          </Toolbar>
        </AppBar>
        
        <Box sx={{ display: 'flex', flexGrow: 1, overflow: 'hidden' }}>
          {/* Left Sidebar - Slides List */}
          <Drawer
            variant="permanent"
            sx={{
              width: 240,
              flexShrink: 0,
              '& .MuiDrawer-paper': {
                width: 240,
                boxSizing: 'border-box',
                pt: 2,
                px: 2
              },
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">Slides</Typography>
              <Tooltip title="Add Slide">
                <Fab color="primary" size="small" onClick={addNewSlide}>
                  <AddIcon />
                </Fab>
              </Tooltip>
            </Box>
            
            <Box sx={{ overflowY: 'auto', flexGrow: 1 }}>
              {slides.map((slide, index) => (
                <SlideItem
                  key={slide.id}
                  slide={slide}
                  index={index}
                  isActive={index === activeSlideIndex}
                  onClick={setActiveSlideIndex}
                  onDelete={deleteSlide}
                  onDuplicate={duplicateSlide}
                  onMove={moveSlide}
                />
              ))}
            </Box>
          </Drawer>

          {/* Main Content Area */}
          <Box component="main" sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2 }}>
            <Paper sx={{ p: 2, mb: 2 }}>
              <Typography variant="h6" gutterBottom>
                {activeSlide.title}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Tooltip title="Add Text">
                  <Button
                    variant="outlined"
                    startIcon={<TextIcon />}
                    onClick={addTextElement}
                  >
                    Text
                  </Button>
                </Tooltip>
                <Tooltip title="Add Image">
                  <Button
                    variant="outlined"
                    startIcon={<ImageIcon />}
                    onClick={() => setImageDialogOpen(true)}
                  >
                    Image
                  </Button>
                </Tooltip>
                <Tooltip title="Format Text">
                  <Button
                    variant="outlined"
                    startIcon={<PaletteIcon />}
                    disabled={!selectedElement || selectedElement.type !== 'text'}
                    onClick={() => setShowFormatting(true)}
                  >
                    Format
                  </Button>
                </Tooltip>
                <Tooltip title="Delete Element">
                  <Button
                    variant="outlined"
                    color="error"
                    startIcon={<DeleteIcon />}
                    disabled={!selectedElement}
                    onClick={deleteElement}
                  >
                    Delete
                  </Button>
                </Tooltip>
              </Box>
            </Paper>
            
            <Paper
              ref={slideContainerRef}
              sx={{
                flexGrow: 1,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                p: 2,
                backgroundColor: 'grey.100',
                position: 'relative',
                overflow: 'auto'
              }}
              onClick={handleSlideClick}
            >
              <Paper
                sx={{
                  width: 800,
                  height: 450,
                  backgroundColor: 'white',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                elevation={3}
              >
                {activeSlide.elements.map(element => (
                  <ResizableElement
                    key={element.id}
                    element={element}
                    onUpdate={updateElement}
                    onSelect={setSelectedElementId}
                    isSelected={selectedElementId === element.id}
                  />
                ))}
                
                {showFormatting && selectedElement && (
                  <FormattingToolbar
                    element={selectedElement}
                    onUpdate={updateElement}
                    onClose={() => setShowFormatting(false)}
                  />
                )}
              </Paper>
            </Paper>
            
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2, gap: 2 }}>
              <Button
                variant="outlined"
                startIcon={<ChevronLeftIcon />}
                disabled={activeSlideIndex === 0}
                onClick={() => setActiveSlideIndex(activeSlideIndex - 1)}
              >
                Previous
              </Button>
              <Button
                variant="outlined"
                endIcon={<ChevronRightIcon />}
                disabled={activeSlideIndex === slides.length - 1}
                onClick={() => setActiveSlideIndex(activeSlideIndex + 1)}
              >
                Next
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Add Image Dialog */}
      <Dialog open={imageDialogOpen} onClose={() => setImageDialogOpen(false)}>
        <DialogTitle>Add Image</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Image URL"
            type="url"
            fullWidth
            variant="outlined"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
          <Button
            variant="contained"
            component="label"
            startIcon={<UploadIcon />}
            sx={{ mt: 2 }}
          >
            Upload Image
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={(e) => {
                // In a real app, you would upload the file and get a URL
                const file = e.target.files[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = (event) => {
                    setImageUrl(event.target.result);
                  };
                  reader.readAsDataURL(file);
                }
              }}
            />
          </Button>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setImageDialogOpen(false)}>Cancel</Button>
          <Button 
            onClick={() => addImageElement(imageUrl)} 
            disabled={!imageUrl}
            variant="contained"
          >
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </DndProvider>
  );
};

export default SlideEditor1;