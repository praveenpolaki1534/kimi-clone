// import React, { useState, useRef } from 'react';
// import {
//   Box,
//   Drawer,
//   IconButton,
//   Typography,
//   Button,
//   Paper,
//   Fab,
//   Tooltip,
//   Divider,
//   TextField,
//   Chip
// } from '@mui/material';
// import {
//   Add as AddIcon,
//   Delete as DeleteIcon,
//   ArrowUpward as ArrowUpwardIcon,
//   ArrowDownward as ArrowDownwardIcon,
//   Image as ImageIcon,
//   TextFields as TextIcon,
//   FormatShapes as ShapeIcon
// } from '@mui/icons-material';
// import InsertPhotoIcon from '@mui/icons-material/InsertPhoto';
// import StarIcon from '@mui/icons-material/Star';
// import CircleIcon from '@mui/icons-material/Circle';
// import SquareIcon from '@mui/icons-material/Square';
// import FormatBoldIcon from '@mui/icons-material/FormatBold';
// import FormatItalicIcon from '@mui/icons-material/FormatItalic';
// import FormatUnderlinedIcon from '@mui/icons-material/FormatUnderlined';
// import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
// import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
// import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
// import LayersIcon from '@mui/icons-material/Layers';
// import LockIcon from '@mui/icons-material/Lock';
// import LockOpenIcon from '@mui/icons-material/LockOpen';
// import Slider from '@mui/material/Slider';
// import Input from '@mui/material/Input';
// import Select from '@mui/material/Select';
// import MenuItem from '@mui/material/MenuItem';

// // Thumbnail rendering for slides
// const SlideThumbnail = ({ slide, selected, onClick }) => (
//   <Paper
//     elevation={selected ? 4 : 1}
//     sx={{
//       mb: 2,
//       cursor: 'pointer',
//       border: selected ? '2px solid #1976d2' : '1px solid #e0e0e0',
//       background: slide.backgroundColor,
//       width: 120,
//       height: 70,
//       position: 'relative',
//       overflow: 'hidden',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//     }}
//     onClick={onClick}
//   >
//     <Typography variant="caption" sx={{ color: '#fff', position: 'absolute', top: 4, left: 8 }}>
//       {slide.title || `Slide ${slide.id}`}
//     </Typography>
//   </Paper>
// );

// // Main slide editing area
// const SlideEditor = ({ slide, onUpdateElement, selectedElementId, setSelectedElementId }) => {
//   const containerRef = useRef();
//   const [editingId, setEditingId] = useState(null);

//   // Drag and resize logic
//   const handleMouseDown = (e, el) => {
//     if (e.target.classList.contains('resize-handle')) return;
//     const startX = e.clientX;
//     const startY = e.clientY;
//     const startEl = { ...el };
//     const move = (ev) => {
//       onUpdateElement({ ...startEl, x: Math.max(0, startEl.x + (ev.clientX - startX)), y: Math.max(0, startEl.y + (ev.clientY - startY)) });
//     };
//     const up = () => {
//       window.removeEventListener('mousemove', move);
//       window.removeEventListener('mouseup', up);
//     };
//     window.addEventListener('mousemove', move);
//     window.addEventListener('mouseup', up);
//   };

//   const handleResize = (e, el, direction) => {
//     e.stopPropagation();
//     const startX = e.clientX;
//     const startY = e.clientY;
//     const startEl = { ...el };
//     const move = (ev) => {
//       let width = startEl.width;
//       let height = startEl.height;
//       if (direction === 'se') {
//         width = Math.max(40, startEl.width + (ev.clientX - startX));
//         height = Math.max(40, startEl.height + (ev.clientY - startY));
//       }
//       onUpdateElement({ ...startEl, width, height });
//     };
//     const up = () => {
//       window.removeEventListener('mousemove', move);
//       window.removeEventListener('mouseup', up);
//     };
//     window.addEventListener('mousemove', move);
//     window.addEventListener('mouseup', up);
//   };

//   return (
//     <Paper
//       ref={containerRef}
//       elevation={3}
//       sx={{
//         width: 800,
//         height: 450,
//         background: slide.backgroundColor,
//         position: 'relative',
//         overflow: 'hidden',
//         mx: 'auto',
//       }}
//       onClick={() => setSelectedElementId(null)}
//     >
//       {(slide.elements || []).map((el) => (
//         <Box
//           key={el.id}
//           sx={{
//             position: 'absolute',
//             left: el.x,
//             top: el.y,
//             width: el.width,
//             height: el.height,
//             border: selectedElementId === el.id ? '2px dashed #1976d2' : '1px solid transparent',
//             backgroundColor: el.backgroundColor || 'transparent',
//             cursor: el.locked ? 'not-allowed' : 'move',
//             zIndex: selectedElementId === el.id ? 10 : 1,
//             boxShadow: selectedElementId === el.id ? '0 0 8px #1976d2' : 'none',
//           }}
//           onMouseDown={el.locked ? undefined : (e) => handleMouseDown(e, el)}
//           onClick={(e) => {
//             e.stopPropagation();
//             setSelectedElementId(el.id);
//           }}
//           onDoubleClick={() => {
//             if (el.type === 'text') setEditingId(el.id);
//           }}
//         >
//           {el.type === 'text' ? (
//             editingId === el.id ? (
//               <TextField
//                 value={el.content}
//                 onChange={(e) => onUpdateElement({ ...el, content: e.target.value })}
//                 variant="standard"
//                 multiline
//                 fullWidth
//                 autoFocus
//                 onBlur={() => setEditingId(null)}
//                 sx={{
//                   width: '100%',
//                   height: '100%',
//                   fontSize: el.fontSize || 16,
//                   fontWeight: el.fontWeight || 'normal',
//                   fontStyle: el.fontStyle || 'normal',
//                   textAlign: el.textAlign || 'left',
//                   textDecoration: el.textDecoration || 'none',
//                   color: el.color || '#000',
//                   background: 'transparent',
//                   fontFamily: el.fontFamily || 'Arial',
//                 }}
//               />
//             ) : (
//               <Box
//                 sx={{
//                   width: '100%',
//                   height: '100%',
//                   fontSize: el.fontSize || 16,
//                   fontWeight: el.fontWeight || 'normal',
//                   fontStyle: el.fontStyle || 'normal',
//                   textAlign: el.textAlign || 'left',
//                   textDecoration: el.textDecoration || 'none',
//                   color: el.color || '#000',
//                   background: 'transparent',
//                   fontFamily: el.fontFamily || 'Arial',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'flex-start',
//                   px: 1,
//                   cursor: 'text',
//                 }}
//               >
//                 {el.content}
//               </Box>
//             )
//           ) : el.type === 'image' ? (
//             <Box
//               component="img"
//               src={el.content}
//               alt=""
//               sx={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: el.borderRadius || 0 }}
//             />
//           ) : el.type === 'icon' ? (
//             el.icon === 'star' ? <StarIcon sx={{ fontSize: el.width / 2, color: el.color || '#1976d2' }} /> :
//             el.icon === 'photo' ? <InsertPhotoIcon sx={{ fontSize: el.width / 2, color: el.color || '#1976d2' }} /> : null
//           ) : el.type === 'shape' ? (
//             el.shape === 'circle' ? <CircleIcon sx={{ fontSize: el.width / 2, color: el.color || el.backgroundColor || '#1976d2' }} /> :
//             el.shape === 'square' ? <SquareIcon sx={{ fontSize: el.width / 2, color: el.color || el.backgroundColor || '#1976d2' }} /> :
//             el.shape === 'star' ? <StarIcon sx={{ fontSize: el.width / 2, color: el.color || el.backgroundColor || '#f25c3a' }} /> : null
//           ) : null}
//           {selectedElementId === el.id && !el.locked && (
//             <Box
//               className="resize-handle"
//               sx={{
//                 position: 'absolute',
//                 right: -8,
//                 bottom: -8,
//                 width: 16,
//                 height: 16,
//                 backgroundColor: '#1976d2',
//                 borderRadius: '50%',
//                 border: '2px solid #fff',
//                 cursor: 'nwse-resize',
//                 zIndex: 20,
//               }}
//               onMouseDown={(e) => handleResize(e, el, 'se')}
//             />
//           )}
//         </Box>
//       ))}
//     </Paper>
//   );
// };

// // Floating toolbar for selected element
// const FloatingToolbar = ({ element, onUpdate, onDelete, onLayer, onLock }) => {
//   if (!element) return null;
//   const toolbarTop = Math.max(8, element.y - 56);
//   const toolbarLeft = Math.max(8, element.x);
//   return (
//     <Box
//       sx={{
//         position: 'absolute',
//         top: toolbarTop,
//         left: toolbarLeft,
//         zIndex: 1000,
//         background: '#fff',
//         borderRadius: 2,
//         boxShadow: 2,
//         display: 'flex',
//         alignItems: 'center',
//         p: 1,
//         gap: 1,
//         minWidth: 220,
//       }}
//     >
//       {/* Font controls for text */}
//       {element.type === 'text' && (
//         <>
//           <IconButton onClick={() => onUpdate({ ...element, fontWeight: element.fontWeight === 'bold' ? 'normal' : 'bold' })}>
//             <FormatBoldIcon color={element.fontWeight === 'bold' ? 'primary' : 'inherit'} />
//           </IconButton>
//           <IconButton onClick={() => onUpdate({ ...element, fontStyle: element.fontStyle === 'italic' ? 'normal' : 'italic' })}>
//             <FormatItalicIcon color={element.fontStyle === 'italic' ? 'primary' : 'inherit'} />
//           </IconButton>
//           <IconButton onClick={() => onUpdate({ ...element, textDecoration: element.textDecoration === 'underline' ? 'none' : 'underline' })}>
//             <FormatUnderlinedIcon color={element.textDecoration === 'underline' ? 'primary' : 'inherit'} />
//           </IconButton>
//           <IconButton onClick={() => onUpdate({ ...element, textAlign: 'left' })}><FormatAlignLeftIcon color={element.textAlign === 'left' ? 'primary' : 'inherit'} /></IconButton>
//           <IconButton onClick={() => onUpdate({ ...element, textAlign: 'center' })}><FormatAlignCenterIcon color={element.textAlign === 'center' ? 'primary' : 'inherit'} /></IconButton>
//           <IconButton onClick={() => onUpdate({ ...element, textAlign: 'right' })}><FormatAlignRightIcon color={element.textAlign === 'right' ? 'primary' : 'inherit'} /></IconButton>
//         </>
//       )}
//       {/* Layer controls */}
//       <IconButton onClick={() => onLayer('forward')}><LayersIcon /></IconButton>
//       <IconButton onClick={() => onLayer('backward')}><LayersIcon sx={{ transform: 'rotate(180deg)' }} /></IconButton>
//       {/* Lock/unlock */}
//       <IconButton onClick={() => onLock(element.id)}>
//         {element.locked ? <LockIcon color="primary" /> : <LockOpenIcon />}
//       </IconButton>
//       {/* Delete */}
//       <IconButton onClick={() => onDelete(element.id)}><DeleteIcon color="error" /></IconButton>
//     </Box>
//   );
// };

// // Properties Panel for selected element
// const PropertiesPanel = ({ element, onUpdate }) => {
//   if (!element) return null;
//   return (
//     <Paper elevation={3} sx={{ width: 280, p: 2, position: 'absolute', right: 24, top: 80, zIndex: 1000 }}>
//       <Typography variant="h6" gutterBottom>Properties</Typography>
//       <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//         <Input
//           type="text"
//           value={element.content || ''}
//           onChange={e => onUpdate({ ...element, content: e.target.value })}
//           placeholder="Text/Label"
//           disabled={element.type !== 'text'}
//         />
//         <Box sx={{ display: 'flex', gap: 1 }}>
//           <Input
//             type="number"
//             value={element.x}
//             onChange={e => onUpdate({ ...element, x: parseInt(e.target.value) })}
//             placeholder="X"
//             sx={{ width: 80 }}
//           />
//           <Input
//             type="number"
//             value={element.y}
//             onChange={e => onUpdate({ ...element, y: parseInt(e.target.value) })}
//             placeholder="Y"
//             sx={{ width: 80 }}
//           />
//         </Box>
//         <Box sx={{ display: 'flex', gap: 1 }}>
//           <Input
//             type="number"
//             value={element.width}
//             onChange={e => onUpdate({ ...element, width: parseInt(e.target.value) })}
//             placeholder="Width"
//             sx={{ width: 80 }}
//           />
//           <Input
//             type="number"
//             value={element.height}
//             onChange={e => onUpdate({ ...element, height: parseInt(e.target.value) })}
//             placeholder="Height"
//             sx={{ width: 80 }}
//           />
//         </Box>
//         {element.type === 'text' && (
//           <>
//             <Select
//               value={element.fontFamily || 'Arial'}
//               onChange={e => onUpdate({ ...element, fontFamily: e.target.value })}
//               sx={{ width: '100%' }}
//             >
//               <MenuItem value="Arial">Arial</MenuItem>
//               <MenuItem value="Poppins">Poppins</MenuItem>
//               <MenuItem value="Source Han Sans">Source Han Sans</MenuItem>
//               <MenuItem value="Impact">Impact</MenuItem>
//             </Select>
//             <Slider
//               value={element.fontSize || 16}
//               min={8}
//               max={96}
//               step={1}
//               onChange={(_, v) => onUpdate({ ...element, fontSize: v })}
//               valueLabelDisplay="auto"
//               sx={{ width: '100%' }}
//             />
//             <Input
//               type="color"
//               value={element.color || '#000000'}
//               onChange={e => onUpdate({ ...element, color: e.target.value })}
//               sx={{ width: '100%' }}
//             />
//           </>
//         )}
//         {element.type === 'shape' && (
//           <Input
//             type="color"
//             value={element.backgroundColor || '#f25c3a'}
//             onChange={e => onUpdate({ ...element, backgroundColor: e.target.value })}
//             sx={{ width: '100%' }}
//           />
//         )}
//       </Box>
//     </Paper>
//   );
// };

// const CreativeSlides = () => {
//   const [slides, setSlides] = useState([
//     {
//       id: 1,
//       title: 'Global Makeup Industry Insights',
//       subtitle: 'Kimi AI',
//       date: '2025/08/05',
//       backgroundColor: 'linear-gradient(120deg, #e0c3fc 0%, #f5f7fa 100%, #f9d29d 100%)',
//       textColor: '#3a3a3a',
//       elements: [
//         {
//           id: 'title',
//           type: 'text',
//           content: 'Global Makeup Industry Insights',
//           x: 80,
//           y: 80,
//           width: 600,
//           height: 70,
//           fontSize: 48,
//           fontWeight: 'bold',
//           color: '#3a3a3a',
//           fontFamily: 'Poppins, Arial',
//         },
//         {
//           id: 'subtitle',
//           type: 'text',
//           content: 'Kimi AI',
//           x: 90,
//           y: 170,
//           width: 300,
//           height: 40,
//           fontSize: 24,
//           color: '#3a3a3a',
//           fontFamily: 'Poppins, Arial',
//         },
//         {
//           id: 'date',
//           type: 'text',
//           content: '2025/08/05',
//           x: 90,
//           y: 220,
//           width: 300,
//           height: 32,
//           fontSize: 20,
//           color: '#3a3a3a',
//           fontFamily: 'Poppins, Arial',
//         },
//         {
//           id: 'circle1',
//           type: 'shape',
//           shape: 'circle',
//           x: 40,
//           y: 60,
//           width: 40,
//           height: 40,
//           color: '#b3baff',
//           backgroundColor: '#b3baff',
//         },
//         {
//           id: 'circle2',
//           type: 'shape',
//           shape: 'circle',
//           x: 700,
//           y: 320,
//           width: 60,
//           height: 60,
//           color: '#f9d29d',
//           backgroundColor: '#f9d29d',
//         },
//         {
//           id: 'dot1',
//           type: 'shape',
//           shape: 'circle',
//           x: 120,
//           y: 40,
//           width: 12,
//           height: 12,
//           color: '#fff',
//           backgroundColor: '#fff',
//         },
//         {
//           id: 'dot2',
//           type: 'shape',
//           shape: 'circle',
//           x: 760,
//           y: 60,
//           width: 12,
//           height: 12,
//           color: '#fff',
//           backgroundColor: '#fff',
//         },
//         {
//           id: 'dot3',
//           type: 'shape',
//           shape: 'circle',
//           x: 760,
//           y: 400,
//           width: 12,
//           height: 12,
//           color: '#fff',
//           backgroundColor: '#fff',
//         },
//       ],
//     },
//     {
//       id: 2,
//       title: 'Contents',
//       backgroundColor: 'linear-gradient(120deg, #e0c3fc 0%, #f5f7fa 100%, #f9d29d 100%)',
//       textColor: '#3a3a3a',
//       elements: [
//         {
//           id: 'contents-title',
//           type: 'text',
//           content: 'Contents',
//           x: 60,
//           y: 60,
//           width: 200,
//           height: 40,
//           fontSize: 32,
//           fontWeight: 'bold',
//           color: '#3a3a3a',
//           fontFamily: 'Poppins, Arial',
//         },
//         {
//           id: 'section1',
//           type: 'text',
//           content: '01. Industry Overview',
//           x: 60,
//           y: 120,
//           width: 300,
//           height: 32,
//           fontSize: 20,
//           color: '#3a3a3a',
//         },
//         {
//           id: 'section2',
//           type: 'text',
//           content: '02. Consumer Behavior',
//           x: 60,
//           y: 160,
//           width: 300,
//           height: 32,
//           fontSize: 20,
//           color: '#3a3a3a',
//         },
//         {
//           id: 'section3',
//           type: 'text',
//           content: '03. Product Trends',
//           x: 60,
//           y: 200,
//           width: 300,
//           height: 32,
//           fontSize: 20,
//           color: '#3a3a3a',
//         },
//         {
//           id: 'section4',
//           type: 'text',
//           content: '04. Competitive Landscape',
//           x: 60,
//           y: 240,
//           width: 300,
//           height: 32,
//           fontSize: 20,
//           color: '#3a3a3a',
//         },
//         {
//           id: 'section5',
//           type: 'text',
//           content: '05. Future Outlook',
//           x: 60,
//           y: 280,
//           width: 300,
//           height: 32,
//           fontSize: 20,
//           color: '#3a3a3a',
//         },
//         {
//           id: 'circle1',
//           type: 'shape',
//           shape: 'circle',
//           x: 700,
//           y: 320,
//           width: 60,
//           height: 60,
//           color: '#f9d29d',
//           backgroundColor: '#f9d29d',
//         },
//         {
//           id: 'dot1',
//           type: 'shape',
//           shape: 'circle',
//           x: 120,
//           y: 40,
//           width: 12,
//           height: 12,
//           color: '#fff',
//           backgroundColor: '#fff',
//         },
//       ],
//     },
//     {
//       id: 3,
//       title: 'Contents',
//       backgroundColor: '#fff6e0',
//       textColor: '#2d1c0b',
//       elements: [
//         {
//           id: 'contents-title',
//           type: 'text',
//           content: 'CONTENTS',
//           x: 120,
//           y: 40,
//           width: 600,
//           height: 80,
//           fontSize: 72,
//           fontWeight: '900',
//           color: '#2d1c0b',
//           fontFamily: 'Source Han Sans, Impact, Arial',
//           textAlign: 'center',
//         },
//         // Numbers and topics
//         { id: 'num1', type: 'text', content: '01', x: 140, y: 140, width: 80, height: 50, fontSize: 48, fontWeight: 'bold', color: '#f25c3a', fontFamily: 'Source Han Sans, Arial', textAlign: 'right' },
//         { id: 'topic1', type: 'text', content: 'Why Go Digital?', x: 230, y: 150, width: 180, height: 40, fontSize: 22, color: '#2d1c0b', fontFamily: 'Arial', textAlign: 'left' },
//         { id: 'num2', type: 'text', content: '02', x: 140, y: 200, width: 80, height: 50, fontSize: 48, fontWeight: 'bold', color: '#f25c3a', fontFamily: 'Source Han Sans, Arial', textAlign: 'right' },
//         { id: 'topic2', type: 'text', content: 'Core Features', x: 230, y: 210, width: 180, height: 40, fontSize: 22, color: '#2d1c0b', fontFamily: 'Arial', textAlign: 'left' },
//         { id: 'num3', type: 'text', content: '03', x: 140, y: 260, width: 80, height: 50, fontSize: 48, fontWeight: 'bold', color: '#f25c3a', fontFamily: 'Source Han Sans, Arial', textAlign: 'right' },
//         { id: 'topic3', type: 'text', content: 'Tech Stack', x: 230, y: 270, width: 180, height: 40, fontSize: 22, color: '#2d1c0b', fontFamily: 'Arial', textAlign: 'left' },
//         { id: 'num4', type: 'text', content: '04', x: 480, y: 140, width: 80, height: 50, fontSize: 48, fontWeight: 'bold', color: '#f25c3a', fontFamily: 'Source Han Sans, Arial', textAlign: 'right' },
//         { id: 'topic4', type: 'text', content: 'Build & Launch Plan', x: 570, y: 150, width: 220, height: 40, fontSize: 22, color: '#2d1c0b', fontFamily: 'Arial', textAlign: 'left' },
//         { id: 'num5', type: 'text', content: '05', x: 480, y: 200, width: 80, height: 50, fontSize: 48, fontWeight: 'bold', color: '#f25c3a', fontFamily: 'Source Han Sans, Arial', textAlign: 'right' },
//         { id: 'topic5', type: 'text', content: 'Success Stories', x: 570, y: 210, width: 220, height: 40, fontSize: 22, color: '#2d1c0b', fontFamily: 'Arial', textAlign: 'left' },
//         { id: 'num6', type: 'text', content: '06', x: 480, y: 260, width: 80, height: 50, fontSize: 48, fontWeight: 'bold', color: '#f25c3a', fontFamily: 'Source Han Sans, Arial', textAlign: 'right' },
//         { id: 'topic6', type: 'text', content: 'Next Steps', x: 570, y: 270, width: 220, height: 40, fontSize: 22, color: '#2d1c0b', fontFamily: 'Arial', textAlign: 'left' },
//         // Decorative shapes
//         { id: 'star1', type: 'shape', shape: 'star', x: 100, y: 80, width: 40, height: 40, color: '#f25c3a', backgroundColor: '#f25c3a' },
//         { id: 'star2', type: 'shape', shape: 'star', x: 700, y: 80, width: 40, height: 40, color: '#f25c3a', backgroundColor: '#f25c3a' },
//         { id: 'star3', type: 'shape', shape: 'star', x: 100, y: 340, width: 40, height: 40, color: '#f25c3a', backgroundColor: '#f25c3a' },
//         { id: 'star4', type: 'shape', shape: 'star', x: 700, y: 340, width: 40, height: 40, color: '#f25c3a', backgroundColor: '#f25c3a' },
//         // Hand-drawn border (simulate with a shape or SVG overlay in your editor)
//         { id: 'border', type: 'custom', customType: 'handdrawn-border', x: 80, y: 120, width: 640, height: 240 },
//       ],
//     },
//     {
//       id: 4,
//       title: 'Pain Points of Manual Booking',
//       backgroundColor: '#fff6e0',
//       textColor: '#222',
//       elements: [
//         // Main heading
//         { id: 'main-title', type: 'text', content: 'Pain Points of Manual Booking', x: 180, y: 40, width: 800, height: 60, fontSize: 44, fontWeight: 'bold', color: '#222', fontFamily: 'Poppins, Arial', textAlign: 'center' },
//         // Left hand-drawn box
//         { id: 'left-box', type: 'custom', customType: 'handdrawn-box', x: 60, y: 120, width: 380, height: 180 },
//         { id: 'left-desc', type: 'text', content: 'Manual booking systems often result in missed orders due to human error, leading to lost revenue and dissatisfied customers.', x: 80, y: 140, width: 340, height: 60, fontSize: 18, color: '#222', fontFamily: 'Arial', textAlign: 'left' },
//         // Missed Orders label
//         { id: 'missed-orders-label', type: 'text', content: 'Missed Orders', x: 80, y: 210, width: 220, height: 40, fontSize: 24, fontWeight: 'bold', color: '#fff', backgroundColor: '#e74c3c', fontFamily: 'Poppins, Arial', textAlign: 'center' },
//         { id: 'missed-orders-num', type: 'text', content: '01', x: 300, y: 210, width: 60, height: 40, fontSize: 32, fontWeight: 'bold', color: '#e74c3c', backgroundColor: '#fff', fontFamily: 'Poppins, Arial', textAlign: 'center', borderRadius: 20 },
//         // Double Bookings label
//         { id: 'double-bookings-label', type: 'text', content: 'Double Bookings', x: 80, y: 260, width: 220, height: 40, fontSize: 24, fontWeight: 'bold', color: '#fff', backgroundColor: '#e74c3c', fontFamily: 'Poppins, Arial', textAlign: 'center' },
//         { id: 'double-bookings-num', type: 'text', content: '02', x: 300, y: 260, width: 60, height: 40, fontSize: 32, fontWeight: 'bold', color: '#e74c3c', backgroundColor: '#fff', fontFamily: 'Poppins, Arial', textAlign: 'center', borderRadius: 20 },
//         { id: 'double-bookings-desc', type: 'text', content: 'Double bookings are common with manual ledgers, causing confusion and delays in delivery schedules.', x: 80, y: 310, width: 340, height: 60, fontSize: 18, color: '#222', fontFamily: 'Arial', textAlign: 'left' },
//         // Right hand-drawn box
//         { id: 'right-box', type: 'custom', customType: 'handdrawn-box', x: 600, y: 120, width: 380, height: 180 },
//         { id: 'right-desc', type: 'text', content: 'Lack of real-time tracking makes it difficult to monitor delivery status, leading to poor customer satisfaction.', x: 620, y: 140, width: 340, height: 60, fontSize: 18, color: '#222', fontFamily: 'Arial', textAlign: 'left' },
//         // Delayed Tracking label
//         { id: 'delayed-tracking-label', type: 'text', content: 'Delayed Tracking', x: 620, y: 210, width: 220, height: 40, fontSize: 24, fontWeight: 'bold', color: '#fff', backgroundColor: '#e74c3c', fontFamily: 'Poppins, Arial', textAlign: 'center' },
//         { id: 'delayed-tracking-num', type: 'text', content: '03', x: 840, y: 210, width: 60, height: 40, fontSize: 32, fontWeight: 'bold', color: '#e74c3c', backgroundColor: '#fff', fontFamily: 'Poppins, Arial', textAlign: 'center', borderRadius: 20 },
//         // Operational Bottlenecks label
//         { id: 'bottlenecks-label', type: 'text', content: 'Operational Bottlenecks', x: 620, y: 260, width: 220, height: 40, fontSize: 24, fontWeight: 'bold', color: '#fff', backgroundColor: '#e74c3c', fontFamily: 'Poppins, Arial', textAlign: 'center' },
//         { id: 'bottlenecks-num', type: 'text', content: '04', x: 840, y: 260, width: 60, height: 40, fontSize: 32, fontWeight: 'bold', color: '#e74c3c', backgroundColor: '#fff', fontFamily: 'Poppins, Arial', textAlign: 'center', borderRadius: 20 },
//         { id: 'bottlenecks-desc', type: 'text', content: 'Manual processes slow down operations, increasing costs and reducing efficiency in daily activities.', x: 620, y: 310, width: 340, height: 60, fontSize: 18, color: '#222', fontFamily: 'Arial', textAlign: 'left' },
//         // Central illustration (use an image or SVG)
//         { id: 'center-illustration', type: 'image', content: 'https://raw.githubusercontent.com/CHEWCHEWW/react-web-editor/main/public/character.png', x: 440, y: 180, width: 120, height: 180 },
//       ],
//     },
//     {
//       id: 5,
//       title: 'Key Statistics',
//       backgroundColor: '#4facfe',
//       textColor: '#ffffff',
//       elements: [],
//     },
//   ]);
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [selectedElementId, setSelectedElementId] = useState(null);

//   // Slide operations
//   const addSlide = () => {
//     setSlides([
//       ...slides,
//       {
//         id: slides.length + 1,
//         title: `Slide ${slides.length + 1}`,
//         backgroundColor: '#fff',
//         textColor: '#000',
//         elements: [],
//       },
//     ]);
//     setCurrentSlide(slides.length);
//   };

//   const deleteSlide = (idx) => {
//     if (slides.length === 1) return;
//     const newSlides = slides.filter((_, i) => i !== idx);
//     setSlides(newSlides);
//     setCurrentSlide(Math.max(0, idx - 1));
//   };

//   const moveSlide = (idx, dir) => {
//     const newSlides = [...slides];
//     if (dir === 'up' && idx > 0) {
//       [newSlides[idx - 1], newSlides[idx]] = [newSlides[idx], newSlides[idx - 1]];
//       setSlides(newSlides);
//       setCurrentSlide(idx - 1);
//     } else if (dir === 'down' && idx < newSlides.length - 1) {
//       [newSlides[idx + 1], newSlides[idx]] = [newSlides[idx], newSlides[idx + 1]];
//       setSlides(newSlides);
//       setCurrentSlide(idx + 1);
//     }
//   };

//   const addTextElement = () => {
//     const newEl = {
//       id: `el-${Date.now()}`,
//       type: 'text',
//       content: 'Double click to edit',
//       x: 120,
//       y: 120,
//       width: 220,
//       height: 50,
//       fontSize: 20,
//       color: '#333',
//       fontWeight: 'normal',
//       fontStyle: 'normal',
//       textAlign: 'left',
//       textDecoration: 'none',
//       fontFamily: 'Arial',
//     };
//     const newSlides = [...slides];
//     newSlides[currentSlide].elements = newSlides[currentSlide].elements || [];
//     newSlides[currentSlide].elements.push(newEl);
//     setSlides(newSlides);
//     setSelectedElementId(newEl.id);
//   };

//   const addImageElement = () => {
//     const url = window.prompt('Paste image URL:');
//     if (!url) return;
//     const newEl = {
//       id: `el-${Date.now()}`,
//       type: 'image',
//       content: url,
//       x: 120,
//       y: 120,
//       width: 180,
//       height: 120,
//     };
//     const newSlides = [...slides];
//     newSlides[currentSlide].elements = newSlides[currentSlide].elements || [];
//     newSlides[currentSlide].elements.push(newEl);
//     setSlides(newSlides);
//     setSelectedElementId(newEl.id);
//   };

//   const addShapeElement = (shape = 'circle') => {
//     const newEl = {
//       id: `el-${Date.now()}`,
//       type: 'shape',
//       shape,
//       x: 180,
//       y: 180,
//       width: 80,
//       height: 80,
//       color: '#1976d2',
//       backgroundColor: '#1976d2',
//     };
//     const newSlides = [...slides];
//     newSlides[currentSlide].elements = newSlides[currentSlide].elements || [];
//     newSlides[currentSlide].elements.push(newEl);
//     setSlides(newSlides);
//     setSelectedElementId(newEl.id);
//   };

//   const addIconElement = (icon = 'star') => {
//     const newEl = {
//       id: `el-${Date.now()}`,
//       type: 'icon',
//       icon,
//       x: 200,
//       y: 200,
//       width: 60,
//       height: 60,
//       color: '#ff9800',
//     };
//     const newSlides = [...slides];
//     newSlides[currentSlide].elements = newSlides[currentSlide].elements || [];
//     newSlides[currentSlide].elements.push(newEl);
//     setSlides(newSlides);
//     setSelectedElementId(newEl.id);
//   };

//   const updateElement = (updatedEl) => {
//     const newSlides = [...slides];
//     const idx = newSlides[currentSlide].elements.findIndex((el) => el.id === updatedEl.id);
//     if (idx !== -1) {
//       newSlides[currentSlide].elements[idx] = updatedEl;
//       setSlides(newSlides);
//     }
//   };

//   // In CreativeSlides, add layer/lock/delete logic:
//   const bringLayer = (id, dir) => {
//     const newSlides = [...slides];
//     const elements = newSlides[currentSlide].elements;
//     const idx = elements.findIndex(el => el.id === id);
//     if (idx === -1) return;
//     if (dir === 'forward' && idx < elements.length - 1) {
//       [elements[idx], elements[idx + 1]] = [elements[idx + 1], elements[idx]];
//     } else if (dir === 'backward' && idx > 0) {
//       [elements[idx], elements[idx - 1]] = [elements[idx - 1], elements[idx]];
//     }
//     newSlides[currentSlide].elements = elements;
//     setSlides(newSlides);
//   };

//   const toggleLock = (id) => {
//     const newSlides = [...slides];
//     const elements = newSlides[currentSlide].elements;
//     const idx = elements.findIndex(el => el.id === id);
//     if (idx !== -1) {
//       elements[idx].locked = !elements[idx].locked;
//       setSlides(newSlides);
//     }
//   };

//   const deleteElement = (id) => {
//     const newSlides = [...slides];
//     newSlides[currentSlide].elements = newSlides[currentSlide].elements.filter(el => el.id !== id);
//     setSlides(newSlides);
//     setSelectedElementId(null);
//   };

//   return (
//     <Box sx={{ display: 'flex', height: '100vh', background: '#f5f5f5' }}>
//       {/* Left Sidebar Drawer */}
//       <Drawer
//         variant="permanent"
//         anchor="left"
//         sx={{
//           width: 160,
//           flexShrink: 0,
//           '& .MuiDrawer-paper': {
//             width: 160,
//             boxSizing: 'border-box',
//             background: '#222',
//             color: '#fff',
//             p: 2,
//           },
//         }}
//       >
//         <Box sx={{ mt: 2 }}>
//           <Typography variant="h6" sx={{ mb: 2, textAlign: 'center', color: '#fff' }}>
//             Slides
//           </Typography>
//           {slides.map((slide, idx) => (
//             <Box key={slide.id}>
//               <SlideThumbnail
//                 slide={slide}
//                 selected={currentSlide === idx}
//                 onClick={() => setCurrentSlide(idx)}
//               />
//               <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mb: 1 }}>
//                 <Tooltip title="Move Up"><span><IconButton size="small" disabled={idx === 0} onClick={() => moveSlide(idx, 'up')}><ArrowUpwardIcon sx={{ color: '#fff' }} /></IconButton></span></Tooltip>
//                 <Tooltip title="Move Down"><span><IconButton size="small" disabled={idx === slides.length - 1} onClick={() => moveSlide(idx, 'down')}><ArrowDownwardIcon sx={{ color: '#fff' }} /></IconButton></span></Tooltip>
//                 <Tooltip title="Delete"><span><IconButton size="small" disabled={slides.length === 1} onClick={() => deleteSlide(idx)}><DeleteIcon sx={{ color: '#fff' }} /></IconButton></span></Tooltip>
//               </Box>
//               <Divider sx={{ bgcolor: '#444', my: 1 }} />
//             </Box>
//           ))}
//           <Fab color="primary" size="small" sx={{ mt: 2, mx: 'auto', display: 'block' }} onClick={addSlide}>
//             <AddIcon />
//           </Fab>
//         </Box>
//       </Drawer>
//       {/* Main Editing Area */}
//       <Box sx={{ flexGrow: 1, p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
//         <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
//           <Button variant="contained" startIcon={<TextIcon />} onClick={addTextElement}>
//             Add Text
//           </Button>
//           <Button variant="contained" startIcon={<ImageIcon />} onClick={addImageElement}>
//             Add Image
//           </Button>
//           <Button variant="contained" startIcon={<ShapeIcon />} onClick={() => addShapeElement('circle')}>
//             Add Circle
//           </Button>
//           <Button variant="contained" startIcon={<ShapeIcon />} onClick={() => addShapeElement('square')}>
//             Add Square
//           </Button>
//           <Button variant="contained" startIcon={<StarIcon />} onClick={() => addIconElement('star')}>
//             Add Star Icon
//           </Button>
//           <Button variant="contained" startIcon={<InsertPhotoIcon />} onClick={() => addIconElement('photo')}>
//             Add Photo Icon
//           </Button>
//         </Box>
//         <SlideEditor
//           slide={slides[currentSlide]}
//           onUpdateElement={updateElement}
//           selectedElementId={selectedElementId}
//           setSelectedElementId={setSelectedElementId}
//         />
//         <Chip label={`Slide ${currentSlide + 1} of ${slides.length}`} sx={{ mt: 2 }} />
//         <FloatingToolbar
//           element={slides[currentSlide].elements.find(el => el.id === selectedElementId)}
//           onUpdate={updateElement}
//           onDelete={deleteElement}
//           onLayer={(dir) => bringLayer(selectedElementId, dir)}
//           onLock={toggleLock}
//         />
//         <PropertiesPanel
//           element={slides[currentSlide].elements.find(el => el.id === selectedElementId)}
//           onUpdate={updateElement}
//         />
//       </Box>
//     </Box>
//   );
// };

// export default CreativeSlides;


// import React, { useState, useRef, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import {
//   Box,
//   Drawer,
//   IconButton,
//   Typography,
//   Button,
//   Paper,
//   Fab,
//   Tooltip,
//   Divider,
//   TextField,
//   Chip,
//   Switch,
//   FormControlLabel
// } from '@mui/material';
// import {
//   Add as AddIcon,
//   Delete as DeleteIcon,
//   ArrowUpward as ArrowUpwardIcon,
//   ArrowDownward as ArrowDownwardIcon,
//   Image as ImageIcon,
//   TextFields as TextIcon,
//   FormatShapes as ShapeIcon,
//   PlayArrow as PlayIcon,
//   Pause as PauseIcon
// } from '@mui/icons-material';
// import InsertPhotoIcon from '@mui/icons-material/InsertPhoto';
// import StarIcon from '@mui/icons-material/Star';
// import CircleIcon from '@mui/icons-material/Circle';
// import SquareIcon from '@mui/icons-material/Square';
// import FormatBoldIcon from '@mui/icons-material/FormatBold';
// import FormatItalicIcon from '@mui/icons-material/FormatItalic';
// import FormatUnderlinedIcon from '@mui/icons-material/FormatUnderlined';
// import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
// import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
// import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
// import LayersIcon from '@mui/icons-material/Layers';
// import LockIcon from '@mui/icons-material/Lock';
// import LockOpenIcon from '@mui/icons-material/LockOpen';
// import Slider from '@mui/material/Slider';
// import Input from '@mui/material/Input';
// import Select from '@mui/material/Select';
// import MenuItem from '@mui/material/MenuItem';

// // Animation variants for different element types
// const elementVariants = {
//   text: {
//     hidden: { opacity: 0, y: 20, scale: 0.8 },
//     visible: { opacity: 1, y: 0, scale: 1 },
//     exit: { opacity: 0, y: -20, scale: 0.8 }
//   },
//   image: {
//     hidden: { opacity: 0, scale: 0, rotate: -10 },
//     visible: { opacity: 1, scale: 1, rotate: 0 },
//     exit: { opacity: 0, scale: 0, rotate: 10 }
//   },
//   shape: {
//     hidden: { opacity: 0, scale: 0 },
//     visible: { opacity: 1, scale: 1 },
//     exit: { opacity: 0, scale: 0 }
//   },
//   icon: {
//     hidden: { opacity: 0, y: -30, rotate: -180 },
//     visible: { opacity: 1, y: 0, rotate: 0 },
//     exit: { opacity: 0, y: 30, rotate: 180 }
//   }
// };

// const slideVariants = {
//   hidden: { opacity: 0, x: 100 },
//   visible: { opacity: 1, x: 0 },
//   exit: { opacity: 0, x: -100 }
// };

// // Animated Element Component
// const AnimatedElement = ({ element, isVisible, delay = 0, onUpdateElement, selectedElementId, setSelectedElementId, editingId, setEditingId }) => {
//   const handleMouseDown = (e, el) => {
//     if (e.target.classList.contains('resize-handle')) return;
//     const startX = e.clientX;
//     const startY = e.clientY;
//     const startEl = { ...el };
//     const move = (ev) => {
//       onUpdateElement({ ...startEl, x: Math.max(0, startEl.x + (ev.clientX - startX)), y: Math.max(0, startEl.y + (ev.clientY - startY)) });
//     };
//     const up = () => {
//       window.removeEventListener('mousemove', move);
//       window.removeEventListener('mouseup', up);
//     };
//     window.addEventListener('mousemove', move);
//     window.addEventListener('mouseup', up);
//   };

//   const handleResize = (e, el, direction) => {
//     e.stopPropagation();
//     const startX = e.clientX;
//     const startY = e.clientY;
//     const startEl = { ...el };
//     const move = (ev) => {
//       let width = startEl.width;
//       let height = startEl.height;
//       if (direction === 'se') {
//         width = Math.max(40, startEl.width + (ev.clientX - startX));
//         height = Math.max(40, startEl.height + (ev.clientY - startY));
//       }
//       onUpdateElement({ ...startEl, width, height });
//     };
//     const up = () => {
//       window.removeEventListener('mousemove', move);
//       window.removeEventListener('mouseup', up);
//     };
//     window.addEventListener('mousemove', move);
//     window.addEventListener('mouseup', up);
//   };

//   return (
//     <motion.div
//       key={element.id}
//       variants={elementVariants[element.type] || elementVariants.text}
//       initial="hidden"
//       animate={isVisible ? "visible" : "hidden"}
//       exit="exit"
//       transition={{ 
//         duration: 0.6, 
//         delay: delay,
//         type: "spring",
//         stiffness: 100,
//         damping: 15
//       }}
//       style={{
//         position: 'absolute',
//         left: element.x,
//         top: element.y,
//         width: element.width,
//         height: element.height,
//         border: selectedElementId === element.id ? '2px dashed #1976d2' : '1px solid transparent',
//         backgroundColor: element.backgroundColor || 'transparent',
//         cursor: element.locked ? 'not-allowed' : 'move',
//         zIndex: selectedElementId === element.id ? 10 : 1,
//         boxShadow: selectedElementId === element.id ? '0 0 8px #1976d2' : 'none',
//       }}
//       onMouseDown={element.locked ? undefined : (e) => handleMouseDown(e, element)}
//       onClick={(e) => {
//         e.stopPropagation();
//         setSelectedElementId(element.id);
//       }}
//       onDoubleClick={() => {
//         if (element.type === 'text') setEditingId(element.id);
//       }}
//     >
//       {element.type === 'text' ? (
//         editingId === element.id ? (
//           <TextField
//             value={element.content}
//             onChange={(e) => onUpdateElement({ ...element, content: e.target.value })}
//             variant="standard"
//             multiline
//             fullWidth
//             autoFocus
//             onBlur={() => setEditingId(null)}
//             sx={{
//               width: '100%',
//               height: '100%',
//               fontSize: element.fontSize || 16,
//               fontWeight: element.fontWeight || 'normal',
//               fontStyle: element.fontStyle || 'normal',
//               textAlign: element.textAlign || 'left',
//               textDecoration: element.textDecoration || 'none',
//               color: element.color || '#000',
//               background: 'transparent',
//               fontFamily: element.fontFamily || 'Arial',
//             }}
//           />
//         ) : (
//           <Box
//             sx={{
//               width: '100%',
//               height: '100%',
//               fontSize: element.fontSize || 16,
//               fontWeight: element.fontWeight || 'normal',
//               fontStyle: element.fontStyle || 'normal',
//               textAlign: element.textAlign || 'left',
//               textDecoration: element.textDecoration || 'none',
//               color: element.color || '#000',
//               background: 'transparent',
//               fontFamily: element.fontFamily || 'Arial',
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'flex-start',
//               px: 1,
//               cursor: 'text',
//             }}
//           >
//             {element.content}
//           </Box>
//         )
//       ) : element.type === 'image' ? (
//         <Box
//           component="img"
//           src={element.content}
//           alt=""
//           sx={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: element.borderRadius || 0 }}
//         />
//       ) : element.type === 'icon' ? (
//         element.icon === 'star' ? <StarIcon sx={{ fontSize: element.width / 2, color: element.color || '#1976d2' }} /> :
//         element.icon === 'photo' ? <InsertPhotoIcon sx={{ fontSize: element.width / 2, color: element.color || '#1976d2' }} /> : null
//       ) : element.type === 'shape' ? (
//         element.shape === 'circle' ? <CircleIcon sx={{ fontSize: element.width / 2, color: element.color || element.backgroundColor || '#1976d2' }} /> :
//         element.shape === 'square' ? <SquareIcon sx={{ fontSize: element.width / 2, color: element.color || element.backgroundColor || '#1976d2' }} /> :
//         element.shape === 'star' ? <StarIcon sx={{ fontSize: element.width / 2, color: element.color || element.backgroundColor || '#f25c3a' }} /> : null
//       ) : null}
      
//       {selectedElementId === element.id && !element.locked && (
//         <Box
//           className="resize-handle"
//           sx={{
//             position: 'absolute',
//             right: -8,
//             bottom: -8,
//             width: 16,
//             height: 16,
//             backgroundColor: '#1976d2',
//             borderRadius: '50%',
//             border: '2px solid #fff',
//             cursor: 'nwse-resize',
//             zIndex: 20,
//           }}
//           onMouseDown={(e) => handleResize(e, element, 'se')}
//         />
//       )}
//     </motion.div>
//   );
// };

// // Thumbnail rendering for slides
// const SlideThumbnail = ({ slide, selected, onClick, isAnimating }) => (
//   <Paper
//     elevation={selected ? 4 : 1}
//     sx={{
//       mb: 2,
//       cursor: 'pointer',
//       border: selected ? '2px solid #1976d2' : '1px solid #e0e0e0',
//       background: slide.backgroundColor,
//       width: 120,
//       height: 70,
//       position: 'relative',
//       overflow: 'hidden',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       opacity: isAnimating && selected ? 0.7 : 1,
//       transform: isAnimating && selected ? 'scale(1.05)' : 'scale(1)',
//       transition: 'all 0.3s ease',
//     }}
//     onClick={onClick}
//   >
//     <Typography variant="caption" sx={{ color: '#fff', position: 'absolute', top: 4, left: 8 }}>
//       {slide.title || `Slide ${slide.id}`}
//     </Typography>
//     {isAnimating && selected && (
//       <motion.div
//         initial={{ scale: 0 }}
//         animate={{ scale: 1 }}
//         style={{
//           position: 'absolute',
//           top: '50%',
//           left: '50%',
//           transform: 'translate(-50%, -50%)',
//         }}
//       >
//         <PlayIcon sx={{ color: '#1976d2', fontSize: 24 }} />
//       </motion.div>
//     )}
//   </Paper>
// );

// // Main slide editing area
// const SlideEditor = ({ slide, onUpdateElement, selectedElementId, setSelectedElementId, visibleElements, isAnimating }) => {
//   const containerRef = useRef();
//   const [editingId, setEditingId] = useState(null);

//   return (
//     <motion.div
//       variants={slideVariants}
//       initial="hidden"
//       animate="visible"
//       exit="exit"
//       transition={{ duration: 0.5, ease: "easeInOut" }}
//     >
//       <Paper
//         ref={containerRef}
//         elevation={3}
//         sx={{
//           width: 800,
//           height: 450,
//           background: slide.backgroundColor,
//           position: 'relative',
//           overflow: 'hidden',
//           mx: 'auto',
//         }}
//         onClick={() => setSelectedElementId(null)}
//       >
//         <AnimatePresence>
//           {(slide.elements || []).map((el, index) => (
//             <AnimatedElement
//               key={el.id}
//               element={el}
//               isVisible={visibleElements.includes(el.id)}
//               delay={index * 0.3}
//               onUpdateElement={onUpdateElement}
//               selectedElementId={selectedElementId}
//               setSelectedElementId={setSelectedElementId}
//               editingId={editingId}
//               setEditingId={setEditingId}
//             />
//           ))}
//         </AnimatePresence>
        
//         {isAnimating && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             style={{
//               position: 'absolute',
//               top: 10,
//               right: 10,
//               background: 'rgba(0,0,0,0.7)',
//               color: 'white',
//               padding: '8px 16px',
//               borderRadius: '20px',
//               fontSize: '14px',
//               zIndex: 1000,
//             }}
//           >
//             Building slide...
//           </motion.div>
//         )}
//       </Paper>
//     </motion.div>
//   );
// };

// // Floating toolbar for selected element
// const FloatingToolbar = ({ element, onUpdate, onDelete, onLayer, onLock }) => {
//   if (!element) return null;
//   const toolbarTop = Math.max(8, element.y - 56);
//   const toolbarLeft = Math.max(8, element.x);
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: -20 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: -20 }}
//       style={{
//         position: 'absolute',
//         top: toolbarTop,
//         left: toolbarLeft,
//         zIndex: 1000,
//         background: '#fff',
//         borderRadius: 8,
//         boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
//         display: 'flex',
//         alignItems: 'center',
//         padding: 8,
//         gap: 4,
//         minWidth: 220,
//       }}
//     >
//       {/* Font controls for text */}
//       {element.type === 'text' && (
//         <>
//           <IconButton onClick={() => onUpdate({ ...element, fontWeight: element.fontWeight === 'bold' ? 'normal' : 'bold' })}>
//             <FormatBoldIcon color={element.fontWeight === 'bold' ? 'primary' : 'inherit'} />
//           </IconButton>
//           <IconButton onClick={() => onUpdate({ ...element, fontStyle: element.fontStyle === 'italic' ? 'normal' : 'italic' })}>
//             <FormatItalicIcon color={element.fontStyle === 'italic' ? 'primary' : 'inherit'} />
//           </IconButton>
//           <IconButton onClick={() => onUpdate({ ...element, textDecoration: element.textDecoration === 'underline' ? 'none' : 'underline' })}>
//             <FormatUnderlinedIcon color={element.textDecoration === 'underline' ? 'primary' : 'inherit'} />
//           </IconButton>
//           <IconButton onClick={() => onUpdate({ ...element, textAlign: 'left' })}><FormatAlignLeftIcon color={element.textAlign === 'left' ? 'primary' : 'inherit'} /></IconButton>
//           <IconButton onClick={() => onUpdate({ ...element, textAlign: 'center' })}><FormatAlignCenterIcon color={element.textAlign === 'center' ? 'primary' : 'inherit'} /></IconButton>
//           <IconButton onClick={() => onUpdate({ ...element, textAlign: 'right' })}><FormatAlignRightIcon color={element.textAlign === 'right' ? 'primary' : 'inherit'} /></IconButton>
//         </>
//       )}
//       {/* Layer controls */}
//       <IconButton onClick={() => onLayer('forward')}><LayersIcon /></IconButton>
//       <IconButton onClick={() => onLayer('backward')}><LayersIcon sx={{ transform: 'rotate(180deg)' }} /></IconButton>
//       {/* Lock/unlock */}
//       <IconButton onClick={() => onLock(element.id)}>
//         {element.locked ? <LockIcon color="primary" /> : <LockOpenIcon />}
//       </IconButton>
//       {/* Delete */}
//       <IconButton onClick={() => onDelete(element.id)}><DeleteIcon color="error" /></IconButton>
//     </motion.div>
//   );
// };

// // Properties Panel for selected element
// const PropertiesPanel = ({ element, onUpdate }) => {
//   if (!element) return null;
//   return (
//     <motion.div
//       initial={{ opacity: 0, x: 300 }}
//       animate={{ opacity: 1, x: 0 }}
//       exit={{ opacity: 0, x: 300 }}
//     >
//       <Paper elevation={3} sx={{ width: 280, p: 2, position: 'absolute', right: 24, top: 80, zIndex: 1000 }}>
//         <Typography variant="h6" gutterBottom>Properties</Typography>
//         <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//           <Input
//             type="text"
//             value={element.content || ''}
//             onChange={e => onUpdate({ ...element, content: e.target.value })}
//             placeholder="Text/Label"
//             disabled={element.type !== 'text'}
//           />
//           <Box sx={{ display: 'flex', gap: 1 }}>
//             <Input
//               type="number"
//               value={element.x}
//               onChange={e => onUpdate({ ...element, x: parseInt(e.target.value) })}
//               placeholder="X"
//               sx={{ width: 80 }}
//             />
//             <Input
//               type="number"
//               value={element.y}
//               onChange={e => onUpdate({ ...element, y: parseInt(e.target.value) })}
//               placeholder="Y"
//               sx={{ width: 80 }}
//             />
//           </Box>
//           <Box sx={{ display: 'flex', gap: 1 }}>
//             <Input
//               type="number"
//               value={element.width}
//               onChange={e => onUpdate({ ...element, width: parseInt(e.target.value) })}
//               placeholder="Width"
//               sx={{ width: 80 }}
//             />
//             <Input
//               type="number"
//               value={element.height}
//               onChange={e => onUpdate({ ...element, height: parseInt(e.target.value) })}
//               placeholder="Height"
//               sx={{ width: 80 }}
//             />
//           </Box>
//           {element.type === 'text' && (
//             <>
//               <Select
//                 value={element.fontFamily || 'Arial'}
//                 onChange={e => onUpdate({ ...element, fontFamily: e.target.value })}
//                 sx={{ width: '100%' }}
//               >
//                 <MenuItem value="Arial">Arial</MenuItem>
//                 <MenuItem value="Poppins">Poppins</MenuItem>
//                 <MenuItem value="Source Han Sans">Source Han Sans</MenuItem>
//                 <MenuItem value="Impact">Impact</MenuItem>
//               </Select>
//               <Slider
//                 value={element.fontSize || 16}
//                 min={8}
//                 max={96}
//                 step={1}
//                 onChange={(_, v) => onUpdate({ ...element, fontSize: v })}
//                 valueLabelDisplay="auto"
//                 sx={{ width: '100%' }}
//               />
//               <Input
//                 type="color"
//                 value={element.color || '#000000'}
//                 onChange={e => onUpdate({ ...element, color: e.target.value })}
//                 sx={{ width: '100%' }}
//               />
//             </>
//           )}
//           {element.type === 'shape' && (
//             <Input
//               type="color"
//               value={element.backgroundColor || '#f25c3a'}
//               onChange={e => onUpdate({ ...element, backgroundColor: e.target.value })}
//               sx={{ width: '100%' }}
//             />
//           )}
//         </Box>
//       </Paper>
//     </motion.div>
//   );
// };

// const CreativeSlides = () => {
//   const [slides, setSlides] = useState([
//     {
//       id: 1,
//       title: 'Global Makeup Industry Insights',
//       subtitle: 'Kimi AI',
//       date: '2025/08/05',
//       backgroundColor: 'linear-gradient(120deg, #e0c3fc 0%, #f5f7fa 100%, #f9d29d 100%)',
//       textColor: '#3a3a3a',
//       elements: [
//         {
//           id: 'title',
//           type: 'text',
//           content: 'Global Makeup Industry Insights',
//           x: 80,
//           y: 80,
//           width: 600,
//           height: 70,
//           fontSize: 48,
//           fontWeight: 'bold',
//           color: '#3a3a3a',
//           fontFamily: 'Poppins, Arial',
//         },
//         {
//           id: 'subtitle',
//           type: 'text',
//           content: 'Kimi AI',
//           x: 90,
//           y: 170,
//           width: 300,
//           height: 40,
//           fontSize: 24,
//           color: '#3a3a3a',
//           fontFamily: 'Poppins, Arial',
//         },
//         {
//           id: 'date',
//           type: 'text',
//           content: '2025/08/05',
//           x: 90,
//           y: 220,
//           width: 300,
//           height: 32,
//           fontSize: 20,
//           color: '#3a3a3a',
//           fontFamily: 'Poppins, Arial',
//         },
//         {
//           id: 'circle1',
//           type: 'shape',
//           shape: 'circle',
//           x: 40,
//           y: 60,
//           width: 40,
//           height: 40,
//           color: '#b3baff',
//           backgroundColor: '#b3baff',
//         },
//         {
//           id: 'circle2',
//           type: 'shape',
//           shape: 'circle',
//           x: 700,
//           y: 320,
//           width: 60,
//           height: 60,
//           color: '#f9d29d',
//           backgroundColor: '#f9d29d',
//         },
//         {
//           id: 'dot1',
//           type: 'shape',
//           shape: 'circle',
//           x: 120,
//           y: 40,
//           width: 12,
//           height: 12,
//           color: '#fff',
//           backgroundColor: '#fff',
//         },
//         {
//           id: 'dot2',
//           type: 'shape',
//           shape: 'circle',
//           x: 760,
//           y: 60,
//           width: 12,
//           height: 12,
//           color: '#fff',
//           backgroundColor: '#fff',
//         },
//         {
//           id: 'dot3',
//           type: 'shape',
//           shape: 'circle',
//           x: 760,
//           y: 400,
//           width: 12,
//           height: 12,
//           color: '#fff',
//           backgroundColor: '#fff',
//         },
//       ],
//     },
//     {
//       id: 2,
//       title: 'Contents',
//       backgroundColor: 'linear-gradient(120deg, #e0c3fc 0%, #f5f7fa 100%, #f9d29d 100%)',
//       textColor: '#3a3a3a',
//       elements: [
//         {
//           id: 'contents-title',
//           type: 'text',
//           content: 'Contents',
//           x: 60,
//           y: 60,
//           width: 200,
//           height: 40,
//           fontSize: 32,
//           fontWeight: 'bold',
//           color: '#3a3a3a',
//           fontFamily: 'Poppins, Arial',
//         },
//         {
//           id: 'section1',
//           type: 'text',
//           content: '01. Industry Overview',
//           x: 60,
//           y: 120,
//           width: 300,
//           height: 32,
//           fontSize: 20,
//           color: '#3a3a3a',
//         },
//         {
//           id: 'section2',
//           type: 'text',
//           content: '02. Consumer Behavior',
//           x: 60,
//           y: 160,
//           width: 300,
//           height: 32,
//           fontSize: 20,
//           color: '#3a3a3a',
//         },
//         {
//           id: 'section3',
//           type: 'text',
//           content: '03. Product Trends',
//           x: 60,
//           y: 200,
//           width: 300,
//           height: 32,
//           fontSize: 20,
//           color: '#3a3a3a',
//         },
//         {
//           id: 'section4',
//           type: 'text',
//           content: '04. Competitive Landscape',
//           x: 60,
//           y: 240,
//           width: 300,
//           height: 32,
//           fontSize: 20,
//           color: '#3a3a3a',
//         },
//         {
//           id: 'section5',
//           type: 'text',
//           content: '05. Future Outlook',
//           x: 60,
//           y: 280,
//           width: 300,
//           height: 32,
//           fontSize: 20,
//           color: '#3a3a3a',
//         },
//         {
//           id: 'circle1',
//           type: 'shape',
//           shape: 'circle',
//           x: 700,
//           y: 320,
//           width: 60,
//           height: 60,
//           color: '#f9d29d',
//           backgroundColor: '#f9d29d',
//         },
//         {
//           id: 'dot1',
//           type: 'shape',
//           shape: 'circle',
//           x: 120,
//           y: 40,
//           width: 12,
//           height: 12,
//           color: '#fff',
//           backgroundColor: '#fff',
//         },
//       ],
//     },
//     {
//       id: 3,
//       title: 'Contents',
//       backgroundColor: '#fff6e0',
//       textColor: '#2d1c0b',
//       elements: [
//         {
//           id: 'contents-title',
//           type: 'text',
//           content: 'CONTENTS',
//           x: 120,
//           y: 40,
//           width: 600,
//           height: 80,
//           fontSize: 72,
//           fontWeight: '900',
//           color: '#2d1c0b',
//           fontFamily: 'Source Han Sans, Impact, Arial',
//           textAlign: 'center',
//         },
//         { id: 'num1', type: 'text', content: '01', x: 140, y: 140, width: 80, height: 50, fontSize: 48, fontWeight: 'bold', color: '#f25c3a', fontFamily: 'Source Han Sans, Arial', textAlign: 'right' },
//         { id: 'topic1', type: 'text', content: 'Why Go Digital?', x: 230, y: 150, width: 180, height: 40, fontSize: 22, color: '#2d1c0b', fontFamily: 'Arial', textAlign: 'left' },
//         { id: 'num2', type: 'text', content: '02', x: 140, y: 200, width: 80, height: 50, fontSize: 48, fontWeight: 'bold', color: '#f25c3a', fontFamily: 'Source Han Sans, Arial', textAlign: 'right' },
//         { id: 'topic2', type: 'text', content: 'Core Features', x: 230, y: 210, width: 180, height: 40, fontSize: 22, color: '#2d1c0b', fontFamily: 'Arial', textAlign: 'left' },
//         { id: 'num3', type: 'text', content: '03', x: 140, y: 260, width: 80, height: 50, fontSize: 48, fontWeight: 'bold', color: '#f25c3a', fontFamily: 'Source Han Sans, Arial', textAlign: 'right' },
//         { id: 'topic3', type: 'text', content: 'Tech Stack', x: 230, y: 270, width: 180, height: 40, fontSize: 22, color: '#2d1c0b', fontFamily: 'Arial', textAlign: 'left' },
//         { id: 'num4', type: 'text', content: '04', x: 480, y: 140, width: 80, height: 50, fontSize: 48, fontWeight: 'bold', color: '#f25c3a', fontFamily: 'Source Han Sans, Arial', textAlign: 'right' },
//         { id: 'topic4', type: 'text', content: 'Build & Launch Plan', x: 570, y: 150, width: 220, height: 40, fontSize: 22, color: '#2d1c0b', fontFamily: 'Arial', textAlign: 'left' },
//         { id: 'num5', type: 'text', content: '05', x: 480, y: 200, width: 80, height: 50, fontSize: 48, fontWeight: 'bold', color: '#f25c3a', fontFamily: 'Source Han Sans, Arial', textAlign: 'right' },
//         { id: 'topic5', type: 'text', content: 'Success Stories', x: 570, y: 210, width: 220, height: 40, fontSize: 22, color: '#2d1c0b', fontFamily: 'Arial', textAlign: 'left' },
//         { id: 'num6', type: 'text', content: '06', x: 480, y: 260, width: 80, height: 50, fontSize: 48, fontWeight: 'bold', color: '#f25c3a', fontFamily: 'Source Han Sans, Arial', textAlign: 'right' },
//         { id: 'topic6', type: 'text', content: 'Next Steps', x: 570, y: 270, width: 220, height: 40, fontSize: 22, color: '#2d1c0b', fontFamily: 'Arial', textAlign: 'left' },
//         { id: 'star1', type: 'shape', shape: 'star', x: 100, y: 80, width: 40, height: 40, color: '#f25c3a', backgroundColor: '#f25c3a' },
//         { id: 'star2', type: 'shape', shape: 'star', x: 700, y: 80, width: 40, height: 40, color: '#f25c3a', backgroundColor: '#f25c3a' },
//         { id: 'star3', type: 'shape', shape: 'star', x: 100, y: 340, width: 40, height: 40, color: '#f25c3a', backgroundColor: '#f25c3a' },
//         { id: 'star4', type: 'shape', shape: 'star', x: 700, y: 340, width: 40, height: 40, color: '#f25c3a', backgroundColor: '#f25c3a' },
//       ],
//     },
//     {
//       id: 4,
//       title: 'Pain Points of Manual Booking',
//       backgroundColor: '#fff6e0',
//       textColor: '#222',
//       elements: [
//         { id: 'main-title', type: 'text', content: 'Pain Points of Manual Booking', x: 180, y: 40, width: 800, height: 60, fontSize: 44, fontWeight: 'bold', color: '#222', fontFamily: 'Poppins, Arial', textAlign: 'center' },
//         { id: 'left-desc', type: 'text', content: 'Manual booking systems often result in missed orders due to human error, leading to lost revenue and dissatisfied customers.', x: 80, y: 140, width: 340, height: 60, fontSize: 18, color: '#222', fontFamily: 'Arial', textAlign: 'left' },
//         { id: 'missed-orders-label', type: 'text', content: 'Missed Orders', x: 80, y: 210, width: 220, height: 40, fontSize: 24, fontWeight: 'bold', color: '#fff', backgroundColor: '#e74c3c', fontFamily: 'Poppins, Arial', textAlign: 'center' },
//         { id: 'missed-orders-num', type: 'text', content: '01', x: 300, y: 210, width: 60, height: 40, fontSize: 32, fontWeight: 'bold', color: '#e74c3c', backgroundColor: '#fff', fontFamily: 'Poppins, Arial', textAlign: 'center', borderRadius: 20 },
//         { id: 'double-bookings-label', type: 'text', content: 'Double Bookings', x: 80, y: 260, width: 220, height: 40, fontSize: 24, fontWeight: 'bold', color: '#fff', backgroundColor: '#e74c3c', fontFamily: 'Poppins, Arial', textAlign: 'center' },
//         { id: 'double-bookings-num', type: 'text', content: '02', x: 300, y: 260, width: 60, height: 40, fontSize: 32, fontWeight: 'bold', color: '#e74c3c', backgroundColor: '#fff', fontFamily: 'Poppins, Arial', textAlign: 'center', borderRadius: 20 },
//         { id: 'double-bookings-desc', type: 'text', content: 'Double bookings are common with manual ledgers, causing confusion and delays in delivery schedules.', x: 80, y: 310, width: 340, height: 60, fontSize: 18, color: '#222', fontFamily: 'Arial', textAlign: 'left' },
//         { id: 'right-desc', type: 'text', content: 'Lack of real-time tracking makes it difficult to monitor delivery status, leading to poor customer satisfaction.', x: 620, y: 140, width: 340, height: 60, fontSize: 18, color: '#222', fontFamily: 'Arial', textAlign: 'left' },
//         { id: 'delayed-tracking-label', type: 'text', content: 'Delayed Tracking', x: 620, y: 210, width: 220, height: 40, fontSize: 24, fontWeight: 'bold', color: '#fff', backgroundColor: '#e74c3c', fontFamily: 'Poppins, Arial', textAlign: 'center' },
//         { id: 'delayed-tracking-num', type: 'text', content: '03', x: 840, y: 210, width: 60, height: 40, fontSize: 32, fontWeight: 'bold', color: '#e74c3c', backgroundColor: '#fff', fontFamily: 'Poppins, Arial', textAlign: 'center', borderRadius: 20 },
//         { id: 'bottlenecks-label', type: 'text', content: 'Operational Bottlenecks', x: 620, y: 260, width: 220, height: 40, fontSize: 24, fontWeight: 'bold', color: '#fff', backgroundColor: '#e74c3c', fontFamily: 'Poppins, Arial', textAlign: 'center' },
//         { id: 'bottlenecks-num', type: 'text', content: '04', x: 840, y: 260, width: 60, height: 40, fontSize: 32, fontWeight: 'bold', color: '#e74c3c', backgroundColor: '#fff', fontFamily: 'Poppins, Arial', textAlign: 'center', borderRadius: 20 },
//         { id: 'bottlenecks-desc', type: 'text', content: 'Manual processes slow down operations, increasing costs and reducing efficiency in daily activities.', x: 620, y: 310, width: 340, height: 60, fontSize: 18, color: '#222', fontFamily: 'Arial', textAlign: 'left' },
//       ],
//     },
//     {
//       id: 5,
//       title: 'Key Statistics',
//       backgroundColor: '#4facfe',
//       textColor: '#ffffff',
//       elements: [
//         { id: 'stats-title', type: 'text', content: 'Key Statistics', x: 300, y: 60, width: 200, height: 50, fontSize: 36, fontWeight: 'bold', color: '#ffffff', fontFamily: 'Poppins, Arial', textAlign: 'center' },
//         { id: 'stat1-number', type: 'text', content: '85%', x: 100, y: 150, width: 120, height: 60, fontSize: 48, fontWeight: 'bold', color: '#ffeb3b', fontFamily: 'Impact, Arial', textAlign: 'center' },
//         { id: 'stat1-desc', type: 'text', content: 'Increase in efficiency', x: 80, y: 220, width: 160, height: 40, fontSize: 16, color: '#ffffff', fontFamily: 'Arial', textAlign: 'center' },
//         { id: 'stat2-number', type: 'text', content: '65%', x: 340, y: 150, width: 120, height: 60, fontSize: 48, fontWeight: 'bold', color: '#ffeb3b', fontFamily: 'Impact, Arial', textAlign: 'center' },
//         { id: 'stat2-desc', type: 'text', content: 'Reduction in errors', x: 320, y: 220, width: 160, height: 40, fontSize: 16, color: '#ffffff', fontFamily: 'Arial', textAlign: 'center' },
//         { id: 'stat3-number', type: 'text', content: '92%', x: 580, y: 150, width: 120, height: 60, fontSize: 48, fontWeight: 'bold', color: '#ffeb3b', fontFamily: 'Impact, Arial', textAlign: 'center' },
//         { id: 'stat3-desc', type: 'text', content: 'Customer satisfaction', x: 560, y: 220, width: 160, height: 40, fontSize: 16, color: '#ffffff', fontFamily: 'Arial', textAlign: 'center' },
//         { id: 'bottom-text', type: 'text', content: 'Digital transformation results in measurable business improvements', x: 150, y: 320, width: 500, height: 40, fontSize: 20, color: '#ffffff', fontFamily: 'Arial', textAlign: 'center' },
//       ],
//     },
//   ]);
//   const [isAutoProgressing, setIsAutoProgressing] = useState(false);
//     const [slideViewTime, setSlideViewTime] = useState(3000); // default 3 seconds per slide
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [selectedElementId, setSelectedElementId] = useState(null);
//   const [isAutoAnimating, setIsAutoAnimating] = useState(false);
//   const [visibleElements, setVisibleElements] = useState([]);
//   const [animationSpeed, setAnimationSpeed] = useState(1000); // milliseconds between elements
//   const [isPlaying, setIsPlaying] = useState(false);

//   // Auto-animate slide elements
//   useEffect(() => {
//     if (!isAutoAnimating) return;

//     const currentSlideData = slides[currentSlide];
//     if (!currentSlideData || !currentSlideData.elements) return;

//     setVisibleElements([]);
//     setIsPlaying(true);
    
//     const animateElements = async () => {
//       const elements = currentSlideData.elements;
      
//       for (let i = 0; i < elements.length; i++) {
//         await new Promise(resolve => {
//           setTimeout(() => {
//             setVisibleElements(prev => [...prev, elements[i].id]);
//             resolve();
//           }, i * animationSpeed);
//         });
//       }
      
//       setIsPlaying(false);
//       setIsAutoAnimating(false);
//     };

//     animateElements();

//     return () => {
//       setIsPlaying(false);
//     };
//   }, [isAutoAnimating, currentSlide, animationSpeed, slides]);

//   // Initialize visible elements when not animating
//   useEffect(() => {
//     if (!isAutoAnimating) {
//       const currentSlideData = slides[currentSlide];
//       if (currentSlideData && currentSlideData.elements) {
//         setVisibleElements(currentSlideData.elements.map(el => el.id));
//       }
//     }
//   }, [currentSlide, slides, isAutoAnimating]);

//   // Auto-play through all slides
//   const playAllSlides = async () => {
//     for (let i = 0; i < slides.length; i++) {
//       setCurrentSlide(i);
//       setIsAutoAnimating(true);
      
//       // Wait for slide animation to complete
//       await new Promise(resolve => {
//         const slideElements = slides[i]?.elements || [];
//         const totalTime = slideElements.length * animationSpeed + 2000; // Extra time to view completed slide
//         setTimeout(resolve, totalTime);
//       });
//     }
//   };

//   // Slide operations
//   const addSlide = () => {
//     setSlides([
//       ...slides,
//       {
//         id: slides.length + 1,
//         title: `Slide ${slides.length + 1}`,
//         backgroundColor: '#fff',
//         textColor: '#000',
//         elements: [],
//       },
//     ]);
//     setCurrentSlide(slides.length);
//   };

//   const deleteSlide = (idx) => {
//     if (slides.length === 1) return;
//     const newSlides = slides.filter((_, i) => i !== idx);
//     setSlides(newSlides);
//     setCurrentSlide(Math.max(0, idx - 1));
//   };

//   const moveSlide = (idx, dir) => {
//     const newSlides = [...slides];
//     if (dir === 'up' && idx > 0) {
//       [newSlides[idx - 1], newSlides[idx]] = [newSlides[idx], newSlides[idx - 1]];
//       setSlides(newSlides);
//       setCurrentSlide(idx - 1);
//     } else if (dir === 'down' && idx < newSlides.length - 1) {
//       [newSlides[idx + 1], newSlides[idx]] = [newSlides[idx], newSlides[idx + 1]];
//       setSlides(newSlides);
//       setCurrentSlide(idx + 1);
//     }
//   };

//   const addTextElement = () => {
//     const newEl = {
//       id: `el-${Date.now()}`,
//       type: 'text',
//       content: 'Double click to edit',
//       x: 120,
//       y: 120,
//       width: 220,
//       height: 50,
//       fontSize: 20,
//       color: '#333',
//       fontWeight: 'normal',
//       fontStyle: 'normal',
//       textAlign: 'left',
//       textDecoration: 'none',
//       fontFamily: 'Arial',
//     };
//     const newSlides = [...slides];
//     newSlides[currentSlide].elements = newSlides[currentSlide].elements || [];
//     newSlides[currentSlide].elements.push(newEl);
//     setSlides(newSlides);
//     setSelectedElementId(newEl.id);
//     setVisibleElements(prev => [...prev, newEl.id]);
//   };

//   const addImageElement = () => {
//     const url = window.prompt('Paste image URL:');
//     if (!url) return;
//     const newEl = {
//       id: `el-${Date.now()}`,
//       type: 'image',
//       content: url,
//       x: 120,
//       y: 120,
//       width: 180,
//       height: 120,
//     };
//     const newSlides = [...slides];
//     newSlides[currentSlide].elements = newSlides[currentSlide].elements || [];
//     newSlides[currentSlide].elements.push(newEl);
//     setSlides(newSlides);
//     setSelectedElementId(newEl.id);
//     setVisibleElements(prev => [...prev, newEl.id]);
//   };

//   const addShapeElement = (shape = 'circle') => {
//     const newEl = {
//       id: `el-${Date.now()}`,
//       type: 'shape',
//       shape,
//       x: 180,
//       y: 180,
//       width: 80,
//       height: 80,
//       color: '#1976d2',
//       backgroundColor: '#1976d2',
//     };
//     const newSlides = [...slides];
//     newSlides[currentSlide].elements = newSlides[currentSlide].elements || [];
//     newSlides[currentSlide].elements.push(newEl);
//     setSlides(newSlides);
//     setSelectedElementId(newEl.id);
//     setVisibleElements(prev => [...prev, newEl.id]);
//   };

//   const addIconElement = (icon = 'star') => {
//     const newEl = {
//       id: `el-${Date.now()}`,
//       type: 'icon',
//       icon,
//       x: 200,
//       y: 200,
//       width: 60,
//       height: 60,
//       color: '#ff9800',
//     };
//     const newSlides = [...slides];
//     newSlides[currentSlide].elements = newSlides[currentSlide].elements || [];
//     newSlides[currentSlide].elements.push(newEl);
//     setSlides(newSlides);
//     setSelectedElementId(newEl.id);
//     setVisibleElements(prev => [...prev, newEl.id]);
//   };

//   const updateElement = (updatedEl) => {
//     const newSlides = [...slides];
//     const idx = newSlides[currentSlide].elements.findIndex((el) => el.id === updatedEl.id);
//     if (idx !== -1) {
//       newSlides[currentSlide].elements[idx] = updatedEl;
//       setSlides(newSlides);
//     }
//   };

//   const bringLayer = (id, dir) => {
//     const newSlides = [...slides];
//     const elements = newSlides[currentSlide].elements;
//     const idx = elements.findIndex(el => el.id === id);
//     if (idx === -1) return;
//     if (dir === 'forward' && idx < elements.length - 1) {
//       [elements[idx], elements[idx + 1]] = [elements[idx + 1], elements[idx]];
//     } else if (dir === 'backward' && idx > 0) {
//       [elements[idx], elements[idx - 1]] = [elements[idx - 1], elements[idx]];
//     }
//     newSlides[currentSlide].elements = elements;
//     setSlides(newSlides);
//   };

//   const toggleLock = (id) => {
//     const newSlides = [...slides];
//     const elements = newSlides[currentSlide].elements;
//     const idx = elements.findIndex(el => el.id === id);
//     if (idx !== -1) {
//       elements[idx].locked = !elements[idx].locked;
//       setSlides(newSlides);
//     }
//   };

//   const deleteElement = (id) => {
//     const newSlides = [...slides];
//     newSlides[currentSlide].elements = newSlides[currentSlide].elements.filter(el => el.id !== id);
//     setSlides(newSlides);
//     setSelectedElementId(null);
//     setVisibleElements(prev => prev.filter(elId => elId !== id));
//   };

//   return (
//     <Box sx={{ display: 'flex', height: '100vh', background: '#f5f5f5' }}>
//       {/* Left Sidebar Drawer */}
//       <Drawer
//         variant="permanent"
//         anchor="left"
//         sx={{
//           width: 160,
//           flexShrink: 0,
//           '& .MuiDrawer-paper': {
//             width: 160,
//             boxSizing: 'border-box',
//             background: '#222',
//             color: '#fff',
//             p: 2,
//           },
//         }}
//       >
//         <Box sx={{ mt: 2 }}>
//           <Typography variant="h6" sx={{ mb: 2, textAlign: 'center', color: '#fff' }}>
//             Slides
//           </Typography>
          
//           {/* Animation Controls */}
//           <Box sx={{ mb: 3, p: 1, border: '1px solid #444', borderRadius: 1 }}>
//             <FormControlLabel
//               control={
//                 <Switch
//                   checked={isAutoAnimating}
//                   onChange={(e) => setIsAutoAnimating(e.target.checked)}
//                   size="small"
//                 />
//               }
//               label={<Typography variant="caption">Auto Build</Typography>}
//               sx={{ color: '#fff', mb: 1 }}
//             />
            
//             <Button
//               variant="contained"
//               size="small"
//               startIcon={isPlaying ? <PauseIcon /> : <PlayIcon />}
//               onClick={() => setIsAutoAnimating(true)}
//               disabled={isPlaying}
//               sx={{ width: '100%', mb: 1 }}
//             >
//               {isPlaying ? 'Building...' : 'Build Slide'}
//             </Button>
            
//             <Button
//               variant="outlined"
//               size="small"
//               onClick={playAllSlides}
//               disabled={isPlaying}
//               sx={{ width: '100%', color: '#fff', borderColor: '#fff' }}
//             >
//               Play All
//             </Button>
//           </Box>

//           {slides.map((slide, idx) => (
//             <Box key={slide.id}>
//               <SlideThumbnail
//                 slide={slide}
//                 selected={currentSlide === idx}
//                 onClick={() => setCurrentSlide(idx)}
//                 isAnimating={isPlaying && currentSlide === idx}
//               />
//               <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mb: 1 }}>
//                 <Tooltip title="Move Up"><span><IconButton size="small" disabled={idx === 0} onClick={() => moveSlide(idx, 'up')}><ArrowUpwardIcon sx={{ color: '#fff' }} /></IconButton></span></Tooltip>
//                 <Tooltip title="Move Down"><span><IconButton size="small" disabled={idx === slides.length - 1} onClick={() => moveSlide(idx, 'down')}><ArrowDownwardIcon sx={{ color: '#fff' }} /></IconButton></span></Tooltip>
//                 <Tooltip title="Delete"><span><IconButton size="small" disabled={slides.length === 1} onClick={() => deleteSlide(idx)}><DeleteIcon sx={{ color: '#fff' }} /></IconButton></span></Tooltip>
//               </Box>
//               <Divider sx={{ bgcolor: '#444', my: 1 }} />
//             </Box>
//           ))}
//           <Fab color="primary" size="small" sx={{ mt: 2, mx: 'auto', display: 'block' }} onClick={addSlide}>
//             <AddIcon />
//           </Fab>
//         </Box>
//       </Drawer>

//       {/* Main Editing Area */}
//       <Box sx={{ flexGrow: 1, p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
//         <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
//           <Button variant="contained" startIcon={<TextIcon />} onClick={addTextElement}>
//             Add Text
//           </Button>
//           <Button variant="contained" startIcon={<ImageIcon />} onClick={addImageElement}>
//             Add Image
//           </Button>
//           <Button variant="contained" startIcon={<ShapeIcon />} onClick={() => addShapeElement('circle')}>
//             Add Circle
//           </Button>
//           <Button variant="contained" startIcon={<ShapeIcon />} onClick={() => addShapeElement('square')}>
//             Add Square
//           </Button>
//           <Button variant="contained" startIcon={<StarIcon />} onClick={() => addIconElement('star')}>
//             Add Star Icon
//           </Button>
//           <Button variant="contained" startIcon={<InsertPhotoIcon />} onClick={() => addIconElement('photo')}>
//             Add Photo Icon
//           </Button>
//         </Box>
        
//         <SlideEditor
//           slide={slides[currentSlide]}
//           onUpdateElement={updateElement}
//           selectedElementId={selectedElementId}
//           setSelectedElementId={setSelectedElementId}
//           visibleElements={visibleElements}
//           isAnimating={isPlaying}
//         />
        
//         <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mt: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
//           <Chip 
//             label={`Slide ${currentSlide + 1} of ${slides.length}`} 
//             color={isAutoProgressing ? "primary" : "default"}
//           />
//           {isAutoProgressing && (
//             <Chip 
//               label="Auto-Playing" 
//               color="success" 
//               size="small"
//             />
//           )}
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//             <Typography variant="caption">Animation Speed:</Typography>
//             <Slider
//               value={animationSpeed}
//               min={10}
//               max={2000}
//               step={100}
//               onChange={(_, v) => setAnimationSpeed(v)}
//               valueLabelDisplay="auto"
//               sx={{ width: 120 }}
//               valueLabelFormat={(value) => `${value}ms`}
//             />
//           </Box>
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//             <Typography variant="caption">View Time:</Typography>
//             <Slider
//               value={slideViewTime}
//               min={1000}
//               max={5000}
//               step={500}
//               onChange={(_, v) => setSlideViewTime(v)}
//               valueLabelDisplay="auto"
//               sx={{ width: 120 }}
//               valueLabelFormat={(value) => `${value / 1000}s`}
//             />
//           </Box>
//         </Box>

//         <AnimatePresence>
//           <FloatingToolbar
//             element={slides[currentSlide].elements.find(el => el.id === selectedElementId)}
//             onUpdate={updateElement}
//             onDelete={deleteElement}
//             onLayer={(dir) => bringLayer(selectedElementId, dir)}
//             onLock={toggleLock}
//           />
//         </AnimatePresence>

//         <AnimatePresence>
//           <PropertiesPanel
//             element={slides[currentSlide].elements.find(el => el.id === selectedElementId)}
//             onUpdate={updateElement}
//           />
//         </AnimatePresence>
//       </Box>
//     </Box>
//   );
// };

// export default CreativeSlides;


import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Box,
  Drawer,
  IconButton,
  Typography,
  Button,
  Paper,
  Fab,
  Tooltip,
  Divider,
  TextField,
  Chip,
  Switch,
  FormControlLabel
} from '@mui/material';
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  ArrowUpward as ArrowUpwardIcon,
  ArrowDownward as ArrowDownwardIcon,
  Image as ImageIcon,
  TextFields as TextIcon,
  FormatShapes as ShapeIcon,
  PlayArrow as PlayIcon,
  Pause as PauseIcon
} from '@mui/icons-material';
import InsertPhotoIcon from '@mui/icons-material/InsertPhoto';
import StarIcon from '@mui/icons-material/Star';
import CircleIcon from '@mui/icons-material/Circle';
import SquareIcon from '@mui/icons-material/Square';
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import FormatUnderlinedIcon from '@mui/icons-material/FormatUnderlined';
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import LayersIcon from '@mui/icons-material/Layers';
import LockIcon from '@mui/icons-material/Lock';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import Slider from '@mui/material/Slider';
import Input from '@mui/material/Input';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import PptxGenJS from 'pptxgenjs';
import DownloadIcon from '@mui/icons-material/Download';
// Animation variants for different element types
const elementVariants = {
  text: {
    hidden: { opacity: 0, y: 20, scale: 0.8 },
    visible: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -20, scale: 0.8 }
  },
  image: {
    hidden: { opacity: 0, scale: 0, rotate: -10 },
    visible: { opacity: 1, scale: 1, rotate: 0 },
    exit: { opacity: 0, scale: 0, rotate: 10 }
  },
  shape: {
    hidden: { opacity: 0, scale: 0 },
    visible: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0 }
  },
  icon: {
    hidden: { opacity: 0, y: -30, rotate: -180 },
    visible: { opacity: 1, y: 0, rotate: 0 },
    exit: { opacity: 0, y: 30, rotate: 180 }
  }
};

const slideVariants = {
  hidden: { opacity: 0, x: 100 },
  visible: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -100 }
};

// Animated Element Component
const AnimatedElement = ({ element, isVisible, delay = 0, onUpdateElement, selectedElementId, setSelectedElementId, editingId, setEditingId }) => {
  const handleMouseDown = (e, el) => {
    if (e.target.classList.contains('resize-handle')) return;
    const startX = e.clientX;
    const startY = e.clientY;
    const startEl = { ...el };
    const move = (ev) => {
      onUpdateElement({ ...startEl, x: Math.max(0, startEl.x + (ev.clientX - startX)), y: Math.max(0, startEl.y + (ev.clientY - startY)) });
    };
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  };

  const handleResize = (e, el, direction) => {
    e.stopPropagation();
    const startX = e.clientX;
    const startY = e.clientY;
    const startEl = { ...el };
    const move = (ev) => {
      let width = startEl.width;
      let height = startEl.height;
      if (direction === 'se') {
        width = Math.max(40, startEl.width + (ev.clientX - startX));
        height = Math.max(40, startEl.height + (ev.clientY - startY));
      }
      onUpdateElement({ ...startEl, width, height });
    };
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  };

  return (
    <motion.div
      key={element.id}
      variants={elementVariants[element.type] || elementVariants.text}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
      exit="exit"
      transition={{ 
        duration: 0.6, 
        delay: delay,
        type: "spring",
        stiffness: 100,
        damping: 15
      }}
      style={{
        position: 'absolute',
        left: element.x,
        top: element.y,
        width: element.width,
        height: element.height,
        border: selectedElementId === element.id ? '2px dashed #1976d2' : '1px solid transparent',
        backgroundColor: element.backgroundColor || 'transparent',
        cursor: element.locked ? 'not-allowed' : 'move',
        zIndex: selectedElementId === element.id ? 10 : 1,
        boxShadow: selectedElementId === element.id ? '0 0 8px #1976d2' : 'none',
      }}
      onMouseDown={element.locked ? undefined : (e) => handleMouseDown(e, element)}
      onClick={(e) => {
        e.stopPropagation();
        setSelectedElementId(element.id);
      }}
      onDoubleClick={() => {
        if (element.type === 'text') setEditingId(element.id);
      }}
    >
      {element.type === 'text' ? (
        editingId === element.id ? (
          <TextField
            value={element.content}
            onChange={(e) => onUpdateElement({ ...element, content: e.target.value })}
            variant="standard"
            multiline
            fullWidth
            autoFocus
            onBlur={() => setEditingId(null)}
            sx={{
              width: '100%',
              height: '100%',
              fontSize: element.fontSize || 16,
              fontWeight: element.fontWeight || 'normal',
              fontStyle: element.fontStyle || 'normal',
              textAlign: element.textAlign || 'left',
              textDecoration: element.textDecoration || 'none',
              color: element.color || '#000',
              background: 'transparent',
              fontFamily: element.fontFamily || 'Arial',
            }}
          />
        ) : (
          <Box
            sx={{
              width: '100%',
              height: '100%',
              fontSize: element.fontSize || 16,
              fontWeight: element.fontWeight || 'normal',
              fontStyle: element.fontStyle || 'normal',
              textAlign: element.textAlign || 'left',
              textDecoration: element.textDecoration || 'none',
              color: element.color || '#000',
              background: 'transparent',
              fontFamily: element.fontFamily || 'Arial',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-start',
              px: 1,
              cursor: 'text',
            }}
          >
            {element.content}
          </Box>
        )
      ) : element.type === 'image' ? (
        <Box
          component="img"
          src={element.content}
          alt=""
          sx={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: element.borderRadius || 0 }}
        />
      ) : element.type === 'icon' ? (
        element.icon === 'star' ? <StarIcon sx={{ fontSize: element.width / 2, color: element.color || '#1976d2' }} /> :
        element.icon === 'photo' ? <InsertPhotoIcon sx={{ fontSize: element.width / 2, color: element.color || '#1976d2' }} /> : null
      ) : element.type === 'shape' ? (
        element.shape === 'circle' ? <CircleIcon sx={{ fontSize: element.width / 2, color: element.color || element.backgroundColor || '#1976d2' }} /> :
        element.shape === 'square' ? <SquareIcon sx={{ fontSize: element.width / 2, color: element.color || element.backgroundColor || '#1976d2' }} /> :
        element.shape === 'star' ? <StarIcon sx={{ fontSize: element.width / 2, color: element.color || element.backgroundColor || '#f25c3a' }} /> : null
      ) : null}
      
      {selectedElementId === element.id && !element.locked && (
        <Box
          className="resize-handle"
          sx={{
            position: 'absolute',
            right: -8,
            bottom: -8,
            width: 16,
            height: 16,
            backgroundColor: '#1976d2',
            borderRadius: '50%',
            border: '2px solid #fff',
            cursor: 'nwse-resize',
            zIndex: 20,
          }}
          onMouseDown={(e) => handleResize(e, element, 'se')}
        />
      )}
    </motion.div>
  );
};

// Thumbnail rendering for slides
const SlideThumbnail = ({ slide, selected, onClick, isAnimating }) => (
  <Paper
    elevation={selected ? 4 : 1}
    sx={{
      mb: 2,
      cursor: 'pointer',
      border: selected ? '2px solid #1976d2' : '1px solid #e0e0e0',
      background: slide.backgroundColor,
      width: 120,
      height: 70,
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      opacity: isAnimating && selected ? 0.7 : 1,
      transform: isAnimating && selected ? 'scale(1.05)' : 'scale(1)',
      transition: 'all 0.3s ease',
    }}
    onClick={onClick}
  >
    <Typography variant="caption" sx={{ color: '#fff', position: 'absolute', top: 4, left: 8 }}>
      {slide.title || `Slide ${slide.id}`}
    </Typography>
    {isAnimating && selected && (
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      >
        <PlayIcon sx={{ color: '#1976d2', fontSize: 24 }} />
      </motion.div>
    )}
  </Paper>
);

// Main slide editing area
const SlideEditor = ({ slide, onUpdateElement, selectedElementId, setSelectedElementId, visibleElements, isAnimating }) => {
  const containerRef = useRef();
  const [editingId, setEditingId] = useState(null);

  return (
    <motion.div
      variants={slideVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <Paper
        ref={containerRef}
        elevation={3}
        sx={{
          width: 800,
          height: 450,
          background: slide.backgroundColor,
          position: 'relative',
          overflow: 'hidden',
          mx: 'auto',
        }}
        onClick={() => setSelectedElementId(null)}
      >
        <AnimatePresence>
          {(slide.elements || []).map((el, index) => (
            <AnimatedElement
              key={el.id}
              element={el}
              isVisible={visibleElements.includes(el.id)}
              delay={index * 0.3}
              onUpdateElement={onUpdateElement}
              selectedElementId={selectedElementId}
              setSelectedElementId={setSelectedElementId}
              editingId={editingId}
              setEditingId={setEditingId}
            />
          ))}
        </AnimatePresence>
        
        {isAnimating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              position: 'absolute',
              top: 10,
              right: 10,
              background: 'rgba(0,0,0,0.7)',
              color: 'white',
              padding: '8px 16px',
              borderRadius: '20px',
              fontSize: '14px',
              zIndex: 1000,
            }}
          >
            Building slide...
          </motion.div>
        )}
      </Paper>
    </motion.div>
  );
};

// Floating toolbar for selected element
const FloatingToolbar = ({ element, onUpdate, onDelete, onLayer, onLock }) => {
  if (!element) return null;
  const toolbarTop = Math.max(8, element.y - 56);
  const toolbarLeft = Math.max(8, element.x);
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      style={{
        position: 'absolute',
        top: toolbarTop,
        left: toolbarLeft,
        zIndex: 1000,
        background: '#fff',
        borderRadius: 8,
        boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
        display: 'flex',
        alignItems: 'center',
        padding: 8,
        gap: 4,
        minWidth: 220,
      }}
    >
      {/* Font controls for text */}
      {element.type === 'text' && (
        <>
          <IconButton onClick={() => onUpdate({ ...element, fontWeight: element.fontWeight === 'bold' ? 'normal' : 'bold' })}>
            <FormatBoldIcon color={element.fontWeight === 'bold' ? 'primary' : 'inherit'} />
          </IconButton>
          <IconButton onClick={() => onUpdate({ ...element, fontStyle: element.fontStyle === 'italic' ? 'normal' : 'italic' })}>
            <FormatItalicIcon color={element.fontStyle === 'italic' ? 'primary' : 'inherit'} />
          </IconButton>
          <IconButton onClick={() => onUpdate({ ...element, textDecoration: element.textDecoration === 'underline' ? 'none' : 'underline' })}>
            <FormatUnderlinedIcon color={element.textDecoration === 'underline' ? 'primary' : 'inherit'} />
          </IconButton>
          <IconButton onClick={() => onUpdate({ ...element, textAlign: 'left' })}><FormatAlignLeftIcon color={element.textAlign === 'left' ? 'primary' : 'inherit'} /></IconButton>
          <IconButton onClick={() => onUpdate({ ...element, textAlign: 'center' })}><FormatAlignCenterIcon color={element.textAlign === 'center' ? 'primary' : 'inherit'} /></IconButton>
          <IconButton onClick={() => onUpdate({ ...element, textAlign: 'right' })}><FormatAlignRightIcon color={element.textAlign === 'right' ? 'primary' : 'inherit'} /></IconButton>
        </>
      )}
      {/* Layer controls */}
      <IconButton onClick={() => onLayer('forward')}><LayersIcon /></IconButton>
      <IconButton onClick={() => onLayer('backward')}><LayersIcon sx={{ transform: 'rotate(180deg)' }} /></IconButton>
      {/* Lock/unlock */}
      <IconButton onClick={() => onLock(element.id)}>
        {element.locked ? <LockIcon color="primary" /> : <LockOpenIcon />}
      </IconButton>
      {/* Delete */}
      <IconButton onClick={() => onDelete(element.id)}><DeleteIcon color="error" /></IconButton>
    </motion.div>
  );
};

// Properties Panel for selected element
const PropertiesPanel = ({ element, onUpdate }) => {
  if (!element) return null;
  return (
    <motion.div
      initial={{ opacity: 0, x: 300 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 300 }}
    >
      <Paper elevation={3} sx={{ width: 280, p: 2, position: 'absolute', right: 24, top: 80, zIndex: 1000 }}>
        <Typography variant="h6" gutterBottom>Properties</Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Input
            type="text"
            value={element.content || ''}
            onChange={e => onUpdate({ ...element, content: e.target.value })}
            placeholder="Text/Label"
            disabled={element.type !== 'text'}
          />
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Input
              type="number"
              value={element.x}
              onChange={e => onUpdate({ ...element, x: parseInt(e.target.value) })}
              placeholder="X"
              sx={{ width: 80 }}
            />
            <Input
              type="number"
              value={element.y}
              onChange={e => onUpdate({ ...element, y: parseInt(e.target.value) })}
              placeholder="Y"
              sx={{ width: 80 }}
            />
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Input
              type="number"
              value={element.width}
              onChange={e => onUpdate({ ...element, width: parseInt(e.target.value) })}
              placeholder="Width"
              sx={{ width: 80 }}
            />
            <Input
              type="number"
              value={element.height}
              onChange={e => onUpdate({ ...element, height: parseInt(e.target.value) })}
              placeholder="Height"
              sx={{ width: 80 }}
            />
          </Box>
          {element.type === 'text' && (
            <>
              <Select
                value={element.fontFamily || 'Arial'}
                onChange={e => onUpdate({ ...element, fontFamily: e.target.value })}
                sx={{ width: '100%' }}
              >
                <MenuItem value="Arial">Arial</MenuItem>
                <MenuItem value="Poppins">Poppins</MenuItem>
                <MenuItem value="Source Han Sans">Source Han Sans</MenuItem>
                <MenuItem value="Impact">Impact</MenuItem>
              </Select>
              <Slider
                value={element.fontSize || 16}
                min={8}
                max={96}
                step={1}
                onChange={(_, v) => onUpdate({ ...element, fontSize: v })}
                valueLabelDisplay="auto"
                sx={{ width: '100%' }}
              />
              <Input
                type="color"
                value={element.color || '#000000'}
                onChange={e => onUpdate({ ...element, color: e.target.value })}
                sx={{ width: '100%' }}
              />
            </>
          )}
          {element.type === 'shape' && (
            <Input
              type="color"
              value={element.backgroundColor || '#f25c3a'}
              onChange={e => onUpdate({ ...element, backgroundColor: e.target.value })}
              sx={{ width: '100%' }}
            />
          )}
        </Box>
      </Paper>
    </motion.div>
  );
};

const CreativeSlides = () => {
  const [slides, setSlides] = useState([
    {
      id: 1,
      title: 'Global Makeup Industry Insights',
      subtitle: 'Kimi AI',
      date: '2025/08/05',
      backgroundColor: 'linear-gradient(120deg, #e0c3fc 0%, #f5f7fa 100%, #f9d29d 100%)',
      textColor: '#3a3a3a',
      elements: [
        {
          id: 'title',
          type: 'text',
          content: 'Global Makeup Industry Insights',
          x: 80,
          y: 80,
          width: 600,
          height: 70,
          fontSize: 48,
          fontWeight: 'bold',
          color: '#3a3a3a',
          fontFamily: 'Poppins, Arial',
        },
        {
          id: 'subtitle',
          type: 'text',
          content: 'Kimi AI',
          x: 90,
          y: 170,
          width: 300,
          height: 40,
          fontSize: 24,
          color: '#3a3a3a',
          fontFamily: 'Poppins, Arial',
        },
        {
          id: 'date',
          type: 'text',
          content: '2025/08/05',
          x: 90,
          y: 220,
          width: 300,
          height: 32,
          fontSize: 20,
          color: '#3a3a3a',
          fontFamily: 'Poppins, Arial',
        },
        {
          id: 'circle1',
          type: 'shape',
          shape: 'circle',
          x: 40,
          y: 60,
          width: 40,
          height: 40,
          color: '#b3baff',
          backgroundColor: '#b3baff',
        },
        {
          id: 'circle2',
          type: 'shape',
          shape: 'circle',
          x: 700,
          y: 320,
          width: 60,
          height: 60,
          color: '#f9d29d',
          backgroundColor: '#f9d29d',
        },
        {
          id: 'dot1',
          type: 'shape',
          shape: 'circle',
          x: 120,
          y: 40,
          width: 12,
          height: 12,
          color: '#fff',
          backgroundColor: '#fff',
        },
        {
          id: 'dot2',
          type: 'shape',
          shape: 'circle',
          x: 760,
          y: 60,
          width: 12,
          height: 12,
          color: '#fff',
          backgroundColor: '#fff',
        },
        {
          id: 'dot3',
          type: 'shape',
          shape: 'circle',
          x: 760,
          y: 400,
          width: 12,
          height: 12,
          color: '#fff',
          backgroundColor: '#fff',
        },
      ],
    },
    {
      id: 2,
      title: 'Contents',
      backgroundColor: 'linear-gradient(120deg, #e0c3fc 0%, #f5f7fa 100%, #f9d29d 100%)',
      textColor: '#3a3a3a',
      elements: [
        {
          id: 'contents-title',
          type: 'text',
          content: 'Contents',
          x: 60,
          y: 60,
          width: 200,
          height: 40,
          fontSize: 32,
          fontWeight: 'bold',
          color: '#3a3a3a',
          fontFamily: 'Poppins, Arial',
        },
        {
          id: 'section1',
          type: 'text',
          content: '01. Industry Overview',
          x: 60,
          y: 120,
          width: 300,
          height: 32,
          fontSize: 20,
          color: '#3a3a3a',
        },
        {
          id: 'section2',
          type: 'text',
          content: '02. Consumer Behavior',
          x: 60,
          y: 160,
          width: 300,
          height: 32,
          fontSize: 20,
          color: '#3a3a3a',
        },
        {
          id: 'section3',
          type: 'text',
          content: '03. Product Trends',
          x: 60,
          y: 200,
          width: 300,
          height: 32,
          fontSize: 20,
          color: '#3a3a3a',
        },
        {
          id: 'section4',
          type: 'text',
          content: '04. Competitive Landscape',
          x: 60,
          y: 240,
          width: 300,
          height: 32,
          fontSize: 20,
          color: '#3a3a3a',
        },
        {
          id: 'section5',
          type: 'text',
          content: '05. Future Outlook',
          x: 60,
          y: 280,
          width: 300,
          height: 32,
          fontSize: 20,
          color: '#3a3a3a',
        },
        {
          id: 'circle1',
          type: 'shape',
          shape: 'circle',
          x: 700,
          y: 320,
          width: 60,
          height: 60,
          color: '#f9d29d',
          backgroundColor: '#f9d29d',
        },
        {
          id: 'dot1',
          type: 'shape',
          shape: 'circle',
          x: 120,
          y: 40,
          width: 12,
          height: 12,
          color: '#fff',
          backgroundColor: '#fff',
        },
      ],
    },
    {
      id: 3,
      title: 'Contents',
      backgroundColor: '#fff6e0',
      textColor: '#2d1c0b',
      elements: [
        {
          id: 'contents-title',
          type: 'text',
          content: 'CONTENTS',
          x: 120,
          y: 40,
          width: 600,
          height: 80,
          fontSize: 72,
          fontWeight: '900',
          color: '#2d1c0b',
          fontFamily: 'Source Han Sans, Impact, Arial',
          textAlign: 'center',
        },
        { id: 'num1', type: 'text', content: '01', x: 140, y: 140, width: 80, height: 50, fontSize: 48, fontWeight: 'bold', color: '#f25c3a', fontFamily: 'Source Han Sans, Arial', textAlign: 'right' },
        { id: 'topic1', type: 'text', content: 'Why Go Digital?', x: 230, y: 150, width: 180, height: 40, fontSize: 22, color: '#2d1c0b', fontFamily: 'Arial', textAlign: 'left' },
        { id: 'num2', type: 'text', content: '02', x: 140, y: 200, width: 80, height: 50, fontSize: 48, fontWeight: 'bold', color: '#f25c3a', fontFamily: 'Source Han Sans, Arial', textAlign: 'right' },
        { id: 'topic2', type: 'text', content: 'Core Features', x: 230, y: 210, width: 180, height: 40, fontSize: 22, color: '#2d1c0b', fontFamily: 'Arial', textAlign: 'left' },
        { id: 'num3', type: 'text', content: '03', x: 140, y: 260, width: 80, height: 50, fontSize: 48, fontWeight: 'bold', color: '#f25c3a', fontFamily: 'Source Han Sans, Arial', textAlign: 'right' },
        { id: 'topic3', type: 'text', content: 'Tech Stack', x: 230, y: 270, width: 180, height: 40, fontSize: 22, color: '#2d1c0b', fontFamily: 'Arial', textAlign: 'left' },
        { id: 'num4', type: 'text', content: '04', x: 480, y: 140, width: 80, height: 50, fontSize: 48, fontWeight: 'bold', color: '#f25c3a', fontFamily: 'Source Han Sans, Arial', textAlign: 'right' },
        { id: 'topic4', type: 'text', content: 'Build & Launch Plan', x: 570, y: 150, width: 220, height: 40, fontSize: 22, color: '#2d1c0b', fontFamily: 'Arial', textAlign: 'left' },
        { id: 'num5', type: 'text', content: '05', x: 480, y: 200, width: 80, height: 50, fontSize: 48, fontWeight: 'bold', color: '#f25c3a', fontFamily: 'Source Han Sans, Arial', textAlign: 'right' },
        { id: 'topic5', type: 'text', content: 'Success Stories', x: 570, y: 210, width: 220, height: 40, fontSize: 22, color: '#2d1c0b', fontFamily: 'Arial', textAlign: 'left' },
        { id: 'num6', type: 'text', content: '06', x: 480, y: 260, width: 80, height: 50, fontSize: 48, fontWeight: 'bold', color: '#f25c3a', fontFamily: 'Source Han Sans, Arial', textAlign: 'right' },
        { id: 'topic6', type: 'text', content: 'Next Steps', x: 570, y: 270, width: 220, height: 40, fontSize: 22, color: '#2d1c0b', fontFamily: 'Arial', textAlign: 'left' },
        { id: 'star1', type: 'shape', shape: 'star', x: 100, y: 80, width: 40, height: 40, color: '#f25c3a', backgroundColor: '#f25c3a' },
        { id: 'star2', type: 'shape', shape: 'star', x: 700, y: 80, width: 40, height: 40, color: '#f25c3a', backgroundColor: '#f25c3a' },
        { id: 'star3', type: 'shape', shape: 'star', x: 100, y: 340, width: 40, height: 40, color: '#f25c3a', backgroundColor: '#f25c3a' },
        { id: 'star4', type: 'shape', shape: 'star', x: 700, y: 340, width: 40, height: 40, color: '#f25c3a', backgroundColor: '#f25c3a' },
      ],
    },
    {
      id: 4,
      title: 'Pain Points of Manual Booking',
      backgroundColor: '#fff6e0',
      textColor: '#222',
      elements: [
        { id: 'main-title', type: 'text', content: 'Pain Points of Manual Booking', x: 180, y: 40, width: 800, height: 60, fontSize: 44, fontWeight: 'bold', color: '#222', fontFamily: 'Poppins, Arial', textAlign: 'center' },
        { id: 'left-desc', type: 'text', content: 'Manual booking systems often result in missed orders due to human error, leading to lost revenue and dissatisfied customers.', x: 80, y: 140, width: 340, height: 60, fontSize: 18, color: '#222', fontFamily: 'Arial', textAlign: 'left' },
        { id: 'missed-orders-label', type: 'text', content: 'Missed Orders', x: 80, y: 210, width: 220, height: 40, fontSize: 24, fontWeight: 'bold', color: '#fff', backgroundColor: '#e74c3c', fontFamily: 'Poppins, Arial', textAlign: 'center' },
        { id: 'missed-orders-num', type: 'text', content: '01', x: 300, y: 210, width: 60, height: 40, fontSize: 32, fontWeight: 'bold', color: '#e74c3c', backgroundColor: '#fff', fontFamily: 'Poppins, Arial', textAlign: 'center', borderRadius: 20 },
        { id: 'double-bookings-label', type: 'text', content: 'Double Bookings', x: 80, y: 260, width: 220, height: 40, fontSize: 24, fontWeight: 'bold', color: '#fff', backgroundColor: '#e74c3c', fontFamily: 'Poppins, Arial', textAlign: 'center' },
        { id: 'double-bookings-num', type: 'text', content: '02', x: 300, y: 260, width: 60, height: 40, fontSize: 32, fontWeight: 'bold', color: '#e74c3c', backgroundColor: '#fff', fontFamily: 'Poppins, Arial', textAlign: 'center', borderRadius: 20 },
        { id: 'double-bookings-desc', type: 'text', content: 'Double bookings are common with manual ledgers, causing confusion and delays in delivery schedules.', x: 80, y: 310, width: 340, height: 60, fontSize: 18, color: '#222', fontFamily: 'Arial', textAlign: 'left' },
        { id: 'right-desc', type: 'text', content: 'Lack of real-time tracking makes it difficult to monitor delivery status, leading to poor customer satisfaction.', x: 620, y: 140, width: 340, height: 60, fontSize: 18, color: '#222', fontFamily: 'Arial', textAlign: 'left' },
        { id: 'delayed-tracking-label', type: 'text', content: 'Delayed Tracking', x: 620, y: 210, width: 220, height: 40, fontSize: 24, fontWeight: 'bold', color: '#fff', backgroundColor: '#e74c3c', fontFamily: 'Poppins, Arial', textAlign: 'center' },
        { id: 'delayed-tracking-num', type: 'text', content: '03', x: 840, y: 210, width: 60, height: 40, fontSize: 32, fontWeight: 'bold', color: '#e74c3c', backgroundColor: '#fff', fontFamily: 'Poppins, Arial', textAlign: 'center', borderRadius: 20 },
        { id: 'bottlenecks-label', type: 'text', content: 'Operational Bottlenecks', x: 620, y: 260, width: 220, height: 40, fontSize: 24, fontWeight: 'bold', color: '#fff', backgroundColor: '#e74c3c', fontFamily: 'Poppins, Arial', textAlign: 'center' },
        { id: 'bottlenecks-num', type: 'text', content: '04', x: 840, y: 260, width: 60, height: 40, fontSize: 32, fontWeight: 'bold', color: '#e74c3c', backgroundColor: '#fff', fontFamily: 'Poppins, Arial', textAlign: 'center', borderRadius: 20 },
        { id: 'bottlenecks-desc', type: 'text', content: 'Manual processes slow down operations, increasing costs and reducing efficiency in daily activities.', x: 620, y: 310, width: 340, height: 60, fontSize: 18, color: '#222', fontFamily: 'Arial', textAlign: 'left' },
      ],
    },
    {
      id: 5,
      title: 'Key Statistics',
      backgroundColor: '#4facfe',
      textColor: '#ffffff',
      elements: [
        { id: 'stats-title', type: 'text', content: 'Key Statistics', x: 300, y: 60, width: 200, height: 50, fontSize: 36, fontWeight: 'bold', color: '#ffffff', fontFamily: 'Poppins, Arial', textAlign: 'center' },
        { id: 'stat1-number', type: 'text', content: '85%', x: 100, y: 150, width: 120, height: 60, fontSize: 48, fontWeight: 'bold', color: '#ffeb3b', fontFamily: 'Impact, Arial', textAlign: 'center' },
        { id: 'stat1-desc', type: 'text', content: 'Increase in efficiency', x: 80, y: 220, width: 160, height: 40, fontSize: 16, color: '#ffffff', fontFamily: 'Arial', textAlign: 'center' },
        { id: 'stat2-number', type: 'text', content: '65%', x: 340, y: 150, width: 120, height: 60, fontSize: 48, fontWeight: 'bold', color: '#ffeb3b', fontFamily: 'Impact, Arial', textAlign: 'center' },
        { id: 'stat2-desc', type: 'text', content: 'Reduction in errors', x: 320, y: 220, width: 160, height: 40, fontSize: 16, color: '#ffffff', fontFamily: 'Arial', textAlign: 'center' },
        { id: 'stat3-number', type: 'text', content: '92%', x: 580, y: 150, width: 120, height: 60, fontSize: 48, fontWeight: 'bold', color: '#ffeb3b', fontFamily: 'Impact, Arial', textAlign: 'center' },
        { id: 'stat3-desc', type: 'text', content: 'Customer satisfaction', x: 560, y: 220, width: 160, height: 40, fontSize: 16, color: '#ffffff', fontFamily: 'Arial', textAlign: 'center' },
        { id: 'bottom-text', type: 'text', content: 'Digital transformation results in measurable business improvements', x: 150, y: 320, width: 500, height: 40, fontSize: 20, color: '#ffffff', fontFamily: 'Arial', textAlign: 'center' },
      ],
    },
  ]);
  const [isAutoProgressing, setIsAutoProgressing] = useState(false);
    const [slideViewTime, setSlideViewTime] = useState(3000); // default 3 seconds per slide
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedElementId, setSelectedElementId] = useState(null);
  const [isAutoAnimating, setIsAutoAnimating] = useState(false);
  const [visibleElements, setVisibleElements] = useState([]);
  const [animationSpeed, setAnimationSpeed] = useState(1000); // milliseconds between elements
  const [isPlaying, setIsPlaying] = useState(false);

  // Auto-animate slide elements
  useEffect(() => {
    if (!isAutoAnimating) return;

    const currentSlideData = slides[currentSlide];
    if (!currentSlideData || !currentSlideData.elements) return;

    setVisibleElements([]);
    setIsPlaying(true);
    
    const animateElements = async () => {
      const elements = currentSlideData.elements;
      
      for (let i = 0; i < elements.length; i++) {
        await new Promise(resolve => {
          setTimeout(() => {
            setVisibleElements(prev => [...prev, elements[i].id]);
            resolve();
          }, i * animationSpeed);
        });
      }
      
      setIsPlaying(false);
      setIsAutoAnimating(false);
    };

    animateElements();

    return () => {
      setIsPlaying(false);
    };
  }, [isAutoAnimating, currentSlide, animationSpeed, slides]);

  // Initialize visible elements when not animating
  useEffect(() => {
    if (!isAutoAnimating) {
      const currentSlideData = slides[currentSlide];
      if (currentSlideData && currentSlideData.elements) {
        setVisibleElements(currentSlideData.elements.map(el => el.id));
      }
    }
  }, [currentSlide, slides, isAutoAnimating]);

  // Auto-play through all slides
  const playAllSlides = async () => {
    for (let i = 0; i < slides.length; i++) {
      setCurrentSlide(i);
      setIsAutoAnimating(true);
      
      // Wait for slide animation to complete
      await new Promise(resolve => {
        const slideElements = slides[i]?.elements || [];
        const totalTime = slideElements.length * animationSpeed + 2000; // Extra time to view completed slide
        setTimeout(resolve, totalTime);
      });
    }
  };

  // Slide operations
  const addSlide = () => {
    setSlides([
      ...slides,
      {
        id: slides.length + 1,
        title: `Slide ${slides.length + 1}`,
        backgroundColor: '#fff',
        textColor: '#000',
        elements: [],
      },
    ]);
    setCurrentSlide(slides.length);
  };
  
const generatePowerPoint = async () => {
  try {
    const pptx = new PptxGenJS();
    
    // Set presentation properties
    pptx.title = "Creative Slides Presentation";
    pptx.author = "Creative Slides App";
    pptx.company = "Your Company";
    
    // Set slide size (16:9 aspect ratio)
    pptx.layout = 'LAYOUT_WIDE';
    
    // Create each slide
    for (const slideData of slides) {
      const slide = pptx.addSlide();
      
      // Set background (simplified - pptxgenjs doesn't support gradients directly)
      if (slideData.backgroundColor.includes('gradient')) {
        // Extract a solid color from the gradient as a fallback
        const colorMatch = slideData.backgroundColor.match(/#[a-f0-9]{6}/i);
        slide.background = { color: colorMatch ? colorMatch[0] : '#FFFFFF' };
      } else {
        slide.background = { color: slideData.backgroundColor };
      }
      
      // Add elements to the slide
      for (const element of slideData.elements) {
        const xInch = (element.x / 800) * 10; // Convert pixels to inches (assuming 800px = 10 inches)
        const yInch = (element.y / 450) * 5.625; // Convert pixels to inches (assuming 450px = 5.625 inches)
        const wInch = (element.width / 800) * 10;
        const hInch = (element.height / 450) * 5.625;
        
        if (element.type === 'text') {
          slide.addText(element.content, {
            x: xInch,
            y: yInch,
            w: wInch,
            h: hInch,
            fontSize: element.fontSize || 12,
            bold: element.fontWeight === 'bold',
            italic: element.fontStyle === 'italic',
            underline: element.textDecoration === 'underline',
            align: element.textAlign || 'left',
            color: element.color || '#000000',
            fontFace: element.fontFamily || 'Arial'
          });
        } else if (element.type === 'image') {
          try {
            slide.addImage({
              path: element.content,
              x: xInch,
              y: yInch,
              w: wInch,
              h: hInch
            });
          } catch (error) {
            console.warn("Could not add image:", error);
          }
        } else if (element.type === 'shape') {
          let shapeType;
          switch (element.shape) {
            case 'circle': shapeType = pptx.ShapeType.ellipse; break;
            case 'square': shapeType = pptx.ShapeType.rect; break;
            case 'star': shapeType = pptx.ShapeType.star5; break;
            default: shapeType = pptx.ShapeType.rect;
          }
          
          slide.addShape(shapeType, {
            x: xInch,
            y: yInch,
            w: wInch,
            h: hInch,
            fill: { color: element.backgroundColor || element.color || '#1976d2' },
            line: { color: 'FFFFFF', transparency: 100 } // No border
          });
        }
      }
      
      // Add slide title if available
      if (slideData.title) {
        slide.addText(slideData.title, {
          x: 0.5,
          y: 0.1,
          w: 9,
          h: 0.5,
          fontSize: 18,
          bold: true,
          align: 'center'
        });
      }
    }
    
    // Save the presentation
    await pptx.writeFile({ fileName: `CreativeSlides-${Date.now()}.pptx` });
    
  } catch (error) {
    console.error("Error generating PowerPoint:", error);
    alert("Failed to generate PowerPoint. See console for details.");
  }
};

  const deleteSlide = (idx) => {
    if (slides.length === 1) return;
    const newSlides = slides.filter((_, i) => i !== idx);
    setSlides(newSlides);
    setCurrentSlide(Math.max(0, idx - 1));
  };

  const moveSlide = (idx, dir) => {
    const newSlides = [...slides];
    if (dir === 'up' && idx > 0) {
      [newSlides[idx - 1], newSlides[idx]] = [newSlides[idx], newSlides[idx - 1]];
      setSlides(newSlides);
      setCurrentSlide(idx - 1);
    } else if (dir === 'down' && idx < newSlides.length - 1) {
      [newSlides[idx + 1], newSlides[idx]] = [newSlides[idx], newSlides[idx + 1]];
      setSlides(newSlides);
      setCurrentSlide(idx + 1);
    }
  };

  const addTextElement = () => {
    const newEl = {
      id: `el-${Date.now()}`,
      type: 'text',
      content: 'Double click to edit',
      x: 120,
      y: 120,
      width: 220,
      height: 50,
      fontSize: 20,
      color: '#333',
      fontWeight: 'normal',
      fontStyle: 'normal',
      textAlign: 'left',
      textDecoration: 'none',
      fontFamily: 'Arial',
    };
    const newSlides = [...slides];
    newSlides[currentSlide].elements = newSlides[currentSlide].elements || [];
    newSlides[currentSlide].elements.push(newEl);
    setSlides(newSlides);
    setSelectedElementId(newEl.id);
    setVisibleElements(prev => [...prev, newEl.id]);
  };

  const addImageElement = () => {
    const url = window.prompt('Paste image URL:');
    if (!url) return;
    const newEl = {
      id: `el-${Date.now()}`,
      type: 'image',
      content: url,
      x: 120,
      y: 120,
      width: 180,
      height: 120,
    };
    const newSlides = [...slides];
    newSlides[currentSlide].elements = newSlides[currentSlide].elements || [];
    newSlides[currentSlide].elements.push(newEl);
    setSlides(newSlides);
    setSelectedElementId(newEl.id);
    setVisibleElements(prev => [...prev, newEl.id]);
  };

  const addShapeElement = (shape = 'circle') => {
    const newEl = {
      id: `el-${Date.now()}`,
      type: 'shape',
      shape,
      x: 180,
      y: 180,
      width: 80,
      height: 80,
      color: '#1976d2',
      backgroundColor: '#1976d2',
    };
    const newSlides = [...slides];
    newSlides[currentSlide].elements = newSlides[currentSlide].elements || [];
    newSlides[currentSlide].elements.push(newEl);
    setSlides(newSlides);
    setSelectedElementId(newEl.id);
    setVisibleElements(prev => [...prev, newEl.id]);
  };

  const addIconElement = (icon = 'star') => {
    const newEl = {
      id: `el-${Date.now()}`,
      type: 'icon',
      icon,
      x: 200,
      y: 200,
      width: 60,
      height: 60,
      color: '#ff9800',
    };
    const newSlides = [...slides];
    newSlides[currentSlide].elements = newSlides[currentSlide].elements || [];
    newSlides[currentSlide].elements.push(newEl);
    setSlides(newSlides);
    setSelectedElementId(newEl.id);
    setVisibleElements(prev => [...prev, newEl.id]);
  };

  const updateElement = (updatedEl) => {
    const newSlides = [...slides];
    const idx = newSlides[currentSlide].elements.findIndex((el) => el.id === updatedEl.id);
    if (idx !== -1) {
      newSlides[currentSlide].elements[idx] = updatedEl;
      setSlides(newSlides);
    }
  };

  const bringLayer = (id, dir) => {
    const newSlides = [...slides];
    const elements = newSlides[currentSlide].elements;
    const idx = elements.findIndex(el => el.id === id);
    if (idx === -1) return;
    if (dir === 'forward' && idx < elements.length - 1) {
      [elements[idx], elements[idx + 1]] = [elements[idx + 1], elements[idx]];
    } else if (dir === 'backward' && idx > 0) {
      [elements[idx], elements[idx - 1]] = [elements[idx - 1], elements[idx]];
    }
    newSlides[currentSlide].elements = elements;
    setSlides(newSlides);
  };

  const toggleLock = (id) => {
    const newSlides = [...slides];
    const elements = newSlides[currentSlide].elements;
    const idx = elements.findIndex(el => el.id === id);
    if (idx !== -1) {
      elements[idx].locked = !elements[idx].locked;
      setSlides(newSlides);
    }
  };

  const deleteElement = (id) => {
    const newSlides = [...slides];
    newSlides[currentSlide].elements = newSlides[currentSlide].elements.filter(el => el.id !== id);
    setSlides(newSlides);
    setSelectedElementId(null);
    setVisibleElements(prev => prev.filter(elId => elId !== id));
  };

  return (
    <Box sx={{ display: 'flex', height: '100vh', background: '#f5f5f5' }}>
      {/* Left Sidebar Drawer */}
      <Drawer
        variant="permanent"
        anchor="left"
        sx={{
          width: 160,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: 160,
            boxSizing: 'border-box',
            background: '#222',
            color: '#fff',
            p: 2,
          },
        }}
      >
        <Box sx={{ mt: 2 }}>
          <Typography variant="h6" sx={{ mb: 2, textAlign: 'center', color: '#fff' }}>
            Slides
          </Typography>
          
          {/* Animation Controls */}
          <Box sx={{ mb: 3, p: 1, border: '1px solid #444', borderRadius: 1 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={isAutoAnimating}
                  onChange={(e) => setIsAutoAnimating(e.target.checked)}
                  size="small"
                />
              }
              label={<Typography variant="caption">Auto Build</Typography>}
              sx={{ color: '#fff', mb: 1 }}
            />
            
            <Button
              variant="contained"
              size="small"
              startIcon={isPlaying ? <PauseIcon /> : <PlayIcon />}
              onClick={() => setIsAutoAnimating(true)}
              disabled={isPlaying}
              sx={{ width: '100%', mb: 1 }}
            >
              {isPlaying ? 'Building...' : 'Build Slide'}
            </Button>
            
            <Button
              variant="outlined"
              size="small"
              onClick={playAllSlides}
              disabled={isPlaying}
              sx={{ width: '100%', color: '#fff', borderColor: '#fff' }}
            >
              Play All
            </Button>
          </Box>

          {slides.map((slide, idx) => (
            <Box key={slide.id}>
              <SlideThumbnail
                slide={slide}
                selected={currentSlide === idx}
                onClick={() => setCurrentSlide(idx)}
                isAnimating={isPlaying && currentSlide === idx}
              />
              <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mb: 1 }}>
                <Tooltip title="Move Up"><span><IconButton size="small" disabled={idx === 0} onClick={() => moveSlide(idx, 'up')}><ArrowUpwardIcon sx={{ color: '#fff' }} /></IconButton></span></Tooltip>
                <Tooltip title="Move Down"><span><IconButton size="small" disabled={idx === slides.length - 1} onClick={() => moveSlide(idx, 'down')}><ArrowDownwardIcon sx={{ color: '#fff' }} /></IconButton></span></Tooltip>
                <Tooltip title="Delete"><span><IconButton size="small" disabled={slides.length === 1} onClick={() => deleteSlide(idx)}><DeleteIcon sx={{ color: '#fff' }} /></IconButton></span></Tooltip>
              </Box>
              <Divider sx={{ bgcolor: '#444', my: 1 }} />
            </Box>
          ))}
          <Fab color="primary" size="small" sx={{ mt: 2, mx: 'auto', display: 'block' }} onClick={addSlide}>
            <AddIcon />
          </Fab>
        </Box>
      </Drawer>

      {/* Main Editing Area */}
      <Box sx={{ flexGrow: 1, p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Button variant="contained" startIcon={<TextIcon />} onClick={addTextElement}>
            Add Text
          </Button>
          <Button 
  variant="contained" 
  startIcon={<DownloadIcon />} 
  onClick={generatePowerPoint}
  color="success"
>
  Export PPTX
</Button>
          <Button variant="contained" startIcon={<ImageIcon />} onClick={addImageElement}>
            Add Image
          </Button>
          <Button variant="contained" startIcon={<ShapeIcon />} onClick={() => addShapeElement('circle')}>
            Add Circle
          </Button>
          <Button variant="contained" startIcon={<ShapeIcon />} onClick={() => addShapeElement('square')}>
            Add Square
          </Button>
          <Button variant="contained" startIcon={<StarIcon />} onClick={() => addIconElement('star')}>
            Add Star Icon
          </Button>
          <Button variant="contained" startIcon={<InsertPhotoIcon />} onClick={() => addIconElement('photo')}>
            Add Photo Icon
          </Button>
        </Box>
        
        <SlideEditor
          slide={slides[currentSlide]}
          onUpdateElement={updateElement}
          selectedElementId={selectedElementId}
          setSelectedElementId={setSelectedElementId}
          visibleElements={visibleElements}
          isAnimating={isPlaying}
        />
        
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mt: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Chip 
            label={`Slide ${currentSlide + 1} of ${slides.length}`} 
            color={isAutoProgressing ? "primary" : "default"}
          />
          {isAutoProgressing && (
            <Chip 
              label="Auto-Playing" 
              color="success" 
              size="small"
            />
          )}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="caption">Animation Speed:</Typography>
            <Slider
              value={animationSpeed}
              min={10}
              max={2000}
              step={100}
              onChange={(_, v) => setAnimationSpeed(v)}
              valueLabelDisplay="auto"
              sx={{ width: 120 }}
              valueLabelFormat={(value) => `${value}ms`}
            />
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="caption">View Time:</Typography>
            <Slider
              value={slideViewTime}
              min={1000}
              max={5000}
              step={500}
              onChange={(_, v) => setSlideViewTime(v)}
              valueLabelDisplay="auto"
              sx={{ width: 120 }}
              valueLabelFormat={(value) => `${value / 1000}s`}
            />
          </Box>
        </Box>

        <AnimatePresence>
          <FloatingToolbar
            element={slides[currentSlide].elements.find(el => el.id === selectedElementId)}
            onUpdate={updateElement}
            onDelete={deleteElement}
            onLayer={(dir) => bringLayer(selectedElementId, dir)}
            onLock={toggleLock}
          />
        </AnimatePresence>

        <AnimatePresence>
          <PropertiesPanel
            element={slides[currentSlide].elements.find(el => el.id === selectedElementId)}
            onUpdate={updateElement}
          />
        </AnimatePresence>
      </Box>
    </Box>
  );
};

export default CreativeSlides;