
import { Dress, Testimonial } from './types';

export const DRESSES: Dress[] = [
  { 
    id: '1', 
    url: 'https://images.unsplash.com/photo-1594462250122-b1313393b3f1?auto=format&fit=crop&q=80&w=800', 
    title: 'דגם סילואט' 
  },
  { 
    id: '2', 
    url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800', 
    title: 'תחרה וינטאג\'' 
  },
  { 
    id: '3', 
    url: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800', 
    title: 'מינימליזם מודרני' 
  },
  { 
    id: '4', 
    url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800', 
    title: 'שמלת טול אוורירית' 
  },
  { 
    id: '5', 
    url: 'https://images.unsplash.com/photo-1541250848049-b4f71413cc30?auto=format&fit=crop&q=80&w=800', 
    title: 'דגם רויאל' 
  },
  { 
    id: '6', 
    url: 'https://images.unsplash.com/photo-1549416878-b9ca35c2d47a?auto=format&fit=crop&q=80&w=800', 
    title: 'פרחי אפליקציה' 
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'מיכל כהן',
    content: 'החוויה בסטודיו הייתה פשוט קסומה. ליליאנה ידעה בדיוק איך להגשים לי את החלום.',
    stars: 5,
  },
  {
    id: 't2',
    name: 'דנה לוי',
    content: 'השמלה הייתה מושלמת, נוחה ומחמיאה בטירוף. לא הפסקתי לקבל מחמאות כל הערב!',
    stars: 5,
  },
  {
    id: 't3',
    name: 'נועה אברהם',
    content: 'שירות אישי, ירידה לפרטים הקטנים ביותר ומקצועיות ללא פשרות. ממליצה בחום.',
    stars: 5,
  },
];
