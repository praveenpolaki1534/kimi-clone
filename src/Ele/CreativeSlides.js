import React, { useState, useRef, useEffect } from "react";
import { ReactSortable } from "react-sortablejs";
import sendToScrom from "../Components/sendToScrom"
import {data} from "../Components/jsonData"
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
import { motion, AnimatePresence } from "framer-motion";

import UndoIcon from '@mui/icons-material/Undo';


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
          <input
            value={element.content}
            onChange={(e) =>
              onUpdateElement({ ...element, content: e.target.value })
            }
            style={{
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
          <div
            style={{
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
              padding: "0 8px",
              cursor: "text",
            }}
          >
            {element.content}
          </div>
        )
      ) : element.type === "image" ? (
        <div
          component="img"
          src={element.content}
          alt=""
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            borderRadius: element.borderRadius || 0,
          }}
        />
      ) : element.type === "icon" ? (
        element.icon === "star" ? (
          <StarIcon
            style={{
              fontSize: element.width / 2,
              color: element.color || "#1976d2",
            }}
          />
        ) : element.icon === "photo" ? (
          <InsertPhotoIcon
            style={{
              fontSize: element.width / 2,
              color: element.color || "#1976d2",
            }}
          />
        ) : null
      ) : element.type === "shape" ? (
        element.shape === "circle" ? (
          <CircleIcon
            style={{
              fontSize: element.width / 2,
              color: element.color || element.backgroundColor || "#1976d2",
            }}
          />
        ) : element.shape === "square" ? (
          <SquareIcon
            style={{
              fontSize: element.width / 2,
              color: element.color || element.backgroundColor || "#1976d2",
            }}
          />
        ) : element.shape === "star" ? (
          <StarIcon
            style={{
              fontSize: element.width / 2,
              color: element.color || element.backgroundColor || "#f25c3a",
            }}
          />
        ) : null
      ) : null}

      {selectedElementId === element.id && !element.locked && (
        <div
          className="resize-handle"
          style={{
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
<div
  onClick={onClick}
  style={{
    marginBottom: "16px", // mb: 2 (MUI spacing = 8px * 2)
    cursor: "pointer",
    border: selected ? "2px solid #1976d2" : "1px solid #e0e0e0",
    background: slide.backgroundColor,
    width: "120px",
    height: "70px",
    position: "relative",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    opacity: isAnimating && selected ? 0.7 : 1,
    transform: isAnimating && selected ? "scale(1.05)" : "scale(1)",
    transition: "all 0.3s ease",
    boxShadow: selected
      ? "0px 4px 20px rgba(0, 0, 0, 0.2)" // elevation=4
      : "0px 1px 3px rgba(0, 0, 0, 0.12)", // elevation=1
  }}
>
  <span
    style={{
      color: "#fff",
      position: "absolute",
      top: "4px",
      left: "8px",
      fontSize: "0.75rem", // Typography variant="caption"
    }}
  >
    {slide.title || `Slide ${slide.id}`}
  </span>

  {isAnimating && selected && (
    <div
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
      }}
    >
      <PlayIcon style={{ color: "#1976d2", fontSize: "24px" }} />
    </div>
  )}
</div>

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
      initial="hidden"
      animate="visible"
      exit="exit"
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <div
        id={`slide-thumb`}
        ref={containerRef}
        style={{
          width: 800,
          height: 450,
          background: slide.backgroundColor,
          position: "relative",
          overflow: "hidden",
          margin: "0 auto",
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
      </div>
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
          <button
            onClick={() =>
              onUpdate({
                ...element,
                fontWeight: element.fontWeight === "bold" ? "normal" : "bold",
              })
            }
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
            }}
          >
            <FormatBoldIcon
              color={element.fontWeight === "bold" ? "primary" : "inherit"}
            />
          </button>
          <button
            onClick={() =>
              onUpdate({
                ...element,
                fontStyle: element.fontStyle === "italic" ? "normal" : "italic",
              })
            }
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
            }}
          >
            <FormatItalicIcon
              color={element.fontStyle === "italic" ? "primary" : "inherit"}
            />
          </button>
          <button
            onClick={() =>
              onUpdate({
                ...element,
                textDecoration:
                  element.textDecoration === "underline" ? "none" : "underline",
              })
            }
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
            }}
          >
            <FormatUnderlinedIcon
              color={
                element.textDecoration === "underline" ? "primary" : "inherit"
              }
            />
          </button>
          <button
            onClick={() => onUpdate({ ...element, textAlign: "left" })}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
            }}
          >
            <FormatAlignLeftIcon
              color={element.textAlign === "left" ? "primary" : "inherit"}
            />
          </button>
          <button
            onClick={() => onUpdate({ ...element, textAlign: "center" })}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
            }}
          >
            <FormatAlignCenterIcon
              color={element.textAlign === "center" ? "primary" : "inherit"}
            />
          </button>
          <button
            onClick={() => onUpdate({ ...element, textAlign: "right" })}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
            }}
          >
            <FormatAlignRightIcon
              color={element.textAlign === "right" ? "primary" : "inherit"}
            />
          </button>
        </>
      )}
      {/* Layer controls */}
      <button onClick={() => onLayer("forward")} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
        <LayersIcon />
      </button>
      <button onClick={() => onLayer("backward")} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
        <LayersIcon sx={{ transform: "rotate(180deg)" }} />
      </button>
      {/* Lock/unlock */}
      <button onClick={() => onLock(element.id)} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
        {element.locked ? <LockIcon color="primary" /> : <LockOpenIcon />}
      </button>
      {/* Delete */}
      <button onClick={() => onDelete(element.id)} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
        <DeleteIcon color="error" />
      </button>
      <button onClick={() => convertToHtml()} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
        <UndoIcon />
        </button>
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
      <div
        style={{
          width: 280,
          padding: "16px",
          position: "absolute",
          right: 24,
          top: 80,
          zIndex: 1000,
          background: "#fff",
          borderRadius: "8px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        }}
      >
        <div style={{ fontSize: "1.25rem", marginBottom: "16px" }}>
          Properties
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <input
            type="text"
            value={element.content || ""}
            onChange={(e) => onUpdate({ ...element, content: e.target.value })}
            placeholder="Text/Label"
            disabled={element.type !== "text"}
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid #ccc",
              fontSize: "0.875rem",
            }}
          />
          <div style={{ display: "flex", gap: "8px" }}>
            <input
              type="number"
              value={element.x}
              onChange={(e) =>
                onUpdate({ ...element, x: parseInt(e.target.value) })
              }
              placeholder="X"
              style={{
                width: "80px",
                padding: "8px",
                borderRadius: "4px",
                border: "1px solid #ccc",
                fontSize: "0.875rem",
              }}
            />
            <input
              type="number"
              value={element.y}
              onChange={(e) =>
                onUpdate({ ...element, y: parseInt(e.target.value) })
              }
              placeholder="Y"
              style={{
                width: "80px",
                padding: "8px",
                borderRadius: "4px",
                border: "1px solid #ccc",
                fontSize: "0.875rem",
              }}
            />
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <input
              type="number"
              value={element.width}
              onChange={(e) =>
                onUpdate({ ...element, width: parseInt(e.target.value) })
              }
              placeholder="Width"
              style={{
                width: "80px",
                padding: "8px",
                borderRadius: "4px",
                border: "1px solid #ccc",
                fontSize: "0.875rem",
              }}
            />
            <input
              type="number"
              value={element.height}
              onChange={(e) =>
                onUpdate({ ...element, height: parseInt(e.target.value) })
              }
              placeholder="Height"
              style={{
                width: "80px",
                padding: "8px",
                borderRadius: "4px",
                border: "1px solid #ccc",
                fontSize: "0.875rem",
              }}
            />
          </div>
          {element.type === "text" && (
            <>
              <select
                value={element.fontFamily || "Arial"}
                onChange={(e) =>
                  onUpdate({ ...element, fontFamily: e.target.value })
                }
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "4px",
                  border: "1px solid #ccc",
                  fontSize: "0.875rem",
                }}
              >
                <option value="Arial">Arial</option>
                <option value="Poppins">Poppins</option>
                <option value="Source Han Sans">Source Han Sans</option>
                <option value="Impact">Impact</option>
              </select>
              <input
                type="range"
                min={8}
                max={96}
                step={1}
                value={element.fontSize || 16}
                onChange={(_, v) => onUpdate({ ...element, fontSize: v })}
                style={{
                  width: "100%",
                  cursor: "pointer",
                  marginTop: "8px",
                }}
              />
              <input
                type="color"
                value={element.color || "#000000"}
                onChange={(e) =>
                  onUpdate({ ...element, color: e.target.value })
                }
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "4px",
                  border: "1px solid #ccc",
                  fontSize: "0.875rem",
                  marginTop: "8px",
                }}
              />
            </>
          )}
          {element.type === "shape" && (
            <input
              type="color"
              value={element.backgroundColor || "#f25c3a"}
              onChange={(e) =>
                onUpdate({ ...element, backgroundColor: e.target.value })
              }
              style={{
                width: "100%",
                padding: "8px",
                borderRadius: "4px",
                border: "1px solid #ccc",
                fontSize: "0.875rem",
              }}
            />
          )}
        </div>
      </div>
    </motion.div>
  );
};
  const convertToHtml = () => {

  const div = document.getElementById("slide-thumb");
  const html5 = div.outerHTML;
  const htmlDoc = sendToScrom(html5);

  // Serialize back into a proper HTML file
  const blob = new Blob([htmlDoc.documentElement.outerHTML], { type: "text/html" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "scorm.html";
  link.click();
  };
const CreativeSlides = () => {
  const [slides, setSlides] = useState(data);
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
    console.log('Updating element', updatedEl, 'at index', idx);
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
    <div style={{ display: "flex", height: "100vh", background: "#f5f5f5" }}>
      {/* Left Sidebar Drawer */}
      <div
        style={{
          width: 160,
          flexShrink: 0,
          background: "#222",
          color: "#fff",
          padding: "16px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ marginBottom: "16px", textAlign: "center", color: "#fff", fontSize: "1.25rem" }}>
          Slides
        </div>

        {/* Animation Controls */}
        {/* <div style={{ marginBottom: "24px", padding: "8px", border: "1px solid #444", borderRadius: "4px" }}>
          <label style={{ color: "#fff", marginBottom: "8px", display: "block", fontSize: "0.875rem" }}>
            Auto Build
            <input
              type="checkbox"
              checked={isAutoAnimating}
              onChange={(e) => setIsAutoAnimating(e.target.checked)}
              style={{ marginLeft: "8px" }}
            />
          </label>

          <button
            onClick={() => setIsAutoAnimating(true)}
            disabled={isPlaying}
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "4px",
              border: "none",
              background: isPlaying ? "#ccc" : "#1976d2",
              color: "#fff",
              cursor: isPlaying ? "not-allowed" : "pointer",
              marginBottom: "8px",
            }}
          >
            {isPlaying ? "Building..." : "Build Slide"}
          </button>

          <button
            onClick={playAllSlides}
            disabled={isPlaying}
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "4px",
              border: "none",
              background: "transparent",
              color: "#fff",
              cursor: "pointer",
              borderColor: "#fff",
              borderWidth: "1px",
              borderStyle: "solid",
            }}
          >
            Play All
          </button>
        </div> */}

        <ReactSortable
          list={slides}
          setList={setSlides}
          animation={200}
          delayOnTouchStart={true}
          delay={2}
        >
          {slides.map((slide, idx) => (
            <div key={slide.id}>
              <SlideThumbnail
                slide={slide}
                selected={currentSlide === idx}
                onClick={() => setCurrentSlide(idx)}
                isAnimating={isPlaying && currentSlide === idx}
              />
              {/* <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '16px' }}>
                <button disabled={idx === 0} onClick={() => moveSlide(idx, 'up')} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                  <ArrowUpwardIcon sx={{ color: '#fff' }} />
                </button>
                <button disabled={idx === slides.length - 1} onClick={() => moveSlide(idx, 'down')} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                  <ArrowDownwardIcon sx={{ color: '#fff' }} />
                </button>
                <button disabled={slides.length === 1} onClick={() => deleteSlide(idx)} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                  <DeleteIcon sx={{ color: '#fff' }} />
                </button>
              </div> */}
              {/* <hr style={{ backgroundColor: '#444', height: '1px', border: 'none', margin: '8px 0' }} /> */}
            </div>
          ))}
        </ReactSortable>
        <button
          onClick={addSlide}
          style={{
            marginTop: "16px",
            width: "100%",
            padding: "8px",
            borderRadius: "4px",
            border: "none",
            background: "#1976d2",
            color: "#fff",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <AddIcon />
        </button>
      </div>

      {/* Main Editing Area */}

      <div
        style={{
          flexGrow: 1,
          padding: "32px",
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
          position: "relative", // Add relative positioning to the container
        }}
      >

        <div style={{ position: "relative", marginBottom: "16px" }}>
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
          <div
            style={{
              position: "absolute",
              alignItems: "center",
              bottom: -30,
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              gap: "20px",
              padding: "8px 16px",
              background: "rgba(240, 240, 240, 0.55)", // more transparent
              backdropFilter: "blur(25px) saturate(120%)",
              WebkitBackdropFilter: "blur(25px) saturate(120%)",
              borderRadius: "8px",
              boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)",
              zIndex: 10,
            }}
          >
            {editorBox.map((btn, idx) => (
              <div
                key={idx}
                onClick={btn.function}
                style={{
                  position: "relative",
                  padding: "8px",
                  display: "flex",
                  gap: "8px",
                  cursor: "pointer",
                  background: activeEditorBtn === idx ? "#111" : "transparent",
                  borderRadius: "4px",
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
                <div style={{ display: "flex", alignItems: "center" }}>
                  {btn.icon}
                  {btn.arrowDown && <KeyboardArrowDownOutlinedIcon />}
                </div>
                <div
                  className="tooltip-arrow"
                  style={{
                    width: 10,
                    height: 10,
                    transform: "translateX(-50%) rotate(45deg)",
                    position: "absolute",
                    bottom: -9,
                    left: "50%",
                    background: "black",
                    opacity: 0,
                    visibility: "hidden",
                    transition: "opacity 0.1s ease, visibility 0.1s ease",
                  }}
                />
                <div
                  className="tooltip"
                  style={{
                    position: "absolute",
                    bottom: -30,
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "black",
                    color: "white",
                    padding: "4px 8px",
                    borderRadius: "4px",
                    fontSize: "0.75rem",
                    whiteSpace: "nowrap",
                    opacity: 0,
                    visibility: "hidden",
                    transition: "opacity 0.2s ease, visibility 0.2s ease",
                    zIndex: 1000,
                  }}
                >
                  {btn.hoverText}
                </div>
              </div>
            ))}
          </div>
        </div>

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
      </div>
    </div>
  );
};

export default CreativeSlides;
