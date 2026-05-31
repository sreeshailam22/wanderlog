import React, { createContext, useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';

export const BucketListContext = createContext(null);

export function BucketListProvider({ children }) {
  const { user } = useAuth();
  
  // We will initialize state to empty, then sync with localStorage when user changes
  const [wishlist, setWishlist] = useState([]);
  const [visited, setVisited] = useState([]);

  // Load user-specific lists whenever the user shifts
  useEffect(() => {
    if (user && user.email) {
      const wishKey = `wanderlog_wishlist_${user.email}`;
      const visitKey = `wanderlog_visited_${user.email}`;
      
      const savedWish = localStorage.getItem(wishKey);
      const savedVisit = localStorage.getItem(visitKey);
      
      setWishlist(savedWish ? JSON.parse(savedWish) : []);
      setVisited(savedVisit ? JSON.parse(savedVisit) : []);
    } else {
      setWishlist([]);
      setVisited([]);
    }
  }, [user]);

  // Helper to save lists to localStorage
  const saveWishlist = (newList) => {
    if (user && user.email) {
      setWishlist(newList);
      localStorage.setItem(`wanderlog_wishlist_${user.email}`, JSON.stringify(newList));
    }
  };

  const saveVisited = (newList) => {
    if (user && user.email) {
      setVisited(newList);
      localStorage.setItem(`wanderlog_visited_${user.email}`, JSON.stringify(newList));
    }
  };

  /**
   * Toggle Wishlist state
   */
  const toggleWishlist = (cca3) => {
    if (!cca3) return;
    const code = cca3.toUpperCase();
    if (wishlist.includes(code)) {
      saveWishlist(wishlist.filter(c => c !== code));
    } else {
      saveWishlist([...wishlist, code]);
    }
  };

  /**
   * Toggle Visited state
   */
  const toggleVisited = (cca3) => {
    if (!cca3) return;
    const code = cca3.toUpperCase();
    if (visited.includes(code)) {
      saveVisited(visited.filter(c => c !== code));
    } else {
      // If marking as visited, we can also remove from wishlist to make it satisfying!
      saveVisited([...visited, code]);
      if (wishlist.includes(code)) {
        saveWishlist(wishlist.filter(c => c !== code));
      }
    }
  };

  /**
   * Check if in Wishlist
   */
  const inWishlist = (cca3) => {
    if (!cca3) return false;
    return wishlist.includes(cca3.toUpperCase());
  };

  /**
   * Check if in Visited list
   */
  const inVisited = (cca3) => {
    if (!cca3) return false;
    return visited.includes(cca3.toUpperCase());
  };

  /**
   * Reorder Wishlist (for native HTML5 drag and drop)
   */
  const reorderWishlist = (draggedIndex, hoveredIndex) => {
    const listCopy = [...wishlist];
    const draggedItem = listCopy[draggedIndex];
    listCopy.splice(draggedIndex, 1);
    listCopy.splice(hoveredIndex, 0, draggedItem);
    saveWishlist(listCopy);
  };

  const value = {
    wishlist,
    visited,
    toggleWishlist,
    toggleVisited,
    inWishlist,
    inVisited,
    reorderWishlist,
  };

  return (
    <BucketListContext.Provider value={value}>
      {children}
    </BucketListContext.Provider>
  );
}
export default BucketListContext;
