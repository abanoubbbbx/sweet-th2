// src/data/mockData.ts
import { User, Restaurant, MenuItem, Order, OrderItem } from '../types/models';

export const mockUsers: User[] = [
  { id: 'u1', name: 'Ahmed Al-Mansouri', email: 'ahmed@example.com', phone: '+971501234567', address: 'Downtown Dubai', role: 'customer', createdAt: '2025-01-10T09:00:00Z' },
];

export const mockRestaurants: Restaurant[] = [
  { id: 'r1', ownerId: 'u3', name: 'Sweet Cakes', nameAr: 'كيك سويت', description: 'Best cakes in town', cuisineType: 'Cakes', cuisineTypeAr: 'كيك وحلويات', address: 'Downtown', rating: 4.8, isOpen: true, createdAt: '2024-12-01T10:00:00Z' },
  { id: 'r2', ownerId: 'u3', name: 'Gelato Italiano', nameAr: 'جيلاتو إيطاليانو', description: 'Authentic Italian ice cream', cuisineType: 'Ice Cream', cuisineTypeAr: 'آيس كريم', address: 'Marina', rating: 4.7, isOpen: true, createdAt: '2025-01-05T11:00:00Z' },
  { id: 'r3', ownerId: 'u3', name: 'Donut Factory', nameAr: 'مصنع الدونتس', description: 'Freshly baked donuts', cuisineType: 'Donuts', cuisineTypeAr: 'دونتس', address: 'JLT', rating: 4.5, isOpen: true, createdAt: '2025-03-10T09:30:00Z' },
  { id: 'r4', ownerId: 'u3', name: 'Baklava House', nameAr: 'بيت البقلاوة', description: 'Middle eastern sweets', cuisineType: 'Arabic Sweets', cuisineTypeAr: 'حلويات شرقية', address: 'Deira', rating: 4.9, isOpen: true, createdAt: '2025-04-10T09:30:00Z' },
];

export const mockMenuItems: MenuItem[] = [
  // Sweet Cakes (r1) - Cakes
  { id: 'm1', restaurantId: 'r1', name: 'Chocolate Fudge Cake', nameAr: 'كيك الشوكولاتة', description: 'Rich chocolate layers', price: 45.0, imageUrl: 'https://picsum.photos/seed/cake1/400/300', isAvailable: true, category: 'Chocolate' },
  { id: 'm2', restaurantId: 'r1', name: 'Red Velvet Cake', nameAr: 'كيك ريد فيلفيت', description: 'Classic red velvet', price: 50.0, imageUrl: 'https://picsum.photos/seed/cake2/400/300', isAvailable: true, category: 'Cheesecake' },
  { id: 'm3', restaurantId: 'r1', name: 'Lotus Cheesecake', nameAr: 'تشيز كيك لوتس', description: 'Lotus biscoff cheesecake', price: 40.0, imageUrl: 'https://picsum.photos/seed/cake3/400/300', isAvailable: true, category: 'Cheesecake' },
  
  // Gelato Italiano (r2) - Ice Cream
  { id: 'm4', restaurantId: 'r2', name: 'Pistachio Gelato', nameAr: 'جيلاتو بالفستق', description: 'Italian pistachio ice cream', price: 25.0, imageUrl: 'https://picsum.photos/seed/gelato1/400/300', isAvailable: true, category: 'Gelato' },
  { id: 'm5', restaurantId: 'r2', name: 'Vanilla Sundae', nameAr: 'صنداي فانيليا', description: 'Vanilla with toppings', price: 30.0, imageUrl: 'https://picsum.photos/seed/gelato2/400/300', isAvailable: true, category: 'Sundae' },
  
  // Donut Factory (r3) - Donuts
  { id: 'm6', restaurantId: 'r3', name: 'Glazed Donut', nameAr: 'دونتس مزجج', description: 'Classic sugar glaze', price: 10.0, imageUrl: 'https://picsum.photos/seed/donut1/400/300', isAvailable: true, category: 'Classic' },
  { id: 'm7', restaurantId: 'r3', name: 'Chocolate Filled Donut', nameAr: 'دونتس محشي شوكولاتة', description: 'Rich chocolate filling', price: 15.0, imageUrl: 'https://picsum.photos/seed/donut2/400/300', isAvailable: true, category: 'Filled' },
];

export const mockOrders: Order[] = [];
export const mockOrderItems: OrderItem[] = [];