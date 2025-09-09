import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ReactSortable } from "react-sortablejs";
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
  FormControlLabel,
} from "@mui/material";
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  ArrowUpward as ArrowUpwardIcon,
  ArrowDownward as ArrowDownwardIcon,
  Image as ImageIcon,
  TextFields as TextIcon,
  FormatShapes as ShapeIcon,
  PlayArrow as PlayIcon,
  Pause as PauseIcon,
} from "@mui/icons-material";
import InsertPhotoIcon from "@mui/icons-material/InsertPhoto";
import StarIcon from "@mui/icons-material/Star";
import CircleIcon from "@mui/icons-material/Circle";
import SquareIcon from "@mui/icons-material/Square";
import FormatBoldIcon from "@mui/icons-material/FormatBold";
import FormatItalicIcon from "@mui/icons-material/FormatItalic";
import FormatUnderlinedIcon from "@mui/icons-material/FormatUnderlined";
import FormatAlignLeftIcon from "@mui/icons-material/FormatAlignLeft";
import FormatAlignCenterIcon from "@mui/icons-material/FormatAlignCenter";
import FormatAlignRightIcon from "@mui/icons-material/FormatAlignRight";
import LayersIcon from "@mui/icons-material/Layers";
import LockIcon from "@mui/icons-material/Lock";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import Slider from "@mui/material/Slider";
import Input from "@mui/material/Input";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import PptxGenJS from "pptxgenjs";
import DownloadIcon from "@mui/icons-material/Download";
import BackHandIcon from "@mui/icons-material/BackHand";
import TitleIcon from "@mui/icons-material/Title";
import ShapeLineIcon from "@mui/icons-material/ShapeLine";
import InterestsIcon from "@mui/icons-material/Interests";
import AddPhotoAlternateOutlinedIcon from "@mui/icons-material/AddPhotoAlternateOutlined";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import KeyboardArrowDownOutlinedIcon from "@mui/icons-material/KeyboardArrowDownOutlined";
import CircleOutlinedIcon from "@mui/icons-material/CircleOutlined";
import CheckBoxOutlineBlankOutlinedIcon from "@mui/icons-material/CheckBoxOutlineBlankOutlined";
import StarBorderPurple500OutlinedIcon from "@mui/icons-material/StarBorderPurple500Outlined";

// Animation variants for different element types
const elementVariants = {
  text: {
    hidden: { opacity: 0, y: 20, scale: 0.8 },
    visible: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -20, scale: 0.8 },
  },
  image: {
    hidden: { opacity: 0, scale: 0, rotate: -10 },
    visible: { opacity: 1, scale: 1, rotate: 0 },
    exit: { opacity: 0, scale: 0, rotate: 10 },
  },
  shape: {
    hidden: { opacity: 0, scale: 0 },
    visible: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0 },
  },
  icon: {
    hidden: { opacity: 0, y: -30, rotate: -180 },
    visible: { opacity: 1, y: 0, rotate: 0 },
    exit: { opacity: 0, y: 30, rotate: 180 },
  },
};

const slideVariants = {
  hidden: { opacity: 0, x: 100 },
  visible: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -100 },
};

// Animated Element Component
const AnimatedElement = ({
  element,
  isVisible,
  delay = 0,
  onUpdateElement,
  selectedElementId,
  setSelectedElementId,
  editingId,
  setEditingId,
}) => {
  const handleMouseDown = (e, el) => {
    if (e.target.classList.contains("resize-handle")) return;
    const startX = e.clientX;
    const startY = e.clientY;
    const startEl = { ...el };
    const move = (ev) => {
      onUpdateElement({
        ...startEl,
        x: Math.max(0, startEl.x + (ev.clientX - startX)),
        y: Math.max(0, startEl.y + (ev.clientY - startY)),
      });
    };
    const up = () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
  };

  const handleResize = (e, el, direction) => {
    e.stopPropagation();
    const startX = e.clientX;
    const startY = e.clientY;
    const startEl = { ...el };
    const move = (ev) => {
      let width = startEl.width;
      let height = startEl.height;
      if (direction === "se") {
        width = Math.max(40, startEl.width + (ev.clientX - startX));
        height = Math.max(40, startEl.height + (ev.clientY - startY));
      }
      onUpdateElement({ ...startEl, width, height });
    };
    const up = () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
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
        damping: 15,
      }}
      style={{
        position: "absolute",
        left: element.x,
        top: element.y,
        width: element.width,
        height: element.height,
        border:
          selectedElementId === element.id
            ? "2px dashed #1976d2"
            : "1px solid transparent",
        backgroundColor: element.backgroundColor || "transparent",
        cursor: element.locked ? "not-allowed" : "move",
        zIndex: selectedElementId === element.id ? 10 : 1,
        boxShadow:
          selectedElementId === element.id ? "0 0 8px #1976d2" : "none",
      }}
      onMouseDown={
        element.locked ? undefined : (e) => handleMouseDown(e, element)
      }
      onClick={(e) => {
        e.stopPropagation();
        setSelectedElementId(element.id);
      }}
      onDoubleClick={() => {
        if (element.type === "text") setEditingId(element.id);
      }}
    >
      {element.type === "text" ? (
        editingId === element.id ? (
          <TextField
            value={element.content}
            onChange={(e) =>
              onUpdateElement({ ...element, content: e.target.value })
            }
            variant="standard"
            multiline
            fullWidth
            autoFocus
            onBlur={() => setEditingId(null)}
            sx={{
              width: "100%",
              height: "100%",
              fontSize: element.fontSize || 16,
              fontWeight: element.fontWeight || "normal",
              fontStyle: element.fontStyle || "normal",
              textAlign: element.textAlign || "left",
              textDecoration: element.textDecoration || "none",
              color: element.color || "#000",
              background: "transparent",
              fontFamily: element.fontFamily || "Arial",
            }}
          />
        ) : (
          <Box
            sx={{
              width: "100%",
              height: "100%",
              fontSize: element.fontSize || 16,
              fontWeight: element.fontWeight || "normal",
              fontStyle: element.fontStyle || "normal",
              textAlign: element.textAlign || "left",
              textDecoration: element.textDecoration || "none",
              color: element.color || "#000",
              background: "transparent",
              fontFamily: element.fontFamily || "Arial",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              px: 1,
              cursor: "text",
            }}
          >
            {element.content}
          </Box>
        )
      ) : element.type === "image" ? (
        <Box
          component="img"
          src={element.content}
          alt=""
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            borderRadius: element.borderRadius || 0,
          }}
        />
      ) : element.type === "icon" ? (
        element.icon === "star" ? (
          <StarIcon
            sx={{
              fontSize: element.width / 2,
              color: element.color || "#1976d2",
            }}
          />
        ) : element.icon === "photo" ? (
          <InsertPhotoIcon
            sx={{
              fontSize: element.width / 2,
              color: element.color || "#1976d2",
            }}
          />
        ) : null
      ) : element.type === "shape" ? (
        element.shape === "circle" ? (
          <CircleIcon
            sx={{
              fontSize: element.width / 2,
              color: element.color || element.backgroundColor || "#1976d2",
            }}
          />
        ) : element.shape === "square" ? (
          <SquareIcon
            sx={{
              fontSize: element.width / 2,
              color: element.color || element.backgroundColor || "#1976d2",
            }}
          />
        ) : element.shape === "star" ? (
          <StarIcon
            sx={{
              fontSize: element.width / 2,
              color: element.color || element.backgroundColor || "#f25c3a",
            }}
          />
        ) : null
      ) : null}

      {selectedElementId === element.id && !element.locked && (
        <Box
          className="resize-handle"
          sx={{
            position: "absolute",
            right: -8,
            bottom: -8,
            width: 16,
            height: 16,
            backgroundColor: "#1976d2",
            borderRadius: "50%",
            border: "2px solid #fff",
            cursor: "nwse-resize",
            zIndex: 20,
          }}
          onMouseDown={(e) => handleResize(e, element, "se")}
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
      cursor: "pointer",
      border: selected ? "2px solid #1976d2" : "1px solid #e0e0e0",
      background: slide.backgroundColor,
      width: 120,
      height: 70,
      position: "relative",
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      opacity: isAnimating && selected ? 0.7 : 1,
      transform: isAnimating && selected ? "scale(1.05)" : "scale(1)",
      transition: "all 0.3s ease",
    }}
    onClick={onClick}
  >
    <Typography
      variant="caption"
      sx={{ color: "#fff", position: "absolute", top: 4, left: 8 }}
    >
      {slide.title || `Slide ${slide.id}`}
    </Typography>
    {isAnimating && selected && (
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      >
        <PlayIcon sx={{ color: "#1976d2", fontSize: 24 }} />
      </motion.div>
    )}
  </Paper>
);

// Main slide editing area
const SlideEditor = ({
  slide,
  onUpdateElement,
  selectedElementId,
  setSelectedElementId,
  visibleElements,
  isAnimating,
}) => {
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
          position: "relative",
          overflow: "hidden",
          mx: "auto",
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
              position: "absolute",
              top: 10,
              right: 10,
              background: "rgba(0,0,0,0.7)",
              color: "white",
              padding: "8px 16px",
              borderRadius: "20px",
              fontSize: "14px",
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
        position: "absolute",
        top: toolbarTop,
        left: toolbarLeft,
        zIndex: 1000,
        background: "#fff",
        borderRadius: 8,
        boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        display: "flex",
        alignItems: "center",
        padding: 8,
        gap: 4,
        minWidth: 220,
      }}
    >
      {/* Font controls for text */}
      {element.type === "text" && (
        <>
          <IconButton
            onClick={() =>
              onUpdate({
                ...element,
                fontWeight: element.fontWeight === "bold" ? "normal" : "bold",
              })
            }
          >
            <FormatBoldIcon
              color={element.fontWeight === "bold" ? "primary" : "inherit"}
            />
          </IconButton>
          <IconButton
            onClick={() =>
              onUpdate({
                ...element,
                fontStyle: element.fontStyle === "italic" ? "normal" : "italic",
              })
            }
          >
            <FormatItalicIcon
              color={element.fontStyle === "italic" ? "primary" : "inherit"}
            />
          </IconButton>
          <IconButton
            onClick={() =>
              onUpdate({
                ...element,
                textDecoration:
                  element.textDecoration === "underline" ? "none" : "underline",
              })
            }
          >
            <FormatUnderlinedIcon
              color={
                element.textDecoration === "underline" ? "primary" : "inherit"
              }
            />
          </IconButton>
          <IconButton
            onClick={() => onUpdate({ ...element, textAlign: "left" })}
          >
            <FormatAlignLeftIcon
              color={element.textAlign === "left" ? "primary" : "inherit"}
            />
          </IconButton>
          <IconButton
            onClick={() => onUpdate({ ...element, textAlign: "center" })}
          >
            <FormatAlignCenterIcon
              color={element.textAlign === "center" ? "primary" : "inherit"}
            />
          </IconButton>
          <IconButton
            onClick={() => onUpdate({ ...element, textAlign: "right" })}
          >
            <FormatAlignRightIcon
              color={element.textAlign === "right" ? "primary" : "inherit"}
            />
          </IconButton>
        </>
      )}
      {/* Layer controls */}
      <IconButton onClick={() => onLayer("forward")}>
        <LayersIcon />
      </IconButton>
      <IconButton onClick={() => onLayer("backward")}>
        <LayersIcon sx={{ transform: "rotate(180deg)" }} />
      </IconButton>
      {/* Lock/unlock */}
      <IconButton onClick={() => onLock(element.id)}>
        {element.locked ? <LockIcon color="primary" /> : <LockOpenIcon />}
      </IconButton>
      {/* Delete */}
      <IconButton onClick={() => onDelete(element.id)}>
        <DeleteIcon color="error" />
      </IconButton>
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
      <Paper
        elevation={3}
        sx={{
          width: 280,
          p: 2,
          position: "absolute",
          right: 24,
          top: 80,
          zIndex: 1000,
        }}
      >
        <Typography variant="h6" gutterBottom>
          Properties
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <Input
            type="text"
            value={element.content || ""}
            onChange={(e) => onUpdate({ ...element, content: e.target.value })}
            placeholder="Text/Label"
            disabled={element.type !== "text"}
          />
          <Box sx={{ display: "flex", gap: 1 }}>
            <Input
              type="number"
              value={element.x}
              onChange={(e) =>
                onUpdate({ ...element, x: parseInt(e.target.value) })
              }
              placeholder="X"
              sx={{ width: 80 }}
            />
            <Input
              type="number"
              value={element.y}
              onChange={(e) =>
                onUpdate({ ...element, y: parseInt(e.target.value) })
              }
              placeholder="Y"
              sx={{ width: 80 }}
            />
          </Box>
          <Box sx={{ display: "flex", gap: 1 }}>
            <Input
              type="number"
              value={element.width}
              onChange={(e) =>
                onUpdate({ ...element, width: parseInt(e.target.value) })
              }
              placeholder="Width"
              sx={{ width: 80 }}
            />
            <Input
              type="number"
              value={element.height}
              onChange={(e) =>
                onUpdate({ ...element, height: parseInt(e.target.value) })
              }
              placeholder="Height"
              sx={{ width: 80 }}
            />
          </Box>
          {element.type === "text" && (
            <>
              <Select
                value={element.fontFamily || "Arial"}
                onChange={(e) =>
                  onUpdate({ ...element, fontFamily: e.target.value })
                }
                sx={{ width: "100%" }}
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
                sx={{ width: "100%" }}
              />
              <Input
                type="color"
                value={element.color || "#000000"}
                onChange={(e) =>
                  onUpdate({ ...element, color: e.target.value })
                }
                sx={{ width: "100%" }}
              />
            </>
          )}
          {element.type === "shape" && (
            <Input
              type="color"
              value={element.backgroundColor || "#f25c3a"}
              onChange={(e) =>
                onUpdate({ ...element, backgroundColor: e.target.value })
              }
              sx={{ width: "100%" }}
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
  backgroundColor: '#001F54',
  textColor: '#ffffff',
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
      color: '#ffffff',
      fontFamily: 'Poppins, Arial',
    },
    {
      id: 'subtitle',
      type: 'text',
      content: 'Skill Spark',
      x: 85,
      y: 190,
      width: 300,
      height: 40,
      fontSize: 30,
      color: '#E63946',
      fontFamily: 'Poppins, Arial',
    },
    {
      id: 'date',
      type: 'text',
      content: '2025/08/05',
      x: 90,
      y: 250,
      width: 300,
      height: 32,
      fontSize: 20,
      color: '#ffffff',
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
      backgroundColor: '#ffffff',
    },
    {
      id: 'circle2',
      type: 'shape',
      shape: 'circle',
      x: 700,
      y: 350,
      width: 60,
      height: 60,
      backgroundColor: '#E63946',
    },
    {
      id: 'dot1',
      type: 'shape',
      shape: 'circle',
      x: 120,
      y: 40,
      width: 12,
      height: 12,
      backgroundColor: '#ffffff',
    },
    {
      id: 'dot2',
      type: 'shape',
      shape: 'circle',
      x: 760,
      y: 60,
      width: 12,
      height: 12,
      backgroundColor: '#E63946',
    },
    {
      id: 'dot3',
      type: 'shape',
      shape: 'circle',
      x: 760,
      y: 400,
      width: 12,
      height: 12,
      backgroundColor: '#ffffff',
    }
  ],
},

// {
//   id: 1,
//   title: 'Global Makeup Industry Insights',
//   subtitle: 'Kimi AI',
//   date: '2025/08/05',
//   backgroundColor: '#001F54',
//   textColor: '#001F54',
//   elements: [
//     {
//       id: 'title',
//       type: 'text',
//       content: 'Global Makeup Industry Insights',
//       x: 80,
//       y: 80,
//       width: 600,
//       height: 70,
//       fontSize: 48,
//       fontWeight: 'bold',
//       color: '#001F54',
//       fontFamily: 'Poppins, Arial',
//     },
//     {
//       id: 'subtitle',
//       type: 'text',
//       content: 'Skill Spark',
//       x: 85,
//       y: 190,
//       width: 300,
//       height: 40,
//       fontSize: 30,
//       color: '#E63946',
//       fontFamily: 'Poppins, Arial',
//     },
//     {
//       id: 'date',
//       type: 'text',
//       content: '2025/08/05',
//       x: 90,
//       y: 250,
//       width: 300,
//       height: 32,
//       fontSize: 20,
//       color: '#001F54',
//       fontFamily: 'Poppins, Arial',
//     },
//     {
//       id: 'circle1',
//       type: 'shape',
//       shape: 'circle',
//       x: 40,
//       y: 60,
//       width: 40,
//       height: 40,
//       backgroundColor: '#001F54',
//     },
//     {
//       id: 'circle2',
//       type: 'shape',
//       shape: 'circle',
//       x: 700,
//       y: 350,
//       width: 60,
//       height: 60,
//       backgroundColor: '#E63946',
//     },
//     {
//       id: 'dot1',
//       type: 'shape',
//       shape: 'circle',
//       x: 120,
//       y: 40,
//       width: 12,
//       height: 12,
//       backgroundColor: '#001F54',
//     },
//     {
//       id: 'dot2',
//       type: 'shape',
//       shape: 'circle',
//       x: 760,
//       y: 60,
//       width: 12,
//       height: 12,
//       backgroundColor: '#E63946',
//     },
//     {
//       id: 'dot3',
//       type: 'shape',
//       shape: 'circle',
//       x: 760,
//       y: 400,
//       width: 12,
//       height: 12,
//       backgroundColor: '#001F54',
//     }
//   ],
// },
// {
//   id: 11,
//   title: 'Kickoff Checklist',
//   backgroundColor: '#ffffff',
//   textColor: '#001F54',
//   elements: [
//     // Main Title
//     {
//       id: 'main-title',
//       type: 'text',
//       content: 'Kickoff Checklist',
//       x: 60,
//       y: 42,
//       width: 800,
//       height: 80,
//       fontSize: 56,
//       fontWeight: 'bold',
//       color: '#001F54',
//       fontFamily: 'Poppins, Arial',
//     },

//     // Title underline bar
//     {
//       id: 'title-bar',
//       type: 'shape',
//       shape: 'rectangle',
//       x: 60,
//       y: 120,
//       width: 280,
//       height: 6,
//       backgroundColor: '#E63946',
//     },

//     // Checklist 1 Box
//     {
//       id: 'check1-box',
//       type: 'shape',
//       shape: 'square',
//       x: 67,
//       y: 180,
//       width: 700,
//       height: 120,
//       backgroundColor: '#f7f9fc',
//       borderColor: '#001F54',
//       borderWidth: 2,
//       borderRadius: 12,
//     },
//     {
//       id: 'check1-title',
//       type: 'text',
//       content: 'Stakeholder Buy-In',
//       x: 84,
//       y: 185,
//       width: 400,
//       height: 40,
//       fontSize: 32,
//       fontWeight: 'bold',
//       color: '#E63946',
//       fontFamily: 'Poppins, Arial',
//     },
//     {
//       id: 'check1-desc',
//       type: 'text',
//       content: 'Secure buy-in from all stakeholders to ensure smooth project execution and alignment with business goals.',
//       x: 84,
//       y: 225,
//       width: 650,
//       height: 60,
//       fontSize: 22,
//       color: '#001F54',
//       fontFamily: 'Arial',
//     },

//     // Checklist 2 Box
//     {
//       id: 'check2-box',
//       type: 'shape',
//       shape: 'square',
//       x: 67,
//       y: 320,
//       width: 700,
//       height: 120,
//       backgroundColor: '#f7f9fc',
//       borderColor: '#001F54',
//       borderWidth: 2,
//       borderRadius: 12,
//     },
//     {
//       id: 'check2-title',
//       type: 'text',
//       content: 'Finalize Feature List',
//       x: 84,
//       y: 325,
//       width: 400,
//       height: 40,
//       fontSize: 32,
//       fontWeight: 'bold',
//       color: '#E63946',
//       fontFamily: 'Poppins, Arial',
//     },
//     {
//       id: 'check2-desc',
//       type: 'text',
//       content: 'Finalize the feature list based on stakeholder requirements and market needs to deliver a robust solution.',
//       x: 84,
//       y: 365,
//       width: 650,
//       height: 60,
//       fontSize: 22,
//       color: '#001F54',
//       fontFamily: 'Arial',
//     },

//     // Decorative shapes
//     {
//       id: 'dot1',
//       type: 'shape',
//       shape: 'circle',
//       x: 800,
//       y: 60,
//       width: 14,
//       height: 14,
//       backgroundColor: '#001F54',
//     },
//     {
//       id: 'dot2',
//       type: 'shape',
//       shape: 'circle',
//       x: 820,
//       y: 90,
//       width: 10,
//       height: 10,
//       backgroundColor: '#E63946',
//     }
//   ],
// },
{
  id: 11,
  title: 'Kickoff Checklist',
  backgroundColor: '#001F54',
  textColor: '#ffffff',
  elements: [
    // Main Title
    {
      id: 'main-title',
      type: 'text',
      content: 'Kickoff Checklist',
      x: 60,
      y: 42,
      width: 800,
      height: 80,
      fontSize: 56,
      fontWeight: 'bold',
      color: '#ffffff',
      fontFamily: 'Poppins, Arial',
    },

    // Title underline bar
    {
      id: 'title-bar',
      type: 'shape',
      shape: 'rectangle',
      x: 60,
      y: 120,
      width: 280,
      height: 6,
      backgroundColor: '#E63946',
    },

    // Checklist 1 Box
    {
      id: 'check1-box',
      type: 'shape',
      shape: 'square',
      x: 67,
      y: 180,
      width: 700,
      height: 120,
      backgroundColor: 'rgba(255,255,255,0.1)',
      borderColor: '#ffffff',
      borderWidth: 2,
      borderRadius: 12,
    },
    {
      id: 'check1-title',
      type: 'text',
      content: 'Stakeholder Buy-In',
      x: 84,
      y: 185,
      width: 400,
      height: 40,
      fontSize: 32,
      fontWeight: 'bold',
      color: '#E63946',
      fontFamily: 'Poppins, Arial',
    },
    {
      id: 'check1-desc',
      type: 'text',
      content: 'Secure buy-in from all stakeholders to ensure smooth project execution and alignment with business goals.',
      x: 84,
      y: 225,
      width: 650,
      height: 60,
      fontSize: 22,
      color: '#ffffff',
      fontFamily: 'Arial',
    },

    // Checklist 2 Box
    {
      id: 'check2-box',
      type: 'shape',
      shape: 'square',
      x: 67,
      y: 320,
      width: 700,
      height: 120,
      backgroundColor: 'rgba(255,255,255,0.1)',
      borderColor: '#ffffff',
      borderWidth: 2,
      borderRadius: 12,
    },
    {
      id: 'check2-title',
      type: 'text',
      content: 'Finalize Feature List',
      x: 84,
      y: 325,
      width: 400,
      height: 40,
      fontSize: 32,
      fontWeight: 'bold',
      color: '#E63946',
      fontFamily: 'Poppins, Arial',
    },
    {
      id: 'check2-desc',
      type: 'text',
      content: 'Finalize the feature list based on stakeholder requirements and market needs to deliver a robust solution.',
      x: 84,
      y: 365,
      width: 650,
      height: 60,
      fontSize: 22,
      color: '#ffffff',
      fontFamily: 'Arial',
    },

    // Decorative shapes
    {
      id: 'dot1',
      type: 'shape',
      shape: 'circle',
      x: 800,
      y: 60,
      width: 14,
      height: 14,
      backgroundColor: '#ffffff',
    },
    {
      id: 'dot2',
      type: 'shape',
      shape: 'circle',
      x: 820,
      y: 90,
      width: 10,
      height: 10,
      backgroundColor: '#E63946',
    }
  ],
},
{
  id: 10,
  title: 'Team & Budget Snapshot',
  backgroundColor: '#001F54',
  textColor: '#ffffff',
  elements: [
    // Quotation Mark
    {
      id: 'quote',
      type: 'text',
      content: '“ ...',
      x: 45,
      y: 12,
      width: 200,
      height: 60,
      fontSize: 48,
      fontWeight: 'bold',
      color: '#E63946',
      fontFamily: 'Poppins, Arial',
    },

    // Main Title
    {
      id: 'main-title',
      type: 'text',
      content: 'Team & Budget Snapshot',
      x: 46,
      y: 89,
      width: 900,
      height: 80,
      fontSize: 56,
      fontWeight: 'bold',
      color: '#ffffff',
      fontFamily: 'Poppins, Arial',
    },

    // Skilled Team Box
    {
      id: 'skilled-team-box',
      type: 'shape',
      shape: 'square',
      x: 50,
      y: 198,
      width: 700,
      height: 100,
      backgroundColor: 'rgba(255,255,255,0.1)',
      borderColor: '#ffffff',
      borderWidth: 2,
      borderRadius: 12,
    },
    {
      id: 'skilled-team-title',
      type: 'text',
      content: 'Skilled Team',
      x: 56,
      y: 203,
      width: 400,
      height: 40,
      fontSize: 32,
      fontWeight: 'bold',
      color: '#E63946',
      fontFamily: 'Poppins, Arial',
    },
    {
      id: 'skilled-team-desc',
      type: 'text',
      content: 'The project requires a skilled team including full-stack developers, a UI designer, QA, and DevOps to ensure success.',
      x: 55,
      y: 246,
      width: 700,
      height: 40,
      fontSize: 22,
      color: '#ffffff',
      fontFamily: 'Arial',
    },

    // Cost-Efficient Budget Box
    {
      id: 'budget-box',
      type: 'shape',
      shape: 'square',
      x: 51,
      y: 329,
      width: 700,
      height: 100,
      backgroundColor: 'rgba(255,255,255,0.1)',
      borderColor: '#ffffff',
      borderWidth: 2,
      borderRadius: 12,
    },
    {
      id: 'budget-title',
      type: 'text',
      content: 'Cost-Efficient Budget',
      x: 63,
      y: 334,
      width: 400,
      height: 40,
      fontSize: 32,
      fontWeight: 'bold',
      color: '#E63946',
      fontFamily: 'Poppins, Arial',
    },
    {
      id: 'budget-desc',
      type: 'text',
      content: 'With an initial investment of $25k, the project aims to achieve ROI within eight months through cost savings and increased efficiency.',
      x: 67,
      y: 376,
      width: 700,
      height: 40,
      fontSize: 22,
      color: '#ffffff',
      fontFamily: 'Arial',
    },

    // Decorative dots
    {
      id: 'dot1',
      type: 'shape',
      shape: 'circle',
      x: 800,
      y: 60,
      width: 14,
      height: 14,
      backgroundColor: '#ffffff',
    },
    {
      id: 'dot2',
      type: 'shape',
      shape: 'circle',
      x: 830,
      y: 95,
      width: 10,
      height: 10,
      backgroundColor: '#E63946',
    }
  ],
},
{
  id: 9,
  title: 'Customer Self-Service Portal',
  backgroundColor: '#001F54', // Navy Blue Background
  textColor: '#ffffff',
  elements: [
    // Main Title
    {
      id: 'main-title',
      type: 'text',
      content: 'Customer Self-Service Portal',
      x: 50,
      y: 60,
      width: 720,
      height: 90,
      fontSize: 52,
      fontWeight: 'bold',
      color: '#ffffff',
      fontFamily: 'Poppins, Arial',
      textAlign: 'left',
    },

    // Red underline bar under title
    {
      id: 'title-bar',
      type: 'shape',
      shape: 'rectangle',
      x: 50,
      y: 135,
      width: 350,
      height: 6,
      backgroundColor: '#E63946',
    },

    // User-Friendly Interface Box
    {
      id: 'ufi-box',
      type: 'shape',
      shape: 'rectangle',
      x: 40,
      y: 180,
      width: 760,
      height: 120,
      backgroundColor: '#ffffff',
      borderColor: '#E63946',
      borderWidth: 3,
      borderRadius: 16,
      shadow: true,
    },
    {
      id: 'ufi-title',
      type: 'text',
      content: 'User-Friendly Interface',
      x: 60,
      y: 190,
      width: 400,
      height: 40,
      fontSize: 28,
      fontWeight: 'bold',
      color: '#001F54',
      fontFamily: 'Poppins, Arial',
    },
    {
      id: 'ufi-desc',
      type: 'text',
      content: 'The portal offers a user-friendly interface for customers to register, book refills, and view their subsidy status easily.',
      x: 60,
      y: 230,
      width: 700,
      height: 60,
      fontSize: 20,
      color: '#333333',
      fontFamily: 'Arial',
    },

    // Comprehensive Features Box
    {
      id: 'cf-box',
      type: 'shape',
      shape: 'rectangle',
      x: 40,
      y: 330,
      width: 760,
      height: 120,
      backgroundColor: '#ffffff',
      borderColor: '#001F54',
      borderWidth: 3,
      borderRadius: 16,
      shadow: true,
    },
    {
      id: 'cf-title',
      type: 'text',
      content: 'Comprehensive Features',
      x: 60,
      y: 340,
      width: 400,
      height: 40,
      fontSize: 28,
      fontWeight: 'bold',
      color: '#E63946',
      fontFamily: 'Poppins, Arial',
    },
    {
      id: 'cf-desc',
      type: 'text',
      content: 'Customers can choose delivery slots, pay online, download invoices, and track their order history, all within the portal.',
      x: 60,
      y: 380,
      width: 700,
      height: 60,
      fontSize: 20,
      color: '#333333',
      fontFamily: 'Arial',
    },

    // Decorative red & white circles
    {
      id: 'circle-deco1',
      type: 'shape',
      shape: 'circle',
      x: 820,
      y: 70,
      width: 18,
      height: 18,
      backgroundColor: '#ffffff',
    },
    {
      id: 'circle-deco2',
      type: 'shape',
      shape: 'circle',
      x: 850,
      y: 100,
      width: 14,
      height: 14,
      backgroundColor: '#E63946',
    },
    {
      id: 'circle-deco3',
      type: 'shape',
      shape: 'circle',
      x: 820,
      y: 420,
      width: 12,
      height: 12,
      backgroundColor: '#ffffff',
    }
  ],
},
{
  id: 8,
  title: 'Nepal Gas Case Study',
  backgroundColor: '#001F54', // Navy Blue background
  textColor: '#ffffff',
  elements: [
    // Main Title
    {
      id: 'main-title',
      type: 'text',
      content: 'Nepal Gas Case Study',
      x: 45,
      y: 33,
      width: 800,
      height: 80,
      fontSize: 54,
      fontWeight: 'bold',
      color: '#ffffff',
      fontFamily: 'Poppins, Arial',
    },

    // Row 1
    {
      id: 'row1-bg',
      type: 'shape',
      shape: 'square',
      x: 40,
      y: 140,
      width: 716,
      height: 80,
      backgroundColor: '#ffffff',
      borderRadius: 40,
    },
    {
      id: 'row1-num',
      type: 'shape',
      shape: 'circle',
      x: 60,
      y: 150,
      width: 60,
      height: 60,
      backgroundColor: '#E63946',
    },
    {
      id: 'row1-num-text',
      type: 'text',
      content: '01',
      x: 75,
      y: 165,
      width: 40,
      height: 40,
      fontSize: 28,
      fontWeight: 'bold',
      color: '#ffffff',
      fontFamily: 'Poppins, Arial',
      textAlign: 'center',
    },
    {
      id: 'row1-title',
      type: 'text',
      content: 'Significant Improvements',
      x: 128,
      y: 140,
      width: 340,
      height: 40,
      fontSize: 24,
      fontWeight: 'bold',
      color: '#001F54',
      fontFamily: 'Poppins, Arial',
    },
    {
      id: 'row1-desc',
      type: 'text',
      content: 'Nepal Gas saw booking time reduced from 10 minutes to 30 seconds, increasing online payments to 70% and reducing complaints by 45%.',
      x: 131,
      y: 172,
      width: 588,
      height: 40,
      fontSize: 16,
      color: '#001F54',
      fontFamily: 'Arial',
    },

    // Row 2
    {
      id: 'row2-bg',
      type: 'shape',
      shape: 'square',
      x: 40,
      y: 250,
      width: 716,
      height: 80,
      backgroundColor: '#ffffff',
      borderRadius: 40,
    },
    {
      id: 'row2-num',
      type: 'shape',
      shape: 'circle',
      x: 60,
      y: 260,
      width: 60,
      height: 60,
      backgroundColor: '#E63946',
    },
    {
      id: 'row2-num-text',
      type: 'text',
      content: '02',
      x: 75,
      y: 275,
      width: 40,
      height: 40,
      fontSize: 28,
      fontWeight: 'bold',
      color: '#ffffff',
      fontFamily: 'Poppins, Arial',
      textAlign: 'center',
    },
    {
      id: 'row2-title',
      type: 'text',
      content: 'Accurate Demand Forecasting',
      x: 137,
      y: 250,
      width: 367,
      height: 40,
      fontSize: 24,
      fontWeight: 'bold',
      color: '#001F54',
      fontFamily: 'Poppins, Arial',
    },
    {
      id: 'row2-desc',
      type: 'text',
      content: 'The web app enabled accurate demand forecasting, helping the agency manage inventory effectively during festivals.',
      x: 138,
      y: 288,
      width: 636,
      height: 40,
      fontSize: 16,
      color: '#001F54',
      fontFamily: 'Arial',
    },

    // Row 3
    {
      id: 'row3-bg',
      type: 'shape',
      shape: 'square',
      x: 40,
      y: 360,
      width: 716,
      height: 80,
      backgroundColor: '#ffffff',
      borderRadius: 40,
    },
    {
      id: 'row3-num',
      type: 'shape',
      shape: 'circle',
      x: 60,
      y: 370,
      width: 60,
      height: 60,
      backgroundColor: '#E63946',
    },
    {
      id: 'row3-num-text',
      type: 'text',
      content: '03',
      x: 75,
      y: 385,
      width: 40,
      height: 40,
      fontSize: 28,
      fontWeight: 'bold',
      color: '#ffffff',
      fontFamily: 'Poppins, Arial',
      textAlign: 'center',
    },
    {
      id: 'row3-title',
      type: 'text',
      content: 'Customer Satisfaction',
      x: 136,
      y: 364,
      width: 340,
      height: 40,
      fontSize: 24,
      fontWeight: 'bold',
      color: '#001F54',
      fontFamily: 'Poppins, Arial',
    },
    {
      id: 'row3-desc',
      type: 'text',
      content: 'Improved transparency and real-time tracking significantly enhanced customer satisfaction and loyalty.',
      x: 135,
      y: 397,
      width: 634,
      height: 40,
      fontSize: 16,
      color: '#001F54',
      fontFamily: 'Arial',
    },
  ],
},
{
  id: 7,
  title: 'Digital Shift Benefits',
  backgroundColor: '#001F54', // Navy blue background
  textColor: '#ffffff',
  elements: [
    // Main Title
    {
      id: 'main-title',
      type: 'text',
      content: 'Digital Shift Benefits',
      x: 26,
      y: 20,
      width: 800,
      height: 80,
      fontSize: 56,
      fontWeight: 'bold',
      color: '#ffffff',
      fontFamily: 'Poppins, Arial',
    },

    // Card 1
    {
      id: 'card1-bg',
      type: 'shape',
      shape: 'square',
      x: 60,
      y: 140,
      width: 200,
      height: 300,
      backgroundColor: '#ffffff',
    },
    {
      id: 'card1-num',
      type: 'text',
      content: '01',
      x: 126,
      y: 144,
      width: 80,
      height: 50,
      fontSize: 48,
      fontWeight: 'bold',
      color: '#E63946',
      fontFamily: 'Poppins, Arial',
      textAlign: 'center',
    },
    {
      id: 'card1-title',
      type: 'text',
      content: 'Self-Service Booking',
      x: 35,
      y: 203,
      width: 240,
      height: 40,
      fontSize: 28,
      fontWeight: 'bold',
      color: '#001F54',
      fontFamily: 'Poppins, Arial',
      textAlign: 'center',
    },
    {
      id: 'card1-desc',
      type: 'text',
      content: 'A web application allows customers to book refills 24/7, reducing the workload on call centers and improving customer convenience.',
      x: 73,
      y: 289,
      width: 169,
      height: 103,
      fontSize: 18,
      color: '#001F54',
      fontFamily: 'Arial',
      textAlign: 'left',
    },

    // Card 2
    {
      id: 'card2-bg',
      type: 'shape',
      shape: 'square',
      x: 306,
      y: 138,
      width: 200,
      height: 300,
      backgroundColor: '#ffffff',
    },
    {
      id: 'card2-num',
      type: 'text',
      content: '02',
      x: 378,
      y: 143,
      width: 80,
      height: 50,
      fontSize: 48,
      fontWeight: 'bold',
      color: '#E63946',
      fontFamily: 'Poppins, Arial',
      textAlign: 'center',
    },
    {
      id: 'card2-title',
      type: 'text',
      content: 'Real-Time Tracking',
      x: 281,
      y: 206,
      width: 240,
      height: 40,
      fontSize: 28,
      fontWeight: 'bold',
      color: '#001F54',
      fontFamily: 'Poppins, Arial',
      textAlign: 'center',
    },
    {
      id: 'card2-desc',
      type: 'text',
      content: 'Real-time cylinder tracking ensures transparency and timely delivery, enhancing customer trust and satisfaction.',
      x: 333,
      y: 273,
      width: 146,
      height: 127,
      fontSize: 18,
      color: '#001F54',
      fontFamily: 'Arial',
      textAlign: 'left',
    },

    // Card 3
    {
      id: 'card3-bg',
      type: 'shape',
      shape: 'square',
      x: 553,
      y: 134,
      width: 200,
      height: 300,
      backgroundColor: '#ffffff',
    },
    {
      id: 'card3-num',
      type: 'text',
      content: '03',
      x: 620,
      y: 141,
      width: 80,
      height: 50,
      fontSize: 48,
      fontWeight: 'bold',
      color: '#E63946',
      fontFamily: 'Poppins, Arial',
      textAlign: 'center',
    },
    {
      id: 'card3-title',
      type: 'text',
      content: 'Cost Reduction',
      x: 551,
      y: 200,
      width: 193,
      height: 42,
      fontSize: 28,
      fontWeight: 'bold',
      color: '#001F54',
      fontFamily: 'Poppins, Arial',
      textAlign: 'center',
    },
    {
      id: 'card3-desc',
      type: 'text',
      content: 'Automated processes and digital payments reduce operational costs by up to 30%, making the business more efficient.',
      x: 580,
      y: 276,
      width: 168,
      height: 120,
      fontSize: 18,
      color: '#001F54',
      fontFamily: 'Arial',
      textAlign: 'left',
    },
  ],
},
{
  id: 4,
  title: 'Pain Points of Manual Booking',
  backgroundColor: '#001F54', // navy blue background
  textColor: '#ffffff',
  elements: [
    {
      id: 'main-title',
      type: 'text',
      content: 'Pain Points of Manual Booking',
      x: 48,
      y: 40,
      width: 800,
      height: 60,
      fontSize: 44,
      fontWeight: 'bold',
      color: '#ffffff', // white title
      fontFamily: 'Poppins, Arial',
      textAlign: 'center',
    },
    {
      id: 'left-desc',
      type: 'text',
      content: 'Manual booking systems often result in missed orders due to human error, leading to lost revenue and dissatisfied customers.',
      x: 48,
      y: 124,
      width: 340,
      height: 60,
      fontSize: 18,
      color: '#ffffff', // white text
      fontFamily: 'Arial',
      textAlign: 'left',
    },
    {
      id: 'missed-orders-label',
      type: 'text',
      content: 'Missed Orders',
      x: 54,
      y: 216,
      width: 220,
      height: 40,
      fontSize: 24,
      fontWeight: 'bold',
      color: '#ffffff',
      backgroundColor: '#E63946', // red label
      fontFamily: 'Poppins, Arial',
      textAlign: 'center',
    },
    {
      id: 'missed-orders-num',
      type: 'text',
      content: '01',
      x: 278,
      y: 215,
      width: 60,
      height: 40,
      fontSize: 32,
      fontWeight: 'bold',
      color: '#E63946', // red number
      backgroundColor: '#ffffff', // white background
      fontFamily: 'Poppins, Arial',
      textAlign: 'center',
      borderRadius: 20,
    },
    {
      id: 'double-bookings-label',
      type: 'text',
      content: 'Double Bookings',
      x: 53,
      y: 261,
      width: 220,
      height: 40,
      fontSize: 24,
      fontWeight: 'bold',
      color: '#ffffff',
      backgroundColor: '#E63946', // red label
      fontFamily: 'Poppins, Arial',
      textAlign: 'center',
    },
    {
      id: 'double-bookings-num',
      type: 'text',
      content: '02',
      x: 276,
      y: 261,
      width: 60,
      height: 40,
      fontSize: 32,
      fontWeight: 'bold',
      color: '#E63946',
      backgroundColor: '#ffffff',
      fontFamily: 'Poppins, Arial',
      textAlign: 'center',
      borderRadius: 20,
    },
    {
      id: 'double-bookings-desc',
      type: 'text',
      content: 'Double bookings are common with manual ledgers, causing confusion and delays in delivery schedules.',
      x: 41,
      y: 314,
      width: 340,
      height: 60,
      fontSize: 18,
      color: '#ffffff',
      fontFamily: 'Arial',
      textAlign: 'left',
    },
    {
      id: 'right-desc',
      type: 'text',
      content: 'Lack of real-time tracking makes it difficult to monitor delivery status, leading to poor customer satisfaction.',
      x: 421,
      y: 113,
      width: 340,
      height: 60,
      fontSize: 18,
      color: '#ffffff',
      fontFamily: 'Arial',
      textAlign: 'left',
    },
    {
      id: 'delayed-tracking-label',
      type: 'text',
      content: 'Delayed Tracking',
      x: 428,
      y: 214,
      width: 220,
      height: 40,
      fontSize: 24,
      fontWeight: 'bold',
      color: '#ffffff',
      backgroundColor: '#E63946',
      fontFamily: 'Poppins, Arial',
      textAlign: 'center',
    },
    {
      id: 'delayed-tracking-num',
      type: 'text',
      content: '03',
      x: 370,
      y: 215,
      width: 60,
      height: 40,
      fontSize: 32,
      fontWeight: 'bold',
      color: '#E63946',
      backgroundColor: '#ffffff',
      fontFamily: 'Poppins, Arial',
      textAlign: 'center',
      borderRadius: 20,
    },
    {
      id: 'bottlenecks-label',
      type: 'text',
      content: 'Operational Bottlenecks',
      x: 428,
      y: 261,
      width: 300,
      height: 40,
      fontSize: 24,
      fontWeight: 'bold',
      color: '#ffffff',
      backgroundColor: '#E63946',
      fontFamily: 'Poppins, Arial',
      textAlign: 'center',
    },
    {
      id: 'bottlenecks-num',
      type: 'text',
      content: '04',
      x: 370,
      y: 261,
      width: 60,
      height: 40,
      fontSize: 32,
      fontWeight: 'bold',
      color: '#E63946',
      backgroundColor: '#ffffff',
      fontFamily: 'Poppins, Arial',
      textAlign: 'center',
      borderRadius: 20,
    },
    {
      id: 'bottlenecks-desc',
      type: 'text',
      content: 'Manual processes slow down operations, increasing costs and reducing efficiency in daily activities.',
      x: 417,
      y: 313,
      width: 340,
      height: 60,
      fontSize: 18,
      color: '#ffffff',
      fontFamily: 'Arial',
      textAlign: 'left',
    },
  ],
},
{
  id: 6,
  title: 'Admin Dashboard & CRM',
  backgroundColor: 'linear-gradient(135deg, #001F54 0%, #142850 100%)', // deep navy gradient
  textColor: '#fff',
  elements: [
    // Main Title
    {
      id: 'main-title',
      type: 'text',
      content: 'Admin Dashboard & CRM',
      x: 50,
      y: 40,
      width: 700,
      height: 80,
      fontSize: 56,
      fontWeight: 'bold',
      color: '#ffffff',
      fontFamily: 'Poppins, Arial',
    },
    // Left Column
    {
      id: 'op-title',
      type: 'text',
      content: 'Operational Monitoring',
      x: 30,
      y: 140,
      width: 340,
      height: 40,
      fontSize: 28,
      fontWeight: 'bold',
      color: '#E63946', // bold red highlight
      fontFamily: 'Poppins, Arial',
    },
    {
      id: 'op-desc',
      type: 'text',
      content: 'Admins can monitor daily bookings, assign deliveries, and track driver routes efficiently.',
      x: 30,
      y: 180,
      width: 340,
      height: 60,
      fontSize: 18,
      color: '#ffffff',
      fontFamily: 'Arial',
    },
    {
      id: 'inv-title',
      type: 'text',
      content: 'Inventory Management',
      x: 30,
      y: 260,
      width: 340,
      height: 40,
      fontSize: 28,
      fontWeight: 'bold',
      color: '#E63946',
      fontFamily: 'Poppins, Arial',
    },
    {
      id: 'inv-desc',
      type: 'text',
      content: 'The dashboard provides real-time inventory updates, helping admins manage stock levels and avoid shortages.',
      x: 30,
      y: 300,
      width: 340,
      height: 60,
      fontSize: 18,
      color: '#ffffff',
      fontFamily: 'Arial',
    },
    // Divider
    {
      id: 'divider',
      type: 'shape',
      shape: 'square',
      x: 400,
      y: 120,
      width: 6,
      height: 260,
      color: '#ffffff',
      backgroundColor: 'rgba(255,255,255,0.25)',
    },
    // Right Column
    {
      id: 'crm-title',
      type: 'text',
      content: 'Customer Relationship Management',
      x: 430,
      y: 140,
      width: 340,
      height: 40,
      fontSize: 28,
      fontWeight: 'bold',
      color: '#E63946',
      fontFamily: 'Poppins, Arial',
    },
    {
      id: 'crm-desc',
      type: 'text',
      content: 'Built-in CRM tools help identify high-value customers and manage overdue payments, enhancing customer retention.',
      x: 430,
      y: 200,
      width: 340,
      height: 60,
      fontSize: 18,
      color: '#ffffff',
      fontFamily: 'Arial',
    },
    {
      id: 'pro-title',
      type: 'text',
      content: 'Proactive Outreach',
      x: 430,
      y: 260,
      width: 340,
      height: 40,
      fontSize: 28,
      fontWeight: 'bold',
      color: '#E63946',
      fontFamily: 'Poppins, Arial',
    },
    {
      id: 'pro-desc',
      type: 'text',
      content: 'CRM enables proactive customer outreach and upselling of accessories, improving overall customer satisfaction.',
      x: 430,
      y: 300,
      width: 340,
      height: 60,
      fontSize: 18,
      color: '#ffffff',
      fontFamily: 'Arial',
    },
    // Decorative Shapes
    {
      id: 'circle-left',
      type: 'shape',
      shape: 'circle',
      x: 60,
      y: 380,
      width: 40,
      height: 40,
      color: '#E63946',
      backgroundColor: '#E63946',
    },
    {
      id: 'circle-right',
      type: 'shape',
      shape: 'circle',
      x: 700,
      y: 40,
      width: 25,
      height: 25,
      color: '#ffffff',
      backgroundColor: '#ffffff',
    },
  ],
},
    {
  id: 3,
  title: 'Contents',
  backgroundColor: '#001F54', // navy blue background
  textColor: '#ffffff',
  elements: [
    {
      id: 'contents-title',
      type: 'text',
      content: 'CONTENTS',
      x: 53,
      y: 30,
      width: 600,
      height: 80,
      fontSize: 72,
      fontWeight: '900',
      color: '#ffffff', // white title
      fontFamily: 'Source Han Sans, Impact, Arial',
      textAlign: 'center',
    },
    { id: 'num1', type: 'text', content: '01', x: 98, y: 140, width: 80, height: 50, fontSize: 48, fontWeight: 'bold', color: '#E63946', fontFamily: 'Source Han Sans, Arial', textAlign: 'right' },
    { id: 'topic1', type: 'text', content: 'Why Go Digital?', x: 183, y: 150, width: 180, height: 40, fontSize: 22, color: '#ffffff', fontFamily: 'Arial', textAlign: 'left' },
    
    { id: 'num2', type: 'text', content: '02', x: 98, y: 200, width: 80, height: 50, fontSize: 48, fontWeight: 'bold', color: '#E63946', fontFamily: 'Source Han Sans, Arial', textAlign: 'right' },
    { id: 'topic2', type: 'text', content: 'Core Features', x: 182, y: 204, width: 180, height: 40, fontSize: 22, color: '#ffffff', fontFamily: 'Arial', textAlign: 'left' },
    
    { id: 'num3', type: 'text', content: '03', x: 95, y: 259, width: 80, height: 50, fontSize: 48, fontWeight: 'bold', color: '#E63946', fontFamily: 'Source Han Sans, Arial', textAlign: 'right' },
    { id: 'topic3', type: 'text', content: 'Tech Stack', x: 183, y: 264, width: 180, height: 40, fontSize: 22, color: '#ffffff', fontFamily: 'Arial', textAlign: 'left' },
    
    { id: 'num4', type: 'text', content: '04', x: 427, y: 143, width: 80, height: 50, fontSize: 48, fontWeight: 'bold', color: '#E63946', fontFamily: 'Source Han Sans, Arial', textAlign: 'right' },
    { id: 'topic4', type: 'text', content: 'Build & Launch Plan', x: 519, y: 150, width: 220, height: 40, fontSize: 22, color: '#ffffff', fontFamily: 'Arial', textAlign: 'left' },
    
    { id: 'num5', type: 'text', content: '05', x: 429, y: 200, width: 80, height: 50, fontSize: 48, fontWeight: 'bold', color: '#E63946', fontFamily: 'Source Han Sans, Arial', textAlign: 'right' },
    { id: 'topic5', type: 'text', content: 'Success Stories', x: 519, y: 210, width: 220, height: 40, fontSize: 22, color: '#ffffff', fontFamily: 'Arial', textAlign: 'left' },
    
    { id: 'num6', type: 'text', content: '06', x: 429, y: 260, width: 80, height: 50, fontSize: 48, fontWeight: 'bold', color: '#E63946', fontFamily: 'Source Han Sans, Arial', textAlign: 'right' },
    { id: 'topic6', type: 'text', content: 'Next Steps', x: 519, y: 270, width: 220, height: 40, fontSize: 22, color: '#ffffff', fontFamily: 'Arial', textAlign: 'left' },
    
    // Decorative stars
    { id: 'star1', type: 'shape', shape: 'star', x: 100, y: 80, width: 40, height: 40, color: '#E63946', backgroundColor: '#E63946' },
    { id: 'star2', type: 'shape', shape: 'star', x: 700, y: 80, width: 40, height: 40, color: '#E63946', backgroundColor: '#E63946' },
    { id: 'star3', type: 'shape', shape: 'star', x: 100, y: 340, width: 40, height: 40, color: '#E63946', backgroundColor: '#E63946' },
    { id: 'star4', type: 'shape', shape: 'star', x: 700, y: 340, width: 40, height: 40, color: '#E63946', backgroundColor: '#E63946' },
  ],
    },
    {
  id: 2,
  title: 'Contents',
  backgroundColor: '#001F54', // Navy blue background
  textColor: '#ffffff',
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
      color: '#ffffff',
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
      color: '#E63946', // red highlight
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
      color: '#ffffff',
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
      color: '#ffffff',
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
      color: '#ffffff',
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
      color: '#ffffff',
    },
    {
      id: 'circle1',
      type: 'shape',
      shape: 'circle',
      x: 700,
      y: 320,
      width: 60,
      height: 60,
      color: '#E63946', // red accent circle
      backgroundColor: '#E63946',
    },
    {
      id: 'dot1',
      type: 'shape',
      shape: 'circle',
      x: 120,
      y: 40,
      width: 12,
      height: 12,
      color: '#ffffff', // small white dot
      backgroundColor: '#ffffff',
    },
  ],
    },  

  ]);
  const [isAutoProgressing, setIsAutoProgressing] = useState(false);
  const [slideViewTime, setSlideViewTime] = useState(3000); // default 3 seconds per slide
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedElementId, setSelectedElementId] = useState(null);
  const [isAutoAnimating, setIsAutoAnimating] = useState(false);
  const [visibleElements, setVisibleElements] = useState([]);
  const [animationSpeed, setAnimationSpeed] = useState(0); // milliseconds between elements
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeEditorBtn, setActiveEditorBtn] = useState(null);
  const fileInputRef = useRef();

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
        await new Promise((resolve) => {
          setTimeout(() => {
            setVisibleElements((prev) => [...prev, elements[i].id]);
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
        setVisibleElements(currentSlideData.elements.map((el) => el.id));
      }
    }
  }, [currentSlide, slides, isAutoAnimating]);

  // Auto-play through all slides
  const playAllSlides = async () => {
    for (let i = 0; i < slides.length; i++) {
      setCurrentSlide(i);
      setIsAutoAnimating(true);

      // Wait for slide animation to complete
      await new Promise((resolve) => {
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
        backgroundColor: "#fff",
        textColor: "#000",
        elements: [],
      },
    ]);
    setCurrentSlide(slides.length);
  };

  const deleteSlide = (idx) => {
    if (slides.length === 1) return;
    const newSlides = slides.filter((_, i) => i !== idx);
    setSlides(newSlides);
    setCurrentSlide(Math.max(0, idx - 1));
  };

  const moveSlide = (idx, dir) => {
    const newSlides = [...slides];
    if (dir === "up" && idx > 0) {
      [newSlides[idx - 1], newSlides[idx]] = [
        newSlides[idx],
        newSlides[idx - 1],
      ];
      setSlides(newSlides);
      setCurrentSlide(idx - 1);
    } else if (dir === "down" && idx < newSlides.length - 1) {
      [newSlides[idx + 1], newSlides[idx]] = [
        newSlides[idx],
        newSlides[idx + 1],
      ];
      setSlides(newSlides);
      setCurrentSlide(idx + 1);
    }
  };

  const addTextElement = () => {
    const newEl = {
      id: `el-${Date.now()}`,
      type: "text",
      content: "Double click to edit",
      x: 120,
      y: 120,
      width: 220,
      height: 50,
      fontSize: 20,
      color: "#333",
      fontWeight: "normal",
      fontStyle: "normal",
      textAlign: "left",
      textDecoration: "none",
      fontFamily: "Arial",
    };
    const newSlides = [...slides];
    newSlides[currentSlide].elements = newSlides[currentSlide].elements || [];
    newSlides[currentSlide].elements.push(newEl);
    setSlides(newSlides);
    setSelectedElementId(newEl.id);
    setVisibleElements((prev) => [...prev, newEl.id]);
  };

  const addImageElement = () => {
    const url = window.prompt("Paste image URL:");
    if (!url) return;
    const newEl = {
      id: `el-${Date.now()}`,
      type: "image",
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
    setVisibleElements((prev) => [...prev, newEl.id]);
  };

  const addShapeElement = (shape = "circle") => {
    const newEl = {
      id: `el-${Date.now()}`,
      type: "shape",
      shape,
      x: 180,
      y: 180,
      width: 80,
      height: 80,
      color: "#1976d2",
      backgroundColor: "#1976d2",
    };
    const newSlides = [...slides];
    newSlides[currentSlide].elements = newSlides[currentSlide].elements || [];
    newSlides[currentSlide].elements.push(newEl);
    setSlides(newSlides);
    setSelectedElementId(newEl.id);
    setVisibleElements((prev) => [...prev, newEl.id]);
  };

  const addIconElement = (icon = "star") => {
    const newEl = {
      id: `el-${Date.now()}`,
      type: "icon",
      icon,
      x: 200,
      y: 200,
      width: 60,
      height: 60,
      color: "#ff9800",
    };
    const newSlides = [...slides];
    newSlides[currentSlide].elements = newSlides[currentSlide].elements || [];
    newSlides[currentSlide].elements.push(newEl);
    setSlides(newSlides);
    setSelectedElementId(newEl.id);
    setVisibleElements((prev) => [...prev, newEl.id]);
  };

  const updateElement = (updatedEl) => {
    const newSlides = [...slides];
    const idx = newSlides[currentSlide].elements.findIndex(
      (el) => el.id === updatedEl.id
    );
    if (idx !== -1) {
      newSlides[currentSlide].elements[idx] = updatedEl;
      setSlides(newSlides);
    }
  };

  const bringLayer = (id, dir) => {
    const newSlides = [...slides];
    const elements = newSlides[currentSlide].elements;
    const idx = elements.findIndex((el) => el.id === id);
    if (idx === -1) return;
    if (dir === "forward" && idx < elements.length - 1) {
      [elements[idx], elements[idx + 1]] = [elements[idx + 1], elements[idx]];
    } else if (dir === "backward" && idx > 0) {
      [elements[idx], elements[idx - 1]] = [elements[idx - 1], elements[idx]];
    }
    newSlides[currentSlide].elements = elements;
    setSlides(newSlides);
  };

  const toggleLock = (id) => {
    const newSlides = [...slides];
    const elements = newSlides[currentSlide].elements;
    const idx = elements.findIndex((el) => el.id === id);
    if (idx !== -1) {
      elements[idx].locked = !elements[idx].locked;
      setSlides(newSlides);
    }
  };

  const deleteElement = (id) => {
    const newSlides = [...slides];
    newSlides[currentSlide].elements = newSlides[currentSlide].elements.filter(
      (el) => el.id !== id
    );
    setSlides(newSlides);
    setSelectedElementId(null);
    setVisibleElements((prev) => prev.filter((elId) => elId !== id));
  };
  const handleImageBtnClick = (idx) => {
    setActiveEditorBtn(idx);
    if (fileInputRef.current) fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const newEl = {
      id: `el-${Date.now()}`,
      type: "image",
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
    setVisibleElements((prev) => [...prev, newEl.id]);
    e.target.value = null;
  };

  const editorBox = [
    {
      icon: <TitleIcon />,
      hoverText: "Insert Text",
      function: () => {
        setActiveEditorBtn(1); addTextElement();
      },
    },
    {
      icon: <StarBorderPurple500OutlinedIcon />,
      function: () => {
        setActiveEditorBtn(0); addIconElement();
      },
      hoverText: "Insert star",
    },

    {
      icon: <CircleOutlinedIcon />,
      hoverText: "Insert circle",
      function: () => {
        setActiveEditorBtn(2); addShapeElement("circle");
      },
    },
    {
      icon: <CheckBoxOutlineBlankOutlinedIcon />,
      hoverText: "Insert Square",
      function: () => {
        setActiveEditorBtn(3); addShapeElement("square");
      },
    },
    {
      icon: <InterestsIcon />,
      hoverText: "Insert Icon",
      function: () => {
        setActiveEditorBtn(4); addIconElement();
      },
    },
    {
      icon: <AddPhotoAlternateOutlinedIcon />,
      hoverText: "Insert Image",
      function: () => handleImageBtnClick(5),
    },
  ];

  return (
    <Box sx={{ display: "flex", height: "100vh", background: "#f5f5f5" }}>
      {/* Left Sidebar Drawer */}
      <Drawer
        variant="permanent"
        anchor="left"
        sx={{
          width: 160,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: 160,
            boxSizing: "border-box",
            background: "#222",
            color: "#fff",
            p: 2,
          },
        }}
      >
        <Box sx={{ mt: 2 }}>
          <Typography
            variant="h6"
            sx={{ mb: 2, textAlign: "center", color: "#fff" }}
          >
            Slides
          </Typography>

          {/* Animation Controls */}
          {/* <Box sx={{ mb: 3, p: 1, border: "1px solid #444", borderRadius: 1 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={isAutoAnimating}
                  onChange={(e) => setIsAutoAnimating(e.target.checked)}
                  size="small"
                />
              }
              label={<Typography variant="caption">Auto Build</Typography>}
              sx={{ color: "#fff", mb: 1 }}
            />

            <Button
              variant="contained"
              size="small"
              startIcon={isPlaying ? <PauseIcon /> : <PlayIcon />}
              onClick={() => setIsAutoAnimating(true)}
              disabled={isPlaying}
              sx={{ width: "100%", mb: 1 }}
            >
              {isPlaying ? "Building..." : "Build Slide"}
            </Button>

            <Button
              variant="outlined"
              size="small"
              onClick={playAllSlides}
              disabled={isPlaying}
              sx={{ width: "100%", color: "#fff", borderColor: "#fff" }}
            >
              Play All
            </Button>
          </Box> */}

          <ReactSortable
            list={slides}
            setList={setSlides}
            animation={200}
            delayOnTouchStart={true}
            delay={2}
          >
            {slides.map((slide, idx) => (
              <Box key={slide.id}>
                <SlideThumbnail
                  slide={slide}
                  selected={currentSlide === idx}
                  onClick={() => setCurrentSlide(idx)}
                  isAnimating={isPlaying && currentSlide === idx}
                />
                {/* <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mb: 1 }}>
                <Tooltip title="Move Up"><span><IconButton size="small" disabled={idx === 0} onClick={() => moveSlide(idx, 'up')}><ArrowUpwardIcon sx={{ color: '#fff' }} /></IconButton></span></Tooltip>
                <Tooltip title="Move Down"><span><IconButton size="small" disabled={idx === slides.length - 1} onClick={() => moveSlide(idx, 'down')}><ArrowDownwardIcon sx={{ color: '#fff' }} /></IconButton></span></Tooltip>
                <Tooltip title="Delete"><span><IconButton size="small" disabled={slides.length === 1} onClick={() => deleteSlide(idx)}><DeleteIcon sx={{ color: '#fff' }} /></IconButton></span></Tooltip>
              </Box> */}
                {/* <Divider sx={{ bgcolor: '#444', my: 1 }} /> */}
              </Box>
            ))}
          </ReactSortable>
          <Fab
            color="primary"
            size="small"
            sx={{ mt: 2, mx: "auto", display: "block" }}
            onClick={addSlide}
          >
            <AddIcon />
          </Fab>
        </Box>
      </Drawer>

      {/* Main Editing Area */}
      {/* <Box
          sx={{
            display: "flex",
            gap: 2,
            mb: 2,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <Button
            variant="contained"
            startIcon={<TextIcon />}
            onClick={addTextElement}
          >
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
          <Button
            variant="contained"
            startIcon={<ImageIcon />}
            onClick={addImageElement}
          >
            Add Image
          </Button>
          <Button
            variant="contained"
            startIcon={<ShapeIcon />}
            onClick={() => addShapeElement("circle")}
          >
            Add Circle
          </Button>
          <Button
            variant="contained"
            startIcon={<ShapeIcon />}
            onClick={() => addShapeElement("square")}
          >
            Add Square
          </Button>
          <Button
            variant="contained"
            startIcon={<StarIcon />}
            onClick={() => addIconElement("star")}
          >
            Add Star Icon
          </Button>
          <Button
            variant="contained"
            startIcon={<InsertPhotoIcon />}
            onClick={() => addIconElement("photo")}
          >
            Add Photo Icon
          </Button>
        </Box> */}

      <Box
        sx={{
          flexGrow: 1,
          p: 4,
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
          alignItems: "center",
          gap: 2,
          position: "relative", // Add relative positioning to the container
        }}
      >
        {/* <Box
          sx={{
            display: "flex",
            gap: 2,
            mb: 2,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <Button
            variant="contained"
            startIcon={<TextIcon />}
            onClick={addTextElement}
          >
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
          <Button
            variant="contained"
            startIcon={<ImageIcon />}
            onClick={addImageElement}
          >
            Add Image
          </Button>
          <Button
            variant="contained"
            startIcon={<ShapeIcon />}
            onClick={() => addShapeElement("circle")}
          >
            Add Circle
          </Button>
          <Button
            variant="contained"
            startIcon={<ShapeIcon />}
            onClick={() => addShapeElement("square")}
          >
            Add Square
          </Button>
          <Button
            variant="contained"
            startIcon={<StarIcon />}
            onClick={() => addIconElement("star")}
          >
            Add Star Icon
          </Button>
          <Button
            variant="contained"
            startIcon={<InsertPhotoIcon />}
            onClick={() => addIconElement("photo")}
          >
            Add Photo Icon
          </Button>
        </Box> */}

        <Box sx={{ position: "relative", mb: 1 }}>
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={handleFileChange}
          />
          <SlideEditor
            slide={slides[currentSlide]}
            onUpdateElement={updateElement}
            selectedElementId={selectedElementId}
            setSelectedElementId={setSelectedElementId}
            visibleElements={visibleElements}
            isAnimating={isPlaying}
          />
          <Box
            sx={{
              position: "absolute",
              alignItems: "center",
              bottom: -30,
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              gap: "20px",
              py: 1,
              px: 1,
              bgcolor: "rgba(240, 240, 240, 0.55)", // more transparent
              backdropFilter: "blur(25px) saturate(120%)",
              WebkitBackdropFilter: "blur(25px) saturate(120%)",
              borderRadius: 2,
              boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)",
              zIndex: 10,
            }}
          >
            {editorBox.map((btn, idx) => (
              <Box
                key={idx}
                onClick={btn.function}
                sx={{
                  position: "relative",
                  px: 1,
                  py: 1,
                  display: "flex",
                  gap: 5,
                  cursor: "pointer",
                  bgcolor: activeEditorBtn === idx ? "#111" : "transparent",
                  borderRadius: 1,
                  transition: "background 0.2s",
                  color: activeEditorBtn === idx ? "#fff" : "inherit",
                  "& svg": {
                    color: activeEditorBtn === idx ? "#fff" : "inherit",
                  },
                  "&:hover .tooltip": {
                    opacity: 1,
                    visibility: "visible",
                  },
                  "&:hover .tooltip-arrow": {
                    opacity: 0.75,
                    visibility: "visible",
                  },
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  {btn.icon}
                  {btn.arrowDown && <KeyboardArrowDownOutlinedIcon />}
                </Box>
                <Box
                  className="tooltip-arrow"
                  sx={{
                    width: 10,
                    height: 10,
                    transform: "translateX(-50%) rotate(45deg)",
                    position: "absolute",
                    bottom: -9,
                    left: "50%",
                    bgcolor: "black",
                    opacity: 0,
                    visibility: "hidden",
                    transition: "opacity 0.1s ease, visibility 0.1s ease",
                  }}
                />
                <Typography
                  className="tooltip"
                  sx={{
                    position: "absolute",
                    bottom: -30,
                    left: "50%",
                    transform: "translateX(-50%)",
                    bgcolor: "black",
                    color: "white",
                    px: 1,
                    py: 0.5,
                    borderRadius: 1,
                    fontSize: "0.75rem",
                    whiteSpace: "nowrap",
                    opacity: 0,
                    visibility: "hidden",
                    transition: "opacity 0.2s ease, visibility 0.2s ease",
                    zIndex: 1000,
                  }}
                >
                  {btn.hoverText}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* <Box
          sx={{
            display: "flex",
            gap: 2,
            alignItems: "center",
            mt: 2,
            flexWrap: "wrap",
            justifyContent: "center",
          }} 
         > 
         <Chip
            label={`Slide ${currentSlide + 1} of ${slides.length}`}
            color={isAutoProgressing ? "primary" : "default"}
          />
          {isAutoProgressing && (
            <Chip label="Auto-Playing" color="success" size="small" />
          )}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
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
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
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
        </Box> */}

        <AnimatePresence>
          <FloatingToolbar
            element={slides[currentSlide].elements.find(
              (el) => el.id === selectedElementId
            )}
            onUpdate={updateElement}
            onDelete={deleteElement}
            onLayer={(dir) => bringLayer(selectedElementId, dir)}
            onLock={toggleLock}
          />
        </AnimatePresence>

        <AnimatePresence>
          <PropertiesPanel
            element={slides[currentSlide].elements.find(
              (el) => el.id === selectedElementId
            )}
            onUpdate={updateElement}
          />
        </AnimatePresence>
      </Box>
    </Box>
  );
};

export default CreativeSlides;
