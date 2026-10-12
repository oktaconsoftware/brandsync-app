"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";

const CartContext = createContext(null);

function parsePrice(val) {
  if (val === null || val === undefined) return 0;
  if (typeof val === "number") return isNaN(val) ? 0 : Math.round(val);
  const str = String(val).replace(/,/g, "");
  const match = str.match(/\d+(\.\d+)?/);
  return match ? Math.round(parseFloat(match[0])) : 0;
}

function generateCartToken() {
  return `cart_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function CartProvider({ children, business, items: initialItems = [], theme = "hospitality-luxury" }) {
  const businessId = business?.id;

  const [cartToken, setCartToken] = useState("");
  const [items, setItems] = useState([]);
  const [customerDetails, setCustomerDetails] = useState({
    name: "",
    phone: "",
    address: "",
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeModalItem, setActiveModalItem] = useState(null);
  const [orderSuccess, setOrderSuccess] = useState(null);
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);
  const [orderError, setOrderError] = useState("");

  // Initialize cart token & load saved customer info from localStorage
  useEffect(() => {
    if (!businessId) return;

    const tokenKey = `bs_cart_token_${businessId}`;
    const customerKey = `bs_customer_${businessId}`;
    const cartItemsKey = `bs_cart_items_${businessId}`;

    let token = localStorage.getItem(tokenKey);
    if (!token) {
      token = generateCartToken();
      localStorage.setItem(tokenKey, token);
    }
    setCartToken(token);

    // Restore saved customer details
    try {
      const savedCustomer = localStorage.getItem(customerKey);
      if (savedCustomer) {
        const parsed = JSON.parse(savedCustomer);
        if (parsed && typeof parsed === "object") {
          setCustomerDetails({
            name: parsed.name || "",
            phone: parsed.phone || "",
            address: parsed.address || "",
          });
        }
      }
    } catch (e) {
      console.warn("Failed to parse customer details from localStorage", e);
    }

    // Restore saved cart items
    try {
      const savedItems = localStorage.getItem(cartItemsKey);
      if (savedItems) {
        const parsed = JSON.parse(savedItems);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch (e) {
      console.warn("Failed to parse cart items from localStorage", e);
    }
  }, [businessId]);

  // Persist cart items to localStorage & sync with server
  const saveCartItems = useCallback(
    (newItems, updatedCustomer = null) => {
      setItems(newItems);
      if (!businessId) return;

      const cartItemsKey = `bs_cart_items_${businessId}`;
      localStorage.setItem(cartItemsKey, JSON.stringify(newItems));

      const customerToSave = updatedCustomer || customerDetails;
      if (cartToken) {
        // Sync in background to database
        fetch("/api/ecommerce/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "save",
            businessId,
            cartToken,
            customerName: customerToSave.name,
            customerPhone: customerToSave.phone,
            customerAddress: customerToSave.address,
            items: newItems,
          }),
        }).catch((err) => {
          console.warn("[CartSync Background Error]", err);
        });
      }
    },
    [businessId, cartToken, customerDetails]
  );

  // Update & persist customer details
  const updateCustomerDetails = useCallback(
    (details) => {
      const updated = {
        name: details.name !== undefined ? details.name : customerDetails.name,
        phone: details.phone !== undefined ? details.phone : customerDetails.phone,
        address: details.address !== undefined ? details.address : customerDetails.address,
      };
      setCustomerDetails(updated);
      if (businessId) {
        localStorage.setItem(`bs_customer_${businessId}`, JSON.stringify(updated));
      }
      return updated;
    },
    [businessId, customerDetails]
  );

  // Open / Close Add to Cart Modal
  const openAddToCart = useCallback((item, type = "product") => {
    setActiveModalItem({ item, type });
  }, []);

  const closeAddToCart = useCallback(() => {
    setActiveModalItem(null);
  }, []);

  // Add Item to Cart
  const addToCart = useCallback(
    ({ item, type = "product", quantity = 1, customerInfo }) => {
      if (!item) return;

      let currentCustomer = customerDetails;
      if (customerInfo) {
        currentCustomer = updateCustomerDetails(customerInfo);
      }

      const unitPrice = parsePrice(item.price);
      const qty = Math.max(1, Number(quantity) || 1);
      const itemId = item.id || item.title;

      setItems((prevItems) => {
        const existingIndex = prevItems.findIndex(
          (pi) => pi.id === itemId && pi.type === type
        );

        let updatedList;
        if (existingIndex > -1) {
          updatedList = [...prevItems];
          const existing = updatedList[existingIndex];
          const newQty = existing.quantity + qty;
          updatedList[existingIndex] = {
            ...existing,
            quantity: newQty,
            total: existing.priceNumeric * newQty,
          };
        } else {
          const newItem = {
            id: itemId,
            type,
            title: item.title || (type === "service" ? "Service" : "Product"),
            price: item.price || "",
            priceNumeric: unitPrice,
            imageUrl: item.imageUrl || "",
            quantity: qty,
            total: unitPrice * qty,
          };
          updatedList = [...prevItems, newItem];
        }

        saveCartItems(updatedList, currentCustomer);
        return updatedList;
      });

      closeAddToCart();
      setIsCartOpen(true);
    },
    [customerDetails, updateCustomerDetails, saveCartItems, closeAddToCart]
  );

  // Update item quantity
  const updateQuantity = useCallback(
    (itemId, type, delta) => {
      setItems((prevItems) => {
        const updatedList = prevItems
          .map((item) => {
            if (item.id === itemId && item.type === type) {
              const newQty = item.quantity + delta;
              if (newQty <= 0) return null;
              return {
                ...item,
                quantity: newQty,
                total: item.priceNumeric * newQty,
              };
            }
            return item;
          })
          .filter(Boolean);

        saveCartItems(updatedList);
        return updatedList;
      });
    },
    [saveCartItems]
  );

  // Remove item from cart
  const removeItem = useCallback(
    (itemId, type) => {
      setItems((prevItems) => {
        const updatedList = prevItems.filter(
          (item) => !(item.id === itemId && item.type === type)
        );
        saveCartItems(updatedList);
        return updatedList;
      });
    },
    [saveCartItems]
  );

  // Clear entire cart
  const clearCart = useCallback(() => {
    setItems([]);
    if (businessId) {
      localStorage.removeItem(`bs_cart_items_${businessId}`);
    }
  }, [businessId]);

  // Toggle / Open / Close Cart Drawer
  const toggleCart = useCallback(() => setIsCartOpen((prev) => !prev), []);
  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  // Cart summary calculations
  const totalItemCount = useMemo(
    () => items.reduce((sum, item) => sum + (item.quantity || 0), 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + (item.total || (item.priceNumeric * item.quantity)), 0),
    [items]
  );

  const grandTotal = subtotal;

  // Place Order
  const placeOrder = useCallback(
    async (overrideCustomer = null) => {
      const finalCustomer = overrideCustomer || customerDetails;
      if (!businessId) {
        setOrderError("Business configuration is missing.");
        return;
      }

      if (!finalCustomer.name?.trim() || !finalCustomer.phone?.trim() || !finalCustomer.address?.trim()) {
        setOrderError("Please provide your Name, Mobile Number, and Delivery Address.");
        return;
      }

      if (items.length === 0) {
        setOrderError("Your cart is empty.");
        return;
      }

      setIsSubmittingOrder(true);
      setOrderError("");

      try {
        const res = await fetch("/api/ecommerce/order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            businessId,
            cartToken,
            customerName: finalCustomer.name.trim(),
            customerPhone: finalCustomer.phone.trim(),
            customerAddress: finalCustomer.address.trim(),
            items,
          }),
        });

        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.error || "Failed to place order.");
        }

        // Order placed successfully!
        clearCart();
        // Generate new token for subsequent cart sessions
        const newToken = generateCartToken();
        setCartToken(newToken);
        if (businessId) {
          localStorage.setItem(`bs_cart_token_${businessId}`, newToken);
        }

        setOrderSuccess({
          order: data.order,
          whatsappUrl: data.whatsappUrl,
          whatsappMessage: data.whatsappMessage,
          businessName: business?.businessName || "Business",
        });
        setIsCartOpen(false);

        // Try opening WhatsApp link
        if (data.whatsappUrl) {
          window.open(data.whatsappUrl, "_blank");
        }
      } catch (err) {
        console.error("Order submission failed:", err);
        setOrderError(err.message || "Failed to place order. Please try again.");
      } finally {
        setIsSubmittingOrder(false);
      }
    },
    [businessId, cartToken, customerDetails, items, clearCart, business]
  );

  const closeOrderSuccess = useCallback(() => {
    setOrderSuccess(null);
  }, []);

  const value = {
    theme,
    business,
    cartToken,
    items,
    customerDetails,
    updateCustomerDetails,
    isCartOpen,
    activeModalItem,
    openAddToCart,
    closeAddToCart,
    addToCart,
    updateQuantity,
    removeItem,
    clearCart,
    toggleCart,
    openCart,
    closeCart,
    totalItemCount,
    subtotal,
    grandTotal,
    placeOrder,
    isSubmittingOrder,
    orderError,
    orderSuccess,
    closeOrderSuccess,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// Fallback hook that safely returns no-op functions if outside CartProvider
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    return {
      theme: "hospitality-luxury",
      business: null,
      cartToken: "",
      items: [],
      customerDetails: { name: "", phone: "", address: "" },
      updateCustomerDetails: () => {},
      isCartOpen: false,
      activeModalItem: null,
      openAddToCart: () => {},
      closeAddToCart: () => {},
      addToCart: () => {},
      updateQuantity: () => {},
      removeItem: () => {},
      clearCart: () => {},
      toggleCart: () => {},
      openCart: () => {},
      closeCart: () => {},
      totalItemCount: 0,
      subtotal: 0,
      grandTotal: 0,
      placeOrder: async () => {},
      isSubmittingOrder: false,
      orderError: "",
      orderSuccess: null,
      closeOrderSuccess: () => {},
    };
  }
  return ctx;
}
