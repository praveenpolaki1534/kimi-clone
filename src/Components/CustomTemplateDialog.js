import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
} from '@mui/material';

const CustomTemplateDialog = ({ open, onClose, onSave, currentSlide }) => {
  const [templateName, setTemplateName] = useState('');
  const [category, setCategory] = useState('custom');

  const handleSave = () => {
    const newTemplate = {
      id: `custom-${Date.now()}`,
      name: templateName || 'Custom Template',
      category,
      background: currentSlide.background,
      elements: currentSlide.elements,
      timestamp: Date.now()
    };
    onSave(newTemplate);
    setTemplateName('');
    setCategory('custom');
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Save as Template</DialogTitle>
      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
          <TextField
            label="Template Name"
            value={templateName}
            onChange={(e) => setTemplateName(e.target.value)}
            fullWidth
            autoFocus
          />
          <FormControl fullWidth>
            <InputLabel>Category</InputLabel>
            <Select
              value={category}
              label="Category"
              onChange={(e) => setCategory(e.target.value)}
            >
              <MenuItem value="custom">Custom</MenuItem>
              <MenuItem value="business">Business</MenuItem>
              <MenuItem value="creative">Creative</MenuItem>
              <MenuItem value="education">Education</MenuItem>
              <MenuItem value="minimal">Minimal</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained" color="primary">
          Save Template
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CustomTemplateDialog;
