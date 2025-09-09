import React, { useState, useRef } from 'react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import './PowerPointEditor.css';

// Main Component
const PowerPointEditor = () => {
  const [slides, setSlides] = useState([
    { id: 1, title: "Title Slide", content: "Click to edit", template: "title" },
    { id: 2, title: "Content Slide", content: "Add your content here", template: "content" }
  ]);
  const [selectedSlide, setSelectedSlide] = useState(0);
  const [templates, setTemplates] = useState([
    { id: "title", name: "Title Slide", thumbnail: "📄" },
    { id: "content", name: "Content Slide", thumbnail: "📊" },
    { id: "split", name: "Split Layout", thumbnail: "⬌" },
    { id: "quote", name: "Quote Slide", thumbnail: "❝" },
    { id: "stats", name: "Statistics", thumbnail: "📈" },
    { id: "team", name: "Team Members", thumbnail: "👥" }
  ]);

  const addSlide = (templateId) => {
    const newSlide = {
      id: slides.length + 1,
      title: `Slide ${slides.length + 1}`,
      content: "Click to edit",
      template: templateId
    };
    setSlides([...slides, newSlide]);
    setSelectedSlide(slides.length);
  };

  const updateSlideContent = (content) => {
    const updatedSlides = [...slides];
    updatedSlides[selectedSlide].content = content;
    setSlides(updatedSlides);
  };

  const updateSlideTitle = (title) => {
    const updatedSlides = [...slides];
    updatedSlides[selectedSlide].title = title;
    setSlides(updatedSlides);
  };

  const moveSlide = (fromIndex, toIndex) => {
    const updatedSlides = [...slides];
    const [movedSlide] = updatedSlides.splice(fromIndex, 1);
    updatedSlides.splice(toIndex, 0, movedSlide);
    setSlides(updatedSlides);
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="powerpoint-editor">
        <Header />
        <div className="editor-container">
          <Sidebar 
            slides={slides} 
            selectedSlide={selectedSlide}
            setSelectedSlide={setSelectedSlide}
            templates={templates}
            addSlide={addSlide}
            moveSlide={moveSlide}
          />
          <MainEditor 
            slide={slides[selectedSlide]}
            updateSlideContent={updateSlideContent}
            updateSlideTitle={updateSlideTitle}
          />
          <Toolbar />
        </div>
      </div>
    </DndProvider>
  );
};

// Header Component
const Header = () => {
  return (
    <header className="editor-header">
      <div className="header-left">
        <h1>Slide Editor</h1>
      </div>
      <div className="header-center">
        <button className="header-btn">File</button>
        <button className="header-btn">Edit</button>
        <button className="header-btn">View</button>
        <button className="header-btn">Insert</button>
        <button className="header-btn">Format</button>
        <button className="header-btn">Help</button>
      </div>
      <div className="header-right">
        <button className="header-btn primary">Share</button>
        <button className="header-btn primary">Present</button>
      </div>
    </header>
  );
};

// Sidebar Component
const Sidebar = ({ slides, selectedSlide, setSelectedSlide, templates, addSlide, moveSlide }) => {
  return (
    <div className="sidebar">
      <div className="templates-panel">
        <h3>Templates</h3>
        <div className="templates-grid">
          {templates.map(template => (
            <div 
              key={template.id} 
              className="template-item"
              onClick={() => addSlide(template.id)}
            >
              <div className="template-thumbnail">{template.thumbnail}</div>
              <span>{template.name}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="slides-panel">
        <h3>Slides</h3>
        <div className="slides-list">
          {slides.map((slide, index) => (
            <SlideThumbnail 
              key={slide.id}
              slide={slide}
              index={index}
              isSelected={selectedSlide === index}
              onSelect={() => setSelectedSlide(index)}
              moveSlide={moveSlide}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

// Slide Thumbnail Component with Drag & Drop
const SlideThumbnail = ({ slide, index, isSelected, onSelect, moveSlide }) => {
  const ref = useRef(null);
  const [, drop] = useDrop({
    accept: 'slide',
    hover(item) {
      if (!ref.current) return;
      const dragIndex = item.index;
      const hoverIndex = index;
      
      if (dragIndex === hoverIndex) return;
      
      moveSlide(dragIndex, hoverIndex);
      item.index = hoverIndex;
    },
  });
  
  const [{ isDragging }, drag] = useDrag({
    type: 'slide',
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });
  
  drag(drop(ref));
  
  return (
    <div
      ref={ref}
      className={`slide-thumbnail ${isSelected ? 'selected' : ''}`}
      onClick={onSelect}
      style={{ opacity: isDragging ? 0.5 : 1 }}
    >
      <div className="thumbnail-number">{index + 1}</div>
      <div className="thumbnail-content">
        <h4>{slide.title}</h4>
        <p>{slide.content}</p>
      </div>
    </div>
  );
};

// Main Editor Component
const MainEditor = ({ slide, updateSlideContent, updateSlideTitle }) => {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [isEditingContent, setIsEditingContent] = useState(false);
  
  return (
    <div className="main-editor">
      <div className="slide-container">
        <div className={`slide ${slide.template}`}>
          {isEditingTitle ? (
            <input
              type="text"
              className="slide-title-editable"
              value={slide.title}
              onChange={(e) => updateSlideTitle(e.target.value)}
              onBlur={() => setIsEditingTitle(false)}
              autoFocus
            />
          ) : (
            <h1 
              className="slide-title"
              onClick={() => setIsEditingTitle(true)}
            >
              {slide.title}
            </h1>
          )}
          
          {isEditingContent ? (
            <textarea
              className="slide-content-editable"
              value={slide.content}
              onChange={(e) => updateSlideContent(e.target.value)}
              onBlur={() => setIsEditingContent(false)}
              autoFocus
            />
          ) : (
            <p 
              className="slide-content"
              onClick={() => setIsEditingContent(true)}
            >
              {slide.content}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

// Toolbar Component
const Toolbar = () => {
  return (
    <div className="toolbar">
      <div className="toolbar-section">
        <h4>Text Formatting</h4>
        <div className="toolbar-buttons">
          <button className="toolbar-btn">B</button>
          <button className="toolbar-btn">I</button>
          <button className="toolbar-btn">U</button>
          <button className="toolbar-btn">A</button>
        </div>
      </div>
      
      <div className="toolbar-section">
        <h4>Elements</h4>
        <div className="toolbar-buttons">
          <button className="toolbar-btn">Text</button>
          <button className="toolbar-btn">Image</button>
          <button className="toolbar-btn">Shape</button>
          <button className="toolbar-btn">Chart</button>
        </div>
      </div>
      
      <div className="toolbar-section">
        <h4>Themes</h4>
        <div className="theme-options">
          <div className="theme-option" style={{backgroundColor: '#4285F4'}}></div>
          <div className="theme-option" style={{backgroundColor: '#EA4335'}}></div>
          <div className="theme-option" style={{backgroundColor: '#FBBC05'}}></div>
          <div className="theme-option" style={{backgroundColor: '#34A853'}}></div>
        </div>
      </div>
    </div>
  );
};

export default PowerPointEditor;