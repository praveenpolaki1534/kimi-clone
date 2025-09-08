export const defaultTemplates = [
  {
    id: 'modern-business',
    name: 'Modern Business',
    category: 'business',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    elements: [
      {
        id: 'title',
        type: 'text',
        content: 'Business Overview',
        x: 50,
        y: 40,
        width: 500,
        height: 60,
        fontSize: '42px',
        fontWeight: 'bold',
        color: '#ffffff',
        textAlign: 'left',
        fontFamily: 'Arial'
      },
      {
        id: 'subtitle',
        type: 'text',
        content: 'Q3 2025 Performance',
        x: 50,
        y: 110,
        width: 300,
        height: 40,
        fontSize: '24px',
        color: 'rgba(255,255,255,0.8)',
        textAlign: 'left'
      }
    ]
  },
  {
    id: 'creative-portfolio',
    name: 'Creative Portfolio',
    category: 'creative',
    background: 'linear-gradient(45deg, #FF6B6B 0%, #FFE66D 100%)',
    elements: [
      {
        id: 'title',
        type: 'text',
        content: 'Creative Works',
        x: 50,
        y: 40,
        width: 400,
        height: 80,
        fontSize: '56px',
        fontWeight: 'bold',
        color: '#ffffff',
        textAlign: 'left',
        fontFamily: 'Montserrat'
      }
    ]
  },
  {
    id: 'minimal-clean',
    name: 'Minimal Clean',
    category: 'minimal',
    background: '#ffffff',
    elements: [
      {
        id: 'title',
        type: 'text',
        content: 'Less is More',
        x: 50,
        y: 40,
        width: 600,
        height: 100,
        fontSize: '72px',
        fontWeight: '300',
        color: '#333333',
        textAlign: 'left',
        fontFamily: 'Helvetica Neue'
      }
    ]
  },
  {
    id: 'education-layout',
    name: 'Education Layout',
    category: 'education',
    background: '#F8F9FA',
    elements: [
      {
        id: 'title',
        type: 'text',
        content: 'Course Module',
        x: 50,
        y: 40,
        width: 500,
        height: 60,
        fontSize: '36px',
        fontWeight: 'bold',
        color: '#495057',
        textAlign: 'left'
      },
      {
        id: 'bullet-points',
        type: 'text',
        content: '• Learning Objectives\n• Key Concepts\n• Practical Examples',
        x: 50,
        y: 120,
        width: 400,
        height: 200,
        fontSize: '24px',
        color: '#495057',
        textAlign: 'left'
      }
    ]
  },
  {
    id: 'photo-gallery',
    name: 'Photo Gallery',
    category: 'creative',
    background: '#000000',
    elements: [
      {
        id: 'title',
        type: 'text',
        content: 'Gallery',
        x: 50,
        y: 40,
        width: 300,
        height: 60,
        fontSize: '48px',
        fontWeight: 'bold',
        color: '#ffffff',
        textAlign: 'left',
        fontFamily: 'Playfair Display'
      }
    ]
  }
];

export const templateCategories = [
  { id: 'all', name: 'All Templates' },
  { id: 'business', name: 'Business' },
  { id: 'creative', name: 'Creative' },
  { id: 'minimal', name: 'Minimal' },
  { id: 'education', name: 'Education' },
  { id: 'custom', name: 'My Templates' }
];
