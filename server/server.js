// In the mockRestaurants array, update the image URLs:
const mockRestaurants = [
  {
    id: '1',
    name: 'Italian Bistro',
    cuisine: 'Italian',
    address: '123 Main St, City',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    averageRating: 4.5,
    reviewCount: 12,
    createdAt: new Date().toISOString()
  },
  {
    id: '2', 
    name: 'Sushi Palace',
    cuisine: 'Japanese',
    address: '456 Oak Ave, City',
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    averageRating: 4.2,
    reviewCount: 8,
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Burger Hub',
    cuisine: 'American',
    address: '789 Pine Rd, City',
    image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    averageRating: 4.0,
    reviewCount: 15,
    createdAt: new Date().toISOString()
  }
];