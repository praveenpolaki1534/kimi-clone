// import React, { useState, useRef, useCallback, useEffect } from 'react';
// import {
//   Box,
//   Drawer,
//   AppBar,
//   Toolbar,
//   Typography,
//   IconButton,
//   Button,
//   Fab,
//   Grid,
//   Paper,
//   Divider,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   TextField,
//   Tooltip,
//   useTheme,
//   useMediaQuery,
//   Tabs,
//   Tab,
//   Slider,
//   Select,
//   FormControl,
//   InputLabel,
//   MenuItem,
//   Chip,
//   Card,
//   CardContent,
//   CardActionArea,
//   Switch,
//   FormControlLabel,
//   Accordion,
//   AccordionSummary,
//   AccordionDetails,
//   Avatar,
//   Badge,
//   SpeedDial,
//   SpeedDialAction,
//   SpeedDialIcon
// } from '@mui/material';
// import {
//   Add as AddIcon,
//   Delete as DeleteIcon,
//   ContentCopy as DuplicateIcon,
//   Image as ImageIcon,
//   Title as TextIcon,
//   Edit as EditIcon,
//   Palette as PaletteIcon,
//   ChevronLeft as ChevronLeftIcon,
//   ChevronRight as ChevronRightIcon,
//   Save as SaveIcon,
//   PresentToAll as PresentIcon,
//   CloudUpload as UploadIcon,
//   Category as ShapesIcon,
//   FormatColorText as FormatColorTextIcon,
//   FormatBold as FormatBoldIcon,
//   FormatItalic as FormatItalicIcon,
//   FormatUnderlined as FormatUnderlinedIcon,
//   FormatAlignLeft as FormatAlignLeftIcon,
//   FormatAlignCenter as FormatAlignCenterIcon,
//   FormatAlignRight as FormatAlignRightIcon,
//   Dashboard as DashboardIcon,
//   InsertDriveFile as SlidesIcon,
//   Home as HomeIcon,
// //   FormatShapes as FormatShapesIcon,
//     Category as ShapesIcon,
//   Style as StyleIcon,
//   Wallpaper as BackgroundIcon,
//   Animation as AnimationIcon,
//   SmartToy as AIIcon,
//   ZoomIn as ZoomInIcon,
//   ZoomOut as ZoomOutIcon,
//   ExpandMore as ExpandMoreIcon,
//   AutoAwesome as AutoAwesomeIcon,
//   TipsAndUpdates as IdeaIcon,
//   DashboardCustomize as LayoutIcon,
//   ColorLens as ColorLensIcon,
//   ViewQuilt as TemplateIcon,
//   GridOn as GridIcon,
//   History as HistoryIcon,
//   Group as CollaborationIcon,
//   Share as ShareIcon,
//   Download as DownloadIcon,
//   Settings as SettingsIcon,
//   Psychology as PsychologyIcon
// } from '@mui/icons-material';

// // ==================== COMPONENT: AI Design Assistant ====================
// const AIDesignAssistant = ({ open, onClose, onApplySuggestion }) => {
//   const [suggestions, setSuggestions] = useState([
//     { id: 1, title: 'Modern Layout', description: 'Clean layout with balanced content', type: 'layout' },
//     { id: 2, title: 'Color Harmony', description: 'Complementary color scheme', type: 'colors' },
//     { id: 3, title: 'Visual Hierarchy', description: 'Improved content structure', type: 'structure' },
//     { id: 4, title: 'Animation Effects', description: 'Subtle entrance animations', type: 'animation' }
//   ]);

//   return (
//     <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
//       <DialogTitle>
//         <Box display="flex" alignItems="center" gap={1}>
//           <PsychologyIcon color="primary" />
//           AI Design Assistant
//         </Box>
//       </DialogTitle>
//       <DialogContent>
//         <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
//           Get AI-powered suggestions to improve your slide design
//         </Typography>
        
//         <Grid container spacing={2}>
//           {suggestions.map((suggestion) => (
//             <Grid item xs={12} key={suggestion.id}>
//               <Card variant="outlined">
//                 <CardActionArea onClick={() => onApplySuggestion(suggestion)}>
//                   <CardContent>
//                     <Typography variant="h6">{suggestion.title}</Typography>
//                     <Typography variant="body2" color="textSecondary">
//                       {suggestion.description}
//                     </Typography>
//                   </CardContent>
//                 </CardActionArea>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>
//       </DialogContent>
//       <DialogActions>
//         <Button onClick={onClose}>Close</Button>
//         <Button onClick={() => setSuggestions([...suggestions].sort(() => Math.random() - 0.5))}>
//           Refresh Suggestions
//         </Button>
//       </DialogActions>
//     </Dialog>
//   );
// };

// // ==================== COMPONENT: Animation Panel ====================
// const AnimationPanel = ({ open, onClose, element, onApplyAnimation }) => {
//   const animations = [
//     { name: 'Fade In', value: 'fadeIn' },
//     { name: 'Slide From Right', value: 'slideRight' },
//     { name: 'Slide From Left', value: 'slideLeft' },
//     { name: 'Bounce', value: 'bounce' },
//     { name: 'Zoom In', value: 'zoomIn' },
//     { name: 'Spin', value: 'spin' }
//   ];

//   if (!open) return null;

//   return (
//     <Drawer anchor="right" open={open} onClose={onClose}>
//       <Box sx={{ width: 300, p: 2 }}>
//         <Typography variant="h6" gutterBottom>
//           Animation Effects
//         </Typography>
//         <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
//           Add animations to elements
//         </Typography>
        
//         <Grid container spacing={2}>
//           {animations.map((animation) => (
//             <Grid item xs={6} key={animation.value}>
//               <Card variant="outlined">
//                 <CardActionArea onClick={() => onApplyAnimation(animation.value)}>
//                   <CardContent sx={{ textAlign: 'center', py: 2 }}>
//                     <AnimationIcon color="primary" />
//                     <Typography variant="body2">{animation.name}</Typography>
//                   </CardContent>
//                 </CardActionArea>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>
        
//         <Box sx={{ mt: 3 }}>
//           <Typography variant="body2" gutterBottom>Animation Speed</Typography>
//           <Slider defaultValue={500} min={100} max={2000} step={100} />
//         </Box>
        
//         <Box sx={{ mt: 2 }}>
//           <Typography variant="body2" gutterBottom>Animation Delay</Typography>
//           <Slider defaultValue={0} min={0} max={2000} step={100} />
//         </Box>
//       </Box>
//     </Drawer>
//   );
// };

// // ==================== COMPONENT: Collaboration Cursor ====================
// const CollaborationCursor = ({ user, position }) => {
//   if (!position) return null;
  
//   return (
//     <Box
//       sx={{
//         position: 'absolute',
//         left: position.x,
//         top: position.y,
//         zIndex: 1000,
//         pointerEvents: 'none'
//       }}
//     >
//       <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
//         <Avatar sx={{ width: 24, height: 24, bgcolor: user.color }}>
//           {user.name.charAt(0)}
//         </Avatar>
//         <Box
//           sx={{
//             width: 2,
//             height: 20,
//             backgroundColor: user.color
//           }}
//         />
//       </Box>
//     </Box>
//   );
// };

// // ==================== COMPONENT: Version History ====================
// const VersionHistory = ({ open, onClose, versions, onRestoreVersion }) => {
//   if (!open) return null;

//   return (
//     <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
//       <DialogTitle>
//         <Box display="flex" alignItems="center" gap={1}>
//           <HistoryIcon />
//           Version History
//         </Box>
//       </DialogTitle>
//       <DialogContent>
//         <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
//           Restore previous versions of your presentation
//         </Typography>
        
//         {versions.map((version, index) => (
//           <Card key={version.id} sx={{ mb: 1 }}>
//             <CardActionArea onClick={() => onRestoreVersion(version)}>
//               <CardContent>
//                 <Box display="flex" justifyContent="space-between" alignItems="center">
//                   <Box>
//                     <Typography variant="body1">Version {versions.length - index}</Typography>
//                     <Typography variant="body2" color="textSecondary">
//                       {version.date.toLocaleString()}
//                     </Typography>
//                   </Box>
//                   <Chip label={version.slides.length + " slides"} size="small" />
//                 </Box>
//               </CardContent>
//             </CardActionArea>
//           </Card>
//         ))}
//       </DialogContent>
//       <DialogActions>
//         <Button onClick={onClose}>Close</Button>
//       </DialogActions>
//     </Dialog>
//   );
// };

// // ==================== COMPONENT: Draggable Element ====================
// const DraggableElement = ({ element, onUpdate, onSelect, isSelected, onDelete, users }) => {
//   const [isDragging, setIsDragging] = useState(false);
//   const elementRef = useRef();
//   const dragStartPos = useRef({ x: 0, y: 0 });

//   const handleMouseDown = (e) => {
//     if (e.target.closest('.resize-handle')) return;
    
//     setIsDragging(true);
//     dragStartPos.current = {
//       x: e.clientX - element.x,
//       y: e.clientY - element.y
//     };
    
//     document.addEventListener('mousemove', handleMouseMove);
//     document.addEventListener('mouseup', handleMouseUp);
//     e.stopPropagation();
//   };

//   const handleMouseMove = useCallback((e) => {
//     if (!isDragging) return;

//     const newX = e.clientX - dragStartPos.current.x;
//     const newY = e.clientY - dragStartPos.current.y;

//     onUpdate({
//       ...element,
//       x: Math.max(0, newX),
//       y: Math.max(0, newY)
//     });
//   }, [isDragging, element, onUpdate]);

//   const handleMouseUp = useCallback(() => {
//     setIsDragging(false);
//     document.removeEventListener('mousemove', handleMouseMove);
//     document.removeEventListener('mouseup', handleMouseUp);
//   }, [handleMouseMove]);

//   const handleResize = (e, direction) => {
//     e.stopPropagation();
//     const startX = e.clientX;
//     const startY = e.clientY;
//     const startWidth = element.width;
//     const startHeight = element.height;
//     const startLeft = element.x;
//     const startTop = element.y;

//     const handleMouseMove = (e) => {
//       const deltaX = e.clientX - startX;
//       const deltaY = e.clientY - startY;

//       let newWidth = startWidth;
//       let newHeight = startHeight;
//       let newX = startLeft;
//       let newY = startTop;

//       if (direction.includes('e')) newWidth = Math.max(20, startWidth + deltaX);
//       if (direction.includes('w')) {
//         newWidth = Math.max(20, startWidth - deltaX);
//         newX = startLeft + deltaX;
//       }
//       if (direction.includes('s')) newHeight = Math.max(20, startHeight + deltaY);
//       if (direction.includes('n')) {
//         newHeight = Math.max(20, startHeight - deltaY);
//         newY = startTop + deltaY;
//       }

//       onUpdate({
//         ...element,
//         width: newWidth,
//         height: newHeight,
//         x: Math.max(0, newX),
//         y: Math.max(0, newY)
//       });
//     };

//     const handleMouseUp = () => {
//       document.removeEventListener('mousemove', handleMouseMove);
//       document.removeEventListener('mouseup', handleMouseUp);
//     };

//     document.addEventListener('mousemove', handleMouseMove);
//     document.addEventListener('mouseup', handleMouseUp);
//   };

//   return (
//     <Box
//       ref={elementRef}
//       sx={{
//         position: 'absolute',
//         left: `${element.x}px`,
//         top: `${element.y}px`,
//         width: `${element.width}px`,
//         height: `${element.height}px`,
//         border: isSelected ? '2px dashed #2196f3' : '1px solid transparent',
//         backgroundColor: 'transparent',
//         cursor: isDragging ? 'grabbing' : 'grab',
//         overflow: 'hidden',
//         borderRadius: element.borderRadius || 0,
//         transform: `rotate(${element.rotation || 0}deg)`,
//         animation: element.animation ? `${element.animation} 0.5s forwards` : 'none',
//         '&:hover': {
//           border: isSelected ? '2px dashed #2196f3' : '1px dashed #2196f3'
//         }
//       }}
//       onMouseDown={handleMouseDown}
//       onClick={(e) => {
//         e.stopPropagation();
//         onSelect(element.id);
//       }}
//     >
//       {element.type === 'text' ? (
//         <Box
//           contentEditable
//           suppressContentEditableWarning
//           onBlur={(e) => onUpdate({ ...element, content: e.target.innerText })}
//           sx={{ 
//             width: '100%', 
//             height: '100%', 
//             p: 1,
//             outline: 'none',
//             fontSize: element.fontSize || '16px',
//             fontWeight: element.fontWeight || 'normal',
//             color: element.color || '#000000',
//             fontFamily: element.fontFamily || 'Arial',
//             textAlign: element.textAlign || 'left',
//             backgroundColor: element.backgroundColor || 'transparent',
//             display: 'flex',
//             alignItems: element.alignItems || 'flex-start',
//             justifyContent: element.justifyContent || 'flex-start'
//           }}
//         >
//           {element.content}
//         </Box>
//       ) : element.type === 'image' ? (
//         <Box
//           component="img"
//           src={element.content}
//           alt=""
//           sx={{ 
//             width: '100%', 
//             height: '100%', 
//             objectFit: element.objectFit || 'contain',
//             filter: element.filter || 'none',
//             opacity: element.opacity ?? 1,
//             borderRadius: element.borderRadius || 0
//           }}
//         />
//       ) : (
//         <Box
//           sx={{
//             width: '100%',
//             height: '100%',
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//             fontSize: element.fontSize || '24px',
//             color: element.color || '#000000',
//             backgroundColor: element.backgroundColor || 'transparent'
//           }}
//         >
//           {element.content}
//         </Box>
//       )}
      
//       {isSelected && (
//         <>
//           <Box
//             className="resize-handle"
//             sx={{
//               position: 'absolute',
//               width: 10,
//               height: 10,
//               backgroundColor: '#2196f3',
//               border: '2px solid white',
//               borderRadius: '50%',
//               cursor: 'nwse-resize'
//             }}
//             style={{ top: -5, left: -5 }}
//             onMouseDown={(e) => handleResize(e, 'nw')}
//           />
//           <Box
//             className="resize-handle"
//             sx={{
//               position: 'absolute',
//               width: 10,
//               height: 10,
//               backgroundColor: '#2196f3',
//               border: '2px solid white',
//               borderRadius: '50%',
//               cursor: 'nesw-resize'
//             }}
//             style={{ top: -5, right: -5 }}
//             onMouseDown={(e) => handleResize(e, 'ne')}
//           />
//           <Box
//             className="resize-handle"
//             sx={{
//               position: 'absolute',
//               width: 10,
//               height: 10,
//               backgroundColor: '#2196f3',
//               border: '2px solid white',
//               borderRadius: '50%',
//               cursor: 'nesw-resize'
//             }}
//             style={{ bottom: -5, left: -5 }}
//             onMouseDown={(e) => handleResize(e, 'sw')}
//           />
//           <Box
//             className="resize-handle"
//             sx={{
//               position: 'absolute',
//               width: 10,
//               height: 10,
//               backgroundColor: '#2196f3',
//               border: '2px solid white',
//               borderRadius: '50%',
//               cursor: 'nwse-resize'
//             }}
//             style={{ bottom: -5, right: -5 }}
//             onMouseDown={(e) => handleResize(e, 'se')}
//           />
//         </>
//       )}
      
//       {/* Show collaboration avatars for elements being edited by others */}
//       {users.map(user => (
//         <CollaborationCursor 
//           key={user.id} 
//           user={user} 
//           position={user.activeElementId === element.id ? user.cursorPosition : null} 
//         />
//       ))}
//     </Box>
//   );
// };

// // ==================== COMPONENT: Template Gallery ====================
// const TemplateGallery = ({ open, onClose, onSelectTemplate }) => {
//   const templates = [
//     {
//       id: 'interactive',
//       name: 'Interactive Dashboard',
//       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//       elements: [
//         {
//           id: 'title',
//           type: 'text',
//           content: 'Performance Dashboard',
//           x: 50,
//           y: 40,
//           width: 500,
//           height: 50,
//           fontSize: '32px',
//           fontWeight: 'bold',
//           color: '#ffffff',
//           textAlign: 'left'
//         },
//         {
//           id: 'card1',
//           type: 'text',
//           content: '📈 Revenue: $1.2M',
//           x: 50,
//           y: 120,
//           width: 200,
//           height: 100,
//           fontSize: '18px',
//           color: '#ffffff',
//           backgroundColor: 'rgba(255,255,255,0.2)',
//           textAlign: 'center',
//           borderRadius: '12px'
//         },
//         {
//           id: 'card2',
//           type: 'text',
//           content: '👥 Users: 24.5K',
//           x: 280,
//           y: 120,
//           width: 200,
//           height: 100,
//           fontSize: '18px',
//           color: '#ffffff',
//           backgroundColor: 'rgba(255,255,255,0.2)',
//           textAlign: 'center',
//           borderRadius: '12px'
//         },
//         {
//           id: 'card3',
//           type: 'text',
//           content: '📊 Growth: +18%',
//           x: 510,
//           y: 120,
//           width: 200,
//           height: 100,
//           fontSize: '18px',
//           color: '#ffffff',
//           backgroundColor: 'rgba(255,255,255,0.2)',
//           textAlign: 'center',
//           borderRadius: '12px'
//         }
//       ]
//     },
//     {
//       id: 'timeline',
//       name: 'Timeline Presentation',
//       background: '#ffffff',
//       elements: [
//         {
//           id: 'title',
//           type: 'text',
//           content: 'Project Timeline',
//           x: 50,
//           y: 40,
//           width: 500,
//           height: 50,
//           fontSize: '32px',
//           fontWeight: 'bold',
//           color: '#2c3e50',
//           textAlign: 'left'
//         },
//         {
//           id: 'line',
//           type: 'text',
//           content: '————————————————————————————————————————',
//           x: 100,
//           y: 200,
//           width: 600,
//           height: 10,
//           fontSize: '24px',
//           color: '#3498db',
//           textAlign: 'left'
//         },
//         {
//           id: 'milestone1',
//           type: 'text',
//           content: 'Q1 Launch',
//           x: 100,
//           y: 180,
//           width: 100,
//           height: 40,
//           fontSize: '14px',
//           color: '#ffffff',
//           backgroundColor: '#e74c3c',
//           textAlign: 'center',
//           borderRadius: '20px'
//         },
//         {
//           id: 'milestone2',
//           type: 'text',
//           content: 'Q2 Growth',
//           x: 300,
//           y: 180,
//           width: 100,
//           height: 40,
//           fontSize: '14px',
//           color: '#ffffff',
//           backgroundColor: '#3498db',
//           textAlign: 'center',
//           borderRadius: '20px'
//         },
//         {
//           id: 'milestone3',
//           type: 'text',
//           content: 'Q3 Expansion',
//           x: 500,
//           y: 180,
//           width: 100,
//           height: 40,
//           fontSize: '14px',
//           color: '#ffffff',
//           backgroundColor: '#2ecc71',
//           textAlign: 'center',
//           borderRadius: '20px'
//         }
//       ]
//     },
//     {
//       id: 'minimal',
//       name: 'Minimalist Design',
//       background: '#ffffff',
//       elements: [
//         {
//           id: 'title',
//           type: 'text',
//           content: 'Minimalist Approach',
//           x: 50,
//           y: 100,
//           width: 700,
//           height: 60,
//           fontSize: '42px',
//           fontWeight: 'bold',
//           color: '#2c3e50',
//           textAlign: 'center'
//         },
//         {
//           id: 'subtitle',
//           type: 'text',
//           content: 'Less is more',
//           x: 50,
//           y: 180,
//           width: 700,
//           height: 40,
//           fontSize: '24px',
//           color: '#7f8c8d',
//           textAlign: 'center'
//         },
//         {
//           id: 'divider',
//           type: 'text',
//           content: '—',
//           x: 380,
//           y: 230,
//           width: 40,
//           height: 20,
//           fontSize: '24px',
//           color: '#bdc3c7',
//           textAlign: 'center'
//         }
//       ]
//     },
//     {
//       id: 'dark',
//       name: 'Dark Theme',
//       background: '#2c3e50',
//       elements: [
//         {
//           id: 'title',
//           type: 'text',
//           content: 'Dark Mode Presentation',
//           x: 50,
//           y: 100,
//           width: 700,
//           height: 60,
//           fontSize: '42px',
//           fontWeight: 'bold',
//           color: '#ecf0f1',
//           textAlign: 'center'
//         },
//         {
//           id: 'feature1',
//           type: 'text',
//           content: '🌙 Easy on the eyes',
//           x: 150,
//           y: 200,
//           width: 200,
//           height: 40,
//           fontSize: '18px',
//           color: '#ecf0f1',
//           textAlign: 'left'
//         },
//         {
//           id: 'feature2',
//           type: 'text',
//           content: '⚡ Reduces eye strain',
//           x: 150,
//           y: 250,
//           width: 200,
//           height: 40,
//           fontSize: '18px',
//           color: '#ecf0f1',
//           textAlign: 'left'
//         },
//         {
//           id: 'feature3',
//           type: 'text',
//           content: '🎨 Modern aesthetic',
//           x: 150,
//           y: 300,
//           width: 200,
//           height: 40,
//           fontSize: '18px',
//           color: '#ecf0f1',
//           textAlign: 'left'
//         }
//       ]
//     }
//   ];

//   if (!open) return null;

//   return (
//     <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
//       <DialogTitle>Choose a Template</DialogTitle>
//       <DialogContent>
//         <Tabs>
//           <Tab label="All" />
//           <Tab label="Business" />
//           <Tab label="Creative" />
//           <Tab label="Minimal" />
//         </Tabs>
        
//         <Grid container spacing={2} sx={{ mt: 1 }}>
//           {templates.map((template) => (
//             <Grid item xs={12} md={6} key={template.id}>
//               <Card>
//                 <CardActionArea onClick={() => onSelectTemplate(template)}>
//                   <Box
//                     sx={{
//                       height: 160,
//                       background: template.background,
//                       position: 'relative',
//                       overflow: 'hidden'
//                     }}
//                   >
//                     {template.elements.slice(0, 4).map((el, idx) => (
//                       <Box
//                         key={idx}
//                         sx={{
//                           position: 'absolute',
//                           left: `${el.x / 5}px`,
//                           top: `${el.y / 5}px`,
//                           width: `${el.width / 5}px`,
//                           height: `${el.height / 5}px`,
//                           backgroundColor: el.backgroundColor || 'transparent',
//                           border: el.backgroundColor ? 'none' : '1px solid #999',
//                           fontSize: '6px',
//                           color: el.color || '#000',
//                           display: 'flex',
//                           alignItems: 'center',
//                           justifyContent: 'center',
//                           overflow: 'hidden',
//                           borderRadius: el.borderRadius || 0
//                         }}
//                       >
//                         {el.type === 'text' ? 'T' : 'Img'}
//                       </Box>
//                     ))}
//                   </Box>
//                   <CardContent>
//                     <Typography variant="h6">{template.name}</Typography>
//                     <Typography variant="body2" color="textSecondary">
//                       {template.elements.length} elements
//                     </Typography>
//                   </CardContent>
//                 </CardActionArea>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>
//       </DialogContent>
//       <DialogActions>
//         <Button onClick={onClose}>Cancel</Button>
//       </DialogActions>
//     </Dialog>
//   );
// };

// // ==================== MAIN COMPONENT: Advanced Slide Editor ====================
// const AdvancedSlideEditor = () => {
//   const [slides, setSlides] = useState([
//     {
//       id: 0,
//       title: 'Interactive Dashboard',
//       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//       elements: [
//         {
//           id: 'title',
//           type: 'text',
//           content: 'Performance Dashboard',
//           x: 50,
//           y: 40,
//           width: 500,
//           height: 50,
//           fontSize: '32px',
//           fontWeight: 'bold',
//           color: '#ffffff',
//           textAlign: 'left'
//         },
//         {
//           id: 'card1',
//           type: 'text',
//           content: '📈 Revenue: $1.2M',
//           x: 50,
//           y: 120,
//           width: 200,
//           height: 100,
//           fontSize: '18px',
//           color: '#ffffff',
//           backgroundColor: 'rgba(255,255,255,0.2)',
//           textAlign: 'center',
//           borderRadius: '12px'
//         }
//       ]
//     }
//   ]);
  
//   const [activeSlideIndex, setActiveSlideIndex] = useState(0);
//   const [selectedElementId, setSelectedElementId] = useState(null);
//   const [imageDialogOpen, setImageDialogOpen] = useState(false);
//   const [templateDialogOpen, setTemplateDialogOpen] = useState(false);
//   const [backgroundDialogOpen, setBackgroundDialogOpen] = useState(false);
//   const [animationPanelOpen, setAnimationPanelOpen] = useState(false);
//   const [aiAssistantOpen, setAiAssistantOpen] = useState(false);
//   const [historyOpen, setHistoryOpen] = useState(false);
//   const [formattingOpen, setFormattingOpen] = useState(false);
//   const [collaborationUsers, setCollaborationUsers] = useState([
//     { id: 1, name: 'Alex', color: '#ff5252', cursorPosition: null, activeElementId: null },
//     { id: 2, name: 'Taylor', color: '#2196f3', cursorPosition: { x: 300, y: 200 }, activeElementId: null }
//   ]);
//   const [versions, setVersions] = useState([
//     { id: 1, date: new Date(Date.now() - 86400000), slides: [] },
//     { id: 2, date: new Date(Date.now() - 43200000), slides: [] }
//   ]);
  
//   const slideContainerRef = useRef();

//   // Simulate live collaboration
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCollaborationUsers(users => 
//         users.map(user => ({
//           ...user,
//           cursorPosition: user.cursorPosition ? {
//             x: user.cursorPosition.x + (Math.random() * 40 - 20),
//             y: user.cursorPosition.y + (Math.random() * 40 - 20)
//           } : null
//         }))
//       );
//     }, 2000);
    
//     return () => clearInterval(interval);
//   }, []);

//   const addNewSlide = (template = null) => {
//     const newSlide = template ? {
//       ...template,
//       id: slides.length,
//     } : {
//       id: slides.length,
//       title: `Slide ${slides.length + 1}`,
//       background: '#ffffff',
//       elements: []
//     };
    
//     setSlides([...slides, newSlide]);
//     setActiveSlideIndex(slides.length);
//     setTemplateDialogOpen(false);
//   };

//   const addTextElement = () => {
//     const newElement = {
//       id: `text-${Date.now()}`,
//       type: 'text',
//       content: 'Double click to edit',
//       x: 100,
//       y: 100,
//       width: 200,
//       height: 40,
//       color: '#000000',
//       backgroundColor: 'transparent'
//     };
    
//     const newSlides = [...slides];
//     newSlides[activeSlideIndex].elements.push(newElement);
//     setSlides(newSlides);
//     setSelectedElementId(newElement.id);
//   };

//   const addImageElement = (url) => {
//     if (!url) return;
    
//     const newElement = {
//       id: `image-${Date.now()}`,
//       type: 'image',
//       content: url,
//       x: 100,
//       y: 100,
//       width: 200,
//       height: 150,
//       objectFit: 'contain'
//     };
    
//     const newSlides = [...slides];
//     newSlides[activeSlideIndex].elements.push(newElement);
//     setSlides(newSlides);
//     setSelectedElementId(newElement.id);
//     setImageDialogOpen(false);
//   };

//   const updateElement = (updatedElement) => {
//     const newSlides = [...slides];
//     const elementIndex = newSlides[activeSlideIndex].elements.findIndex(
//       el => el.id === updatedElement.id
//     );
    
//     if (elementIndex !== -1) {
//       newSlides[activeSlideIndex].elements[elementIndex] = updatedElement;
//       setSlides(newSlides);
//     }
//   };

//   const applyAnimation = (animationType) => {
//     if (!selectedElementId) return;
    
//     const newSlides = [...slides];
//     const elementIndex = newSlides[activeSlideIndex].elements.findIndex(
//       el => el.id === selectedElementId
//     );
    
//     if (elementIndex !== -1) {
//       newSlides[activeSlideIndex].elements[elementIndex] = {
//         ...newSlides[activeSlideIndex].elements[elementIndex],
//         animation: animationType
//       };
//       setSlides(newSlides);
//     }
//   };

//   const applyAISuggestion = (suggestion) => {
//     // In a real app, this would use AI to modify the design
//     const newSlides = [...slides];
//     const activeSlide = newSlides[activeSlideIndex];
    
//     switch(suggestion.type) {
//       case 'layout':
//         // Rearrange elements for better layout
//         activeSlide.elements.forEach((el, index) => {
//           el.x = 50 + (index % 2) * 350;
//           el.y = 100 + Math.floor(index / 2) * 120;
//         });
//         break;
//       case 'colors':
//         // Apply new color scheme
//         activeSlide.background = 'linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)';
//         activeSlide.elements.forEach(el => {
//           if (el.type === 'text') el.color = '#ffffff';
//         });
//         break;
//       default:
//         break;
//     }
    
//     setSlides(newSlides);
//   };

//   const activeSlide = slides[activeSlideIndex];
//   const selectedElement = activeSlide.elements.find(el => el.id === selectedElementId);

//   return (
//     <Box sx={{ display: 'flex', height: '100vh', flexDirection: 'column', backgroundColor: '#f5f5f5' }}>
//       {/* Enhanced Ribbon with more options */}
//       <AppBar position="static" color="default" elevation={1} sx={{ backgroundColor: '#2c3e50', color: 'white' }}>
//         <Toolbar variant="dense" sx={{ minHeight: '48px !important' }}>
//           <Typography variant="h6" sx={{ flexGrow: 1, display: 'flex', alignItems: 'center' }}>
//             <AutoAwesomeIcon sx={{ mr: 1 }} />
//             Visionary Slides
//           </Typography>
          
//           <Box sx={{ display: 'flex', gap: 1 }}>
//             <Tooltip title="AI Assistant">
//               <IconButton color="inherit" onClick={() => setAiAssistantOpen(true)}>
//                 <AIIcon />
//               </IconButton>
//             </Tooltip>
//             <Tooltip title="Collaborate">
//               <IconButton color="inherit">
//                 <CollaborationIcon />
//               </IconButton>
//             </Tooltip>
//             <Tooltip title="History">
//               <IconButton color="inherit" onClick={() => setHistoryOpen(true)}>
//                 <HistoryIcon />
//               </IconButton>
//             </Tooltip>
//             <Tooltip title="Present">
//               <IconButton color="inherit">
//                 <PresentIcon />
//               </IconButton>
//             </Tooltip>
//             <Tooltip title="Share">
//               <IconButton color="inherit">
//                 <ShareIcon />
//               </IconButton>
//             </Tooltip>
//           </Box>
//         </Toolbar>
        
//         <Box sx={{ backgroundColor: 'white', p: 1, display: 'flex', gap: 1, borderBottom: '1px solid #e0e0e0' }}>
//           <Button
//             variant="contained"
//             startIcon={<TemplateIcon />}
//             onClick={() => setTemplateDialogOpen(true)}
//             size="small"
//           >
//             Templates
//           </Button>
          
//           <Button
//             variant="outlined"
//             startIcon={<TextIcon />}
//             onClick={addTextElement}
//             size="small"
//           >
//             Text
//           </Button>
          
//           <Button
//             variant="outlined"
//             startIcon={<ImageIcon />}
//             onClick={() => setImageDialogOpen(true)}
//             size="small"
//           >
//             Image
//           </Button>
          
//           <Button
//             variant="outlined"
//             startIcon={<BackgroundIcon />}
//             onClick={() => setBackgroundDialogOpen(true)}
//             size="small"
//           >
//             Background
//           </Button>
          
//           <Button
//             variant="outlined"
//             startIcon={<AnimationIcon />}
//             onClick={() => setAnimationPanelOpen(true)}
//             disabled={!selectedElement}
//             size="small"
//           >
//             Animation
//           </Button>
          
//           <Button
//             variant="outlined"
//             startIcon={<StyleIcon />}
//             onClick={() => setFormattingOpen(true)}
//             disabled={!selectedElement}
//             size="small"
//           >
//             Format
//           </Button>
//         </Box>
//       </AppBar>
      
//       <Box sx={{ display: 'flex', flexGrow: 1, overflow: 'hidden' }}>
//         {/* Left Sidebar - Slides List */}
//         <Paper elevation={1} sx={{ width: 220, flexShrink: 0, p: 2, overflowY: 'auto', backgroundColor: '#f9f9f9' }}>
//           <Typography variant="h6" gutterBottom>
//             Slides
//           </Typography>
          
//           {slides.map((slide, index) => (
//             <Card 
//               key={slide.id} 
//               sx={{ 
//                 mb: 1, 
//                 cursor: 'pointer',
//                 border: index === activeSlideIndex ? '2px solid #2196f3' : '1px solid #e0e0e0'
//               }}
//               onClick={() => setActiveSlideIndex(index)}
//             >
//               <Box
//                 sx={{
//                   height: 80,
//                   background: slide.background,
//                   position: 'relative',
//                   overflow: 'hidden'
//                 }}
//               >
//                 {slide.elements.slice(0, 3).map((el, idx) => (
//                   <Box
//                     key={idx}
//                     sx={{
//                       position: 'absolute',
//                       left: `${el.x / 10}px`,
//                       top: `${el.y / 10}px`,
//                       width: `${el.width / 10}px`,
//                       height: `${el.height / 10}px`,
//                       backgroundColor: el.backgroundColor || 'transparent',
//                       border: '1px solid rgba(0,0,0,0.2)',
//                       fontSize: '6px',
//                       color: el.color || '#000',
//                       display: 'flex',
//                       alignItems: 'center',
//                       justifyContent: 'center',
//                       overflow: 'hidden'
//                     }}
//                   >
//                     {el.type === 'text' ? 'T' : 'Img'}
//                   </Box>
//                 ))}
//               </Box>
//               <CardContent sx={{ p: 1 }}>
//                 <Typography variant="body2">{slide.title}</Typography>
//               </CardContent>
//             </Card>
//           ))}
          
//           <Fab
//             color="primary"
//             aria-label="add"
//             onClick={() => setTemplateDialogOpen(true)}
//             sx={{ position: 'sticky', bottom: 16, left: '50%', transform: 'translateX(-50%)' }}
//           >
//             <AddIcon />
//           </Fab>
//         </Paper>

//         {/* Main Content Area */}
//         <Box component="main" sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2, gap: 2 }}>
//           <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//             <Typography variant="h6">
//               {activeSlide.title}
//             </Typography>
            
//             <Box sx={{ display: 'flex', gap: 1 }}>
//               <Tooltip title="Zoom Out">
//                 <IconButton size="small">
//                   <ZoomOutIcon />
//                 </IconButton>
//               </Tooltip>
//               <Tooltip title="Zoom In">
//                 <IconButton size="small">
//                   <ZoomInIcon />
//                 </IconButton>
//               </Tooltip>
//               <Chip label="Editing" color="primary" size="small" />
//               <Chip 
//                 icon={<CollaborationIcon />} 
//                 label={`${collaborationUsers.length} collaborators`} 
//                 variant="outlined" 
//                 size="small" 
//               />
//             </Box>
//           </Box>
          
//           <Paper
//             ref={slideContainerRef}
//             sx={{
//               flexGrow: 1,
//               display: 'flex',
//               justifyContent: 'center',
//               alignItems: 'center',
//               p: 2,
//               backgroundColor: '#e0e0e0',
//               position: 'relative',
//               overflow: 'auto',
//               backgroundImage: 'linear-gradient(45deg, #f0f0f0 25%, transparent 25%), linear-gradient(-45deg, #f0f0f0 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #f0f0f0 75%), linear-gradient(-45deg, transparent 75%, #f0f0f0 75%)',
//               backgroundSize: '20px 20px',
//               backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
//             }}
//             onClick={(e) => {
//               if (e.target === slideContainerRef.current) {
//                 setSelectedElementId(null);
//                 setFormattingOpen(false);
//               }
//             }}
//           >
//             <Paper
//               elevation={3}
//               sx={{
//                 width: 800,
//                 height: 450,
//                 background: activeSlide.background,
//                 position: 'relative',
//                 overflow: 'hidden'
//               }}
//             >
//               {activeSlide.elements.map(element => (
//                 <DraggableElement
//                   key={element.id}
//                   element={element}
//                   onUpdate={updateElement}
//                   onSelect={setSelectedElementId}
//                   onDelete={() => {
//                     const newSlides = [...slides];
//                     newSlides[activeSlideIndex].elements = newSlides[activeSlideIndex].elements.filter(
//                       el => el.id !== element.id
//                     );
//                     setSlides(newSlides);
//                   }}
//                   isSelected={selectedElementId === element.id}
//                   users={collaborationUsers}
//                 />
//               ))}
//             </Paper>
//           </Paper>
//         </Box>

//         {/* Right Sidebar - Properties Panel */}
//         <Paper elevation={1} sx={{ width: 280, flexShrink: 0, p: 2, overflowY: 'auto', backgroundColor: '#f9f9f9' }}>
//           <Typography variant="h6" gutterBottom>
//             Properties
//           </Typography>
          
//           <Accordion defaultExpanded>
//             <AccordionSummary expandIcon={<ExpandMoreIcon />}>
//               <Typography>Slide Properties</Typography>
//             </AccordionSummary>
//             <AccordionDetails>
//               <TextField
//                 label="Slide Title"
//                 value={activeSlide.title}
//                 onChange={(e) => {
//                   const newSlides = [...slides];
//                   newSlides[activeSlideIndex].title = e.target.value;
//                   setSlides(newSlides);
//                 }}
//                 fullWidth
//                 size="small"
//                 sx={{ mb: 2 }}
//               />
              
//               <Button
//                 variant="outlined"
//                 startIcon={<BackgroundIcon />}
//                 onClick={() => setBackgroundDialogOpen(true)}
//                 fullWidth
//                 sx={{ mb: 2 }}
//               >
//                 Change Background
//               </Button>
              
//               <FormControlLabel
//                 control={<Switch defaultChecked />}
//                 label="Grid Snapping"
//               />
//             </AccordionDetails>
//           </Accordion>
          
//           {selectedElement && (
//             <Accordion defaultExpanded>
//               <AccordionSummary expandIcon={<ExpandMoreIcon />}>
//                 <Typography>Element Properties</Typography>
//               </AccordionSummary>
//               <AccordionDetails>
//                 <Typography variant="body2" gutterBottom>
//                   Selected: {selectedElement.type}
//                 </Typography>
                
//                 <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
//                   <TextField
//                     label="X"
//                     type="number"
//                     value={selectedElement.x}
//                     onChange={(e) => updateElement({
//                       ...selectedElement,
//                       x: parseInt(e.target.value)
//                     })}
//                     size="small"
//                   />
                  
//                   <TextField
//                     label="Y"
//                     type="number"
//                     value={selectedElement.y}
//                     onChange={(e) => updateElement({
//                       ...selectedElement,
//                       y: parseInt(e.target.value)
//                     })}
//                     size="small"
//                   />
//                 </Box>
                
//                 <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
//                   <TextField
//                     label="Width"
//                     type="number"
//                     value={selectedElement.width}
//                     onChange={(e) => updateElement({
//                       ...selectedElement,
//                       width: parseInt(e.target.value)
//                     })}
//                     size="small"
//                   />
                  
//                   <TextField
//                     label="Height"
//                     type="number"
//                     value={selectedElement.height}
//                     onChange={(e) => updateElement({
//                       ...selectedElement,
//                       height: parseInt(e.target.value)
//                     })}
//                     size="small"
//                   />
//                 </Box>
                
//                 <Button
//                   variant="outlined"
//                   startIcon={<AnimationIcon />}
//                   onClick={() => setAnimationPanelOpen(true)}
//                   fullWidth
//                 >
//                   Add Animation
//                 </Button>
//               </AccordionDetails>
//             </Accordion>
//           )}
//         </Paper>
//       </Box>

//       {/* AI Design Assistant */}
//       <AIDesignAssistant
//         open={aiAssistantOpen}
//         onClose={() => setAiAssistantOpen(false)}
//         onApplySuggestion={applyAISuggestion}
//       />
      
//       {/* Animation Panel */}
//       <AnimationPanel
//         open={animationPanelOpen}
//         onClose={() => setAnimationPanelOpen(false)}
//         element={selectedElement}
//         onApplyAnimation={applyAnimation}
//       />
      
//       {/* Version History */}
//       <VersionHistory
//         open={historyOpen}
//         onClose={() => setHistoryOpen(false)}
//         versions={versions}
//         onRestoreVersion={(version) => {
//           // In a real app, this would restore the selected version
//           console.log('Restoring version:', version);
//           setHistoryOpen(false);
//         }}
//       />
      
//       {/* Template Gallery */}
//       <TemplateGallery 
//         open={templateDialogOpen} 
//         onClose={() => setTemplateDialogOpen(false)}
//         onSelectTemplate={addNewSlide}
//       />
//     </Box>
//   );
// };

// export default AdvancedSlideEditor;


import React, { useState, useRef } from 'react';
import {
  AppBar,
  Toolbar,
  Drawer,
  Box,
  Card,
  CardContent,
  IconButton,
  Button,
  ButtonGroup,
  ToggleButtonGroup,
  ToggleButton,
  Slider,
  Typography,
  Divider,
  Fab,
  Dialog,
  DialogContent,
  DialogActions,
  Tooltip,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  TextFields as TextIcon,
  Image as ImageIcon,
  Shapes as ShapesIcon,
  FormatShapes as FormatShapesIcon,
  // Category as ShapesIcon,
  Visibility as PreviewIcon,
  Download as DownloadIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  FormatBold as BoldIcon,
  FormatItalic as ItalicIcon,
  FormatAlignLeft as AlignLeftIcon,
  FormatAlignCenter as AlignCenterIcon,
  FormatAlignRight as AlignRightIcon,
  Close as CloseIcon,
  Gradient as GradientIcon,
  Wallpaper as WallpaperIcon,
  ColorLens as ColorLensIcon,
  ArrowBack as ArrowBackIcon,
  ArrowForward as ArrowForwardIcon
} from '@mui/icons-material';
import { ChromePicker } from 'react-color';
import { Rnd } from 'react-rnd';
import './SlideEditor.css';

const SlideEditor = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [slides, setSlides] = useState([{ id: 1, elements: [], background: { type: 'solid', color: '#ffffff' } }]);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [selectedElement, setSelectedElement] = useState(null);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(!isMobile);
  const [textFormat, setTextFormat] = useState({
    bold: false,
    italic: false,
    alignment: 'left'
  });

  const currentSlide = slides[currentSlideIndex];
  const fileInputRef = useRef(null);

  // Add a new slide
  const addSlide = () => {
    const newSlide = {
      id: slides.length + 1,
      elements: [],
      background: { type: 'solid', color: '#ffffff' }
    };
    setSlides([...slides, newSlide]);
    setCurrentSlideIndex(slides.length);
  };

  // Remove current slide
  const removeSlide = () => {
    if (slides.length <= 1) return;
    const newSlides = slides.filter((_, index) => index !== currentSlideIndex);
    setSlides(newSlides);
    setCurrentSlideIndex(Math.min(currentSlideIndex, newSlides.length - 1));
  };

  // Add a text element
  const addTextElement = () => {
    const newElement = {
      id: `element-${Date.now()}`,
      type: 'text',
      content: 'Double click to edit',
      x: 100,
      y: 100,
      width: 200,
      height: 50,
      fontSize: 16,
      fontFamily: 'Roboto',
      color: '#000000',
      fontWeight: 'normal',
      fontStyle: 'normal',
      textAlign: 'left'
    };
    updateSlideElements([...currentSlide.elements, newElement]);
    setSelectedElement(newElement.id);
  };

  // Add an image element
  const addImageElement = () => {
    fileInputRef.current.click();
  };

  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const newElement = {
          id: `element-${Date.now()}`,
          type: 'image',
          src: event.target.result,
          x: 100,
          y: 100,
          width: 200,
          height: 100
        };
        updateSlideElements([...currentSlide.elements, newElement]);
        setSelectedElement(newElement.id);
      };
      reader.readAsDataURL(file);
    }
  };

  // Add a shape element
  const addShapeElement = (shapeType) => {
    const colors = ['#4c6ef5', '#fa5252', '#40c057', '#fab005', '#7950f2'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    const newElement = {
      id: `element-${Date.now()}`,
      type: 'shape',
      shape: shapeType,
      x: 100,
      y: 100,
      width: 100,
      height: 100,
      fill: randomColor
    };
    updateSlideElements([...currentSlide.elements, newElement]);
    setSelectedElement(newElement.id);
  };

  // Update slide elements
  const updateSlideElements = (elements) => {
    const newSlides = [...slides];
    newSlides[currentSlideIndex].elements = elements;
    setSlides(newSlides);
  };

  // Handle element selection
  const handleElementSelect = (elementId) => {
    setSelectedElement(elementId);
  };

  // Handle element movement
  const handleElementDragStop = (id, x, y) => {
    const updatedElements = currentSlide.elements.map(element => 
      element.id === id ? { ...element, x, y } : element
    );
    updateSlideElements(updatedElements);
  };

  // Handle element resize
  const handleElementResize = (id, width, height) => {
    const updatedElements = currentSlide.elements.map(element => 
      element.id === id ? { ...element, width, height } : element
    );
    updateSlideElements(updatedElements);
  };

  // Handle text formatting
  const handleTextFormat = (format, value) => {
    const updatedElements = currentSlide.elements.map(element => {
      if (element.id === selectedElement && element.type === 'text') {
        return { ...element, [format]: value };
      }
      return element;
    });
    updateSlideElements(updatedElements);
  };

  // Handle text content change
  const handleTextChange = (e, id) => {
    const updatedElements = currentSlide.elements.map(element => {
      if (element.id === id && element.type === 'text') {
        return { ...element, content: e.target.textContent };
      }
      return element;
    });
    updateSlideElements(updatedElements);
  };

  // Handle background change
  const handleBackgroundChange = (type, value) => {
    const newSlides = [...slides];
    newSlides[currentSlideIndex].background = { type, value };
    setSlides(newSlides);
  };

  // Export to PPTX
  const exportToPPTX = () => {
    alert('Exporting to PPTX would be implemented here with the docx library');
  };

  // Navigate to previous slide
  const goToPreviousSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(currentSlideIndex - 1);
    }
  };

  // Navigate to next slide
  const goToNextSlide = () => {
    if (currentSlideIndex < slides.length - 1) {
      setCurrentSlideIndex(currentSlideIndex + 1);
    }
  };

  // Handle text formatting changes
  const handleFormatChange = (format, value) => {
    setTextFormat({ ...textFormat, [format]: value });
    handleTextFormat(format === 'bold' ? 'fontWeight' : format === 'italic' ? 'fontStyle' : 'textAlign', 
                    format === 'bold' || format === 'italic' ? (value ? 'bold' : 'normal') : value);
  };

  // Render element based on type
  const renderElement = (element) => {
    switch (element.type) {
      case 'text':
        return (
          <div
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) => handleTextChange(e, element.id)}
            style={{
              fontSize: `${element.fontSize}px`,
              fontFamily: element.fontFamily,
              color: element.color,
              fontWeight: element.fontWeight,
              fontStyle: element.fontStyle,
              textAlign: element.textAlign,
              width: '100%',
              height: '100%',
              padding: '8px',
              boxSizing: 'border-box',
              outline: 'none'
            }}
          >
            {element.content}
          </div>
        );
      case 'image':
        return (
          <img
            src={element.src}
            alt="Slide element"
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        );
      case 'shape':
        return (
          <div
            style={{
              width: '100%',
              height: '100%',
              backgroundColor: element.fill,
              borderRadius: element.shape === 'circle' ? '50%' : 
                           element.shape === 'triangle' ? '0' : '4px',
              clipPath: element.shape === 'triangle' ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : 'none'
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      {/* Hidden file input for image upload */}
      <input 
        type="file" 
        ref={fileInputRef} 
        style={{ display: 'none' }} 
        accept="image/*" 
        onChange={handleImageUpload} 
      />
      
      {/* App Bar */}
      <AppBar position="static" color="default" elevation={1}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Slide Editor
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Tooltip title="Add Slide">
              <IconButton onClick={addSlide} color="primary">
                <AddIcon />
              </IconButton>
            </Tooltip>
            
            <Tooltip title="Remove Slide">
              <span>
                <IconButton onClick={removeSlide} disabled={slides.length <= 1}>
                  <DeleteIcon />
                </IconButton>
              </span>
            </Tooltip>
            
            <Tooltip title="Preview">
              <IconButton 
                onClick={() => setIsPreviewMode(!isPreviewMode)} 
                color={isPreviewMode ? 'primary' : 'default'}
              >
                <PreviewIcon />
              </IconButton>
            </Tooltip>
            
            <Tooltip title="Export PPTX">
              <IconButton onClick={exportToPPTX}>
                <DownloadIcon />
              </IconButton>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBar>

      <Box sx={{ display: 'flex', flexGrow: 1, overflow: 'hidden' }}>
        {/* Left Sidebar */}
        {!isMobile && (
          <Drawer
            variant="persistent"
            open={drawerOpen}
            sx={{
              width: drawerOpen ? 280 : 0,
              flexShrink: 0,
              '& .MuiDrawer-paper': {
                width: 280,
                boxSizing: 'border-box',
                position: 'relative',
              },
            }}
          >
            <Box sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Slides
              </Typography>
              
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 3 }}>
                {slides.map((slide, index) => (
                  <Card 
                    key={slide.id}
                    variant="outlined"
                    sx={{ 
                      cursor: 'pointer',
                      borderColor: index === currentSlideIndex ? 'primary.main' : 'divider',
                      backgroundColor: index === currentSlideIndex ? 'primary.light' : 'background.paper'
                    }}
                    onClick={() => setCurrentSlideIndex(index)}
                  >
                    <CardContent sx={{ py: 1, '&:last-child': { pb: 1 } }}>
                      <Typography variant="body2">
                        Slide {index + 1}
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
              </Box>
              
              <Divider sx={{ my: 2 }} />
              
              <Typography variant="h6" gutterBottom>
                Add Elements
              </Typography>
              
              <ButtonGroup orientation="vertical" fullWidth>
                <Button 
                  startIcon={<TextIcon />} 
                  onClick={addTextElement}
                  variant="outlined"
                >
                  Add Text
                </Button>
                <Button 
                  startIcon={<ImageIcon />} 
                  onClick={addImageElement}
                  variant="outlined"
                >
                  Add Image
                </Button>
                <Button 
                  startIcon={<ShapesIcon />} 
                  onClick={() => addShapeElement('rectangle')}
                  variant="outlined"
                >
                  Add Shape
                </Button>
              </ButtonGroup>
              
              <Divider sx={{ my: 2 }} />
              
              <Typography variant="h6" gutterBottom>
                Background
              </Typography>
              
              <ButtonGroup fullWidth>
                <Button 
                  startIcon={<ColorLensIcon />}
                  onClick={() => handleBackgroundChange('solid', '#ffffff')}
                  variant={currentSlide.background.type === 'solid' ? 'contained' : 'outlined'}
                >
                  Solid
                </Button>
                <Button 
                  startIcon={<GradientIcon />}
                  onClick={() => handleBackgroundChange('gradient', 'linear-gradient(45deg, #4c6ef5, #15aabf)')}
                  variant={currentSlide.background.type === 'gradient' ? 'contained' : 'outlined'}
                >
                  Gradient
                </Button>
                <Button 
                  startIcon={<WallpaperIcon />}
                  onClick={() => handleBackgroundChange('image', 'https://via.placeholder.com/500x300')}
                  variant={currentSlide.background.type === 'image' ? 'contained' : 'outlined'}
                >
                  Image
                </Button>
              </ButtonGroup>
              
              {currentSlide.background.type === 'solid' && (
                <Box sx={{ mt: 2 }}>
                  <ChromePicker
                    color={currentSlide.background.value || '#ffffff'}
                    onChangeComplete={(color) => handleBackgroundChange('solid', color.hex)}
                  />
                </Box>
              )}
            </Box>
          </Drawer>
        )}

        {/* Main Content */}
        <Box component="main" sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2 }}>
          {/* Slide Navigation */}
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mb: 2 }}>
            <IconButton onClick={goToPreviousSlide} disabled={currentSlideIndex === 0}>
              <ArrowBackIcon />
            </IconButton>
            
            <Typography variant="body1" sx={{ mx: 2 }}>
              Slide {currentSlideIndex + 1} of {slides.length}
            </Typography>
            
            <IconButton onClick={goToNextSlide} disabled={currentSlideIndex === slides.length - 1}>
              <ArrowForwardIcon />
            </IconButton>
          </Box>
          
          {/* Canvas Container */}
          <Box sx={{ 
            flexGrow: 1, 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            backgroundColor: 'grey.100',
            borderRadius: 1,
            p: 2
          }}>
            <Box 
              className="slide-canvas"
              sx={{
                width: 800,
                height: 450,
                backgroundColor: 'white',
                boxShadow: 3,
                borderRadius: 1,
                overflow: 'hidden',
                position: 'relative'
              }}
              style={{
                background: currentSlide.background.type === 'solid' ? currentSlide.background.value : 
                           currentSlide.background.type === 'gradient' ? currentSlide.background.value : 
                           `url(${currentSlide.background.value}) center/cover`
              }}
            >
              {currentSlide.elements.map(element => (
                <Rnd
                  key={element.id}
                  default={{
                    x: element.x,
                    y: element.y,
                    width: element.width,
                    height: element.height
                  }}
                  position={{ x: element.x, y: element.y }}
                  size={{ width: element.width, height: element.height }}
                  onDragStop={(e, d) => handleElementDragStop(element.id, d.x, d.y)}
                  onResizeStop={(e, direction, ref, delta, position) => {
                    handleElementResize(element.id, parseInt(ref.style.width), parseInt(ref.style.height));
                    handleElementDragStop(element.id, position.x, position.y);
                  }}
                  bounds="parent"
                  disableDragging={isPreviewMode}
                  enableResizing={!isPreviewMode}
                  className={selectedElement === element.id ? 'selected' : ''}
                  onClick={() => handleElementSelect(element.id)}
                >
                  {renderElement(element)}
                </Rnd>
              ))}
            </Box>
          </Box>
          
          {/* Text Formatting Toolbar */}
          {selectedElement && currentSlide.elements.find(el => el.id === selectedElement)?.type === 'text' && (
            <Box sx={{ mt: 2, p: 1, backgroundColor: 'grey.200', borderRadius: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                Text Formatting
              </Typography>
              
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <ToggleButtonGroup
                  value={textFormat.alignment}
                  exclusive
                  onChange={(e, value) => handleFormatChange('alignment', value)}
                  aria-label="text alignment"
                >
                  <ToggleButton value="left" aria-label="left aligned">
                    <AlignLeftIcon />
                  </ToggleButton>
                  <ToggleButton value="center" aria-label="centered">
                    <AlignCenterIcon />
                  </ToggleButton>
                  <ToggleButton value="right" aria-label="right aligned">
                    <AlignRightIcon />
                  </ToggleButton>
                </ToggleButtonGroup>
                
                <ToggleButtonGroup
                  value={[]}
                  onChange={(e, value) => handleFormatChange('bold', !textFormat.bold)}
                  aria-label="text formatting"
                >
                  <ToggleButton value="bold" aria-label="bold" selected={textFormat.bold}>
                    <BoldIcon />
                  </ToggleButton>
                </ToggleButtonGroup>
                
                <ToggleButtonGroup
                  value={[]}
                  onChange={(e, value) => handleFormatChange('italic', !textFormat.italic)}
                  aria-label="text formatting"
                >
                  <ToggleButton value="italic" aria-label="italic" selected={textFormat.italic}>
                    <ItalicIcon />
                  </ToggleButton>
                </ToggleButtonGroup>
                
                <Box sx={{ ml: 2, display: 'flex', alignItems: 'center' }}>
                  <Typography variant="body2" sx={{ mr: 1 }}>
                    Size:
                  </Typography>
                  <Slider
                    value={currentSlide.elements.find(el => el.id === selectedElement)?.fontSize || 16}
                    onChange={(e, value) => handleTextFormat('fontSize', value)}
                    min={10}
                    max={72}
                    sx={{ width: 100 }}
                  />
                </Box>
                
                <ChromePicker
                  color={currentSlide.elements.find(el => el.id === selectedElement)?.color || '#000000'}
                  onChangeComplete={(color) => handleTextFormat('color', color.hex)}
                />
              </Box>
            </Box>
          )}
        </Box>
      </Box>

      {/* Mobile Fab Button */}
      {isMobile && (
        <Fab
          color="primary"
          aria-label="add"
          sx={{ position: 'fixed', bottom: 16, right: 16 }}
          onClick={() => setDrawerOpen(true)}
        >
          <AddIcon />
        </Fab>
      )}

      {/* Mobile Drawer */}
      {isMobile && (
        <Drawer
          anchor="bottom"
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          PaperProps={{
            sx: { height: '80vh' }
          }}
        >
          <Box sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">
                Editor Options
              </Typography>
              <IconButton onClick={() => setDrawerOpen(false)}>
                <CloseIcon />
              </IconButton>
            </Box>
            
            {/* Mobile content would go here - similar to desktop sidebar but optimized for mobile */}
          </Box>
        </Drawer>
      )}

      {/* Preview Dialog */}
      <Dialog
        open={isPreviewMode}
        onClose={() => setIsPreviewMode(false)}
        maxWidth="lg"
        fullWidth
      >
        <DialogContent>
          <Box 
            sx={{
              width: '100%',
              height: 450,
              backgroundColor: 'white',
              boxShadow: 3,
              borderRadius: 1,
              overflow: 'hidden',
              position: 'relative'
            }}
            style={{
              background: currentSlide.background.type === 'solid' ? currentSlide.background.value : 
                         currentSlide.background.type === 'gradient' ? currentSlide.background.value : 
                         `url(${currentSlide.background.value}) center/cover`
            }}
          >
            {currentSlide.elements.map(element => (
              <div
                key={element.id}
                style={{
                  position: 'absolute',
                  left: element.x,
                  top: element.y,
                  width: element.width,
                  height: element.height
                }}
              >
                {renderElement(element)}
              </div>
            ))}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsPreviewMode(false)}>Close Preview</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SlideEditor;