"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { ShoppingCart, Menu, X, Plus, Minus, Trash2, ArrowRight, User } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export const Header: React.FC = () => {
  const pathname = usePathname();
  const {
    cart,
    subscription,
    isCartOpen,
    toggleCart,
    updateQuantity,
    removeFromCart,
    setSubscription,
    cartTotal,
    clearCart,
  } = useCart();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "details" | "success">("cart");
  const [shippingDetails, setShippingDetails] = useState({
    name: "",
    phone: "",
    address: "",
    city: "Nellore",
    pincode: "524003",
  });

  const [user, setUser] = useState<any>(null);
  const [userRole, setUserRole] = useState<string>("customer");

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        supabase
          .from("profiles")
          .select("role")
          .eq("id", session.user.id)
          .single()
          .then(({ data }) => {
            if (data) setUserRole((data as any).role);
          });
      }
    });

    const { data: { subscription: authListener } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        supabase
          .from("profiles")
          .select("role")
          .eq("id", session.user.id)
          .single()
          .then(({ data }) => {
            if (data) setUserRole((data as any).role);
          });
      } else {
        setUserRole("customer");
      }
    });

    return () => authListener.unsubscribe();
  }, []);


  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "Subscriptions", href: "/subscriptions" },
    { label: "What are Microgreens?", href: "/what-are-microgreens" },
    { label: "About Us", href: "/about" },
    { label: "Blogs", href: "/blogs" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ];

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0) + (subscription ? 1 : 0);

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      alert("Please login to complete your checkout.");
      window.location.href = `/auth?next=${encodeURIComponent(pathname)}`;
      return;
    }

    if (!shippingDetails.name || !shippingDetails.phone || !shippingDetails.address || !shippingDetails.pincode) {
      alert("Please fill in all details.");
      return;
    }

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map(i => ({ id: i.id, name: i.name, price: i.price, quantity: i.quantity, size: i.size })),
          delivery_name: shippingDetails.name,
          delivery_phone: shippingDetails.phone,
          delivery_address: shippingDetails.address,
          delivery_pincode: shippingDetails.pincode,
          payment_method: "cod",
        }),
      });

      if (res.ok) {
        clearCart();
        setCheckoutStep("success");
      } else {
        const errData = await res.json();
        alert(errData.error || "Order placement failed");
      }
    } catch (err) {
      console.error(err);
      alert("Checkout failed. Check your internet connection.");
    }
  };

  const resetCheckout = () => {
    setCheckoutStep("cart");
    toggleCart(false);
  };

  return (
    <>
      {/* Top Banner */}

      {/* Main Header */}
      <div className="sticky top-0 z-40 w-full px-4 sm:px-6 lg:px-8 pt-4 pb-2 bg-transparent transition-all duration-300">
        <header className="max-w-[90rem] 2xl:max-w-[95rem] mx-auto h-20 px-6 sm:px-8 bg-[#0c2415]/95 backdrop-blur-md rounded-2xl border border-emerald-900/30 shadow-[0_12px_40px_-12px_rgba(6,20,11,0.5)] flex items-center justify-between transition-all duration-300">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <img src="/logoa.png" alt="FarmHour Logo" className="h-14 md:h-16 object-contain rounded-lg" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-bold tracking-wide transition-all duration-200 ${isActive
                    ? "text-brand-secondary border-b-2 border-brand-secondary pb-1"
                    : "text-emerald-100 hover:text-brand-secondary"
                    }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Cart & Menu Actions */}
          <div className="flex items-center gap-4">
            {user ? (
              <Link
                href={userRole === "admin" ? "/admin" : userRole === "delivery_partner" ? "/delivery" : "/profile"}
                className="hidden md:flex items-center gap-1.5 px-4 py-2 border border-brand-secondary/20 hover:border-brand-secondary text-brand-secondary text-xs font-bold rounded-xl transition-all"
              >
                <User className="w-3.5 h-3.5" />
                {userRole === "admin" ? "Dashboard" : userRole === "delivery_partner" ? "My Runs" : "My Account"}
              </Link>
            ) : (
              <Link
                href="/auth"
                className="hidden md:inline-block text-xs font-bold text-emerald-100 hover:text-brand-secondary transition-all"
              >
                Sign In
              </Link>
            )}

            <button
              onClick={() => toggleCart(true)}
              className="relative p-2.5 rounded-full hover:bg-emerald-900/30 text-emerald-100 transition-colors duration-200"
              aria-label="Open Shopping Cart"
            >
              <ShoppingCart className="w-6 h-6 text-brand-secondary" />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 rounded-full bg-brand-accent text-brand-primary text-[10px] font-extrabold flex items-center justify-center border border-[#0c2415] animate-fade-in">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden p-2.5 rounded-full hover:bg-emerald-900/30 text-emerald-100 transition-colors duration-200"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <Link
              href="/subscriptions"
              className="hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-brand-primary hover:bg-brand-primaryDark text-white text-sm font-bold shadow-md hover:shadow-lg transition-all duration-300"
            >
              Subscribe Now
            </Link>
          </div>
        </header>
      </div>

      {/* Mobile Drawer Navigation */}
      {
        isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 xl:hidden">
            {/* Overlay */}
            <div
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            ></div>
            <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white p-6 shadow-2xl flex flex-col justify-between border-l border-slate-100">
              <div>
                <div className="flex items-center justify-between mb-8">
                  <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center bg-[#0c2415] px-3.5 py-2 rounded-xl">
                    <img src="/logoa.png" alt="FarmHour Logo" className="h-7 object-contain" />
                  </Link>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1 rounded-full hover:bg-slate-100 text-slate-500"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`text-base font-heading font-extrabold tracking-wide p-3 rounded-xl transition-all duration-200 ${pathname === link.href
                        ? "bg-brand-secondaryLight/40 text-brand-primaryDark shadow-sm"
                        : "text-brand-textDark hover:bg-slate-50 hover:pl-4"
                        }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col gap-4">
                {user ? (
                  <Link
                    href={userRole === "admin" ? "/admin" : userRole === "delivery_partner" ? "/delivery" : "/profile"}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full text-center py-3 border border-brand-primary text-brand-primary font-extrabold rounded-2xl"
                  >
                    {userRole === "admin" ? "Admin Control Panel" : userRole === "delivery_partner" ? "Delivery Dashboard" : "My Account"}
                  </Link>
                ) : (
                  <Link
                    href="/auth"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full text-center py-3 border border-brand-primary text-brand-primary font-extrabold rounded-2xl"
                  >
                    Sign In
                  </Link>
                )}

                <Link
                  href="/subscriptions"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full text-center py-4 bg-brand-primary text-white font-extrabold rounded-2xl shadow-md hover:bg-brand-primaryDark transition-all"
                >
                  Subscribe @ ₹999/mo
                </Link>
              </div>
            </div>
          </div>
        )
      }

      {/* Cart Drawer */}
      {
        isCartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Overlay */}
            <div
              className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity"
              onClick={() => toggleCart(false)}
            ></div>

            <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
              <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-slate-100">
                {/* Header */}
                <div className="px-6 py-5 bg-brand-bg border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShoppingCart className="w-5 h-5 text-brand-primary" />
                    <h3 className="font-heading text-lg font-extrabold text-brand-textDark">Your Basket</h3>
                  </div>
                  <button
                    onClick={() => toggleCart(false)}
                    className="p-1.5 rounded-full hover:bg-slate-200 text-brand-textLight"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Cart Body */}
                <div className="flex-1 overflow-y-auto px-6 py-4">
                  {checkoutStep === "cart" && (
                    <>
                      {cart.length === 0 && !subscription ? (
                        <div className="h-full flex flex-col items-center justify-center text-center py-12">
                          <div className="p-4 bg-brand-bg rounded-full text-brand-textLight mb-4">
                            <ShoppingCart className="w-12 h-12 stroke-[1.5]" />
                          </div>
                          <h4 className="font-heading text-base font-extrabold text-brand-textDark">
                            Your Basket is Empty
                          </h4>
                          <p className="text-xs text-brand-textLight mt-2 max-w-xs">
                            Fresh microgreens are harvested same day. Choose a subscription or a few single packs to get started!
                          </p>
                          <button
                            onClick={() => {
                              toggleCart(false);
                              window.location.href = "/shop";
                            }}
                            className="mt-6 px-6 py-3 bg-brand-primary hover:bg-brand-primaryDark text-white text-xs font-extrabold rounded-full shadow-md"
                          >
                            Explore Packs
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-6">
                          {/* Selected Subscription */}
                          {subscription && (
                            <div className="p-4 bg-brand-secondaryLight/30 rounded-2xl border border-brand-secondary/30 relative">
                              <button
                                onClick={() => setSubscription(null)}
                                className="absolute top-3 right-3 text-brand-textLight hover:text-red-500 transition-colors"
                                aria-label="Remove Subscription"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                              <span className="inline-block text-[10px] font-extrabold uppercase bg-brand-primary text-white px-2.5 py-1 rounded-full mb-2">
                                Best Value Subscription
                              </span>
                              <h4 className="font-heading text-base font-extrabold text-brand-textDark">
                                {subscription.name}
                              </h4>
                              <p className="text-xs text-brand-textLight mt-1">
                                {subscription.deliveries} deliveries/month (2 deliveries/week)
                              </p>
                              <div className="flex items-center justify-between mt-3 pt-3 border-t border-brand-secondary/15">
                                <span className="text-xs font-bold text-brand-primary">Priority Harvest</span>
                                <span className="text-base font-extrabold text-brand-primary">
                                  ₹{subscription.price}/month
                                </span>
                              </div>
                            </div>
                          )}

                          {/* Single Packs */}
                          {cart.map((item) => (
                            <div
                              key={item.id}
                              className="flex items-start justify-between gap-4 p-3 bg-slate-50 rounded-xl border border-slate-100"
                            >
                              <div className="flex-1">
                                <h4 className="text-sm font-bold text-brand-textDark">{item.name}</h4>
                                <p className="text-[11px] text-brand-textLight">Pack Size: {item.size}</p>
                                <div className="flex items-center gap-3 mt-2">
                                  <div className="flex items-center border border-slate-200 bg-white rounded-lg overflow-hidden">
                                    <button
                                      onClick={() => updateQuantity(item.id, -1)}
                                      className="p-1.5 hover:bg-slate-50 text-brand-textLight"
                                    >
                                      <Minus className="w-3.5 h-3.5" />
                                    </button>
                                    <span className="px-2 text-xs font-bold text-brand-textDark">{item.quantity}</span>
                                    <button
                                      onClick={() => updateQuantity(item.id, 1)}
                                      className="p-1.5 hover:bg-slate-50 text-brand-textLight"
                                    >
                                      <Plus className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                  <span className="text-xs font-bold text-brand-textDark">
                                    ₹{item.price * item.quantity}
                                  </span>
                                </div>
                              </div>
                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="p-1 text-slate-400 hover:text-red-500 transition-colors"
                                aria-label="Remove Item"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}

                  {checkoutStep === "details" && (
                    <form onSubmit={handleCheckoutSubmit} className="space-y-4 py-2">
                      <h4 className="font-heading font-extrabold text-base text-brand-textDark">
                        Delivery Address
                      </h4>
                      <p className="text-xs text-brand-textLight">
                        We deliver within hours of harvest across Nellore and Kavali only to preserve peak nutrient value.
                      </p>

                      <div>
                        <label className="block text-xs font-bold text-brand-textDark mb-1">Full Name</label>
                        <input
                          type="text"
                          required
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus-ring text-sm"
                          placeholder="John Doe"
                          value={shippingDetails.name}
                          onChange={(e) => setShippingDetails({ ...shippingDetails, name: e.target.value })}
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-brand-textDark mb-1">Mobile Number</label>
                        <input
                          type="tel"
                          required
                          pattern="[0-9]{10}"
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus-ring text-sm"
                          placeholder="10-digit mobile number"
                          value={shippingDetails.phone}
                          onChange={(e) => setShippingDetails({ ...shippingDetails, phone: e.target.value })}
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-brand-textDark mb-1">City</label>
                        <select
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus-ring text-sm bg-white"
                          value={shippingDetails.city}
                          onChange={(e) => setShippingDetails({ ...shippingDetails, city: e.target.value })}
                        >
                          <option value="Nellore">Nellore (AP)</option>
                          <option value="Kavali">Kavali (AP)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-brand-textDark mb-1">Pincode</label>
                        <input
                          type="text"
                          required
                          pattern="[0-9]{6}"
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus-ring text-sm"
                          placeholder="524003"
                          value={shippingDetails.pincode}
                          onChange={(e) => setShippingDetails({ ...shippingDetails, pincode: e.target.value })}
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-brand-textDark mb-1">
                          Delivery Address
                        </label>
                        <textarea
                          required
                          rows={3}
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus-ring text-sm"
                          placeholder="House Number, Apartment, Area, Landmark"
                          value={shippingDetails.address}
                          onChange={(e) => setShippingDetails({ ...shippingDetails, address: e.target.value })}
                        />
                      </div>

                      <div className="p-3 bg-brand-bg rounded-xl border border-slate-100 flex items-start gap-2.5">
                        <input type="checkbox" defaultChecked required className="mt-1 accent-brand-primary" />
                        <label className="text-[11px] text-brand-textLight leading-tight">
                          I confirm that my delivery address is within Nellore or Kavali city limits for same-day delivery.
                        </label>
                      </div>
                    </form>
                  )}

                  {checkoutStep === "success" && (
                    <div className="h-full flex flex-col items-center justify-center text-center py-12">
                      <div className="w-16 h-16 rounded-full bg-brand-secondaryLight/50 flex items-center justify-center text-brand-primary mb-6 border border-brand-secondary/20">
                        <svg
                          className="w-8 h-8 stroke-[3]"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-[10px] font-extrabold uppercase bg-brand-secondaryLight text-brand-primary px-3 py-1 rounded-full mb-3">
                        Order Reserved
                      </span>
                      <h4 className="font-heading text-lg font-extrabold text-brand-textDark">
                        Thank You, {shippingDetails.name}!
                      </h4>
                      <p className="text-xs text-brand-textLight mt-2 max-w-sm">
                        Our harvest manager will call you at <strong className="text-brand-textDark">{shippingDetails.phone}</strong> in a few minutes to confirm delivery slot & share payment details.
                      </p>
                      <div className="mt-6 p-4 bg-brand-bg rounded-2xl border border-slate-100 w-full text-left space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-brand-textLight">Delivery Area:</span>
                          <span className="font-bold text-brand-textDark">{shippingDetails.city}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-brand-textLight">Total Amount:</span>
                          <span className="font-extrabold text-brand-primary">₹{cartTotal}</span>
                        </div>
                      </div>
                      <button
                        onClick={resetCheckout}
                        className="mt-8 w-full py-4 bg-brand-primary hover:bg-brand-primaryDark text-white font-extrabold rounded-2xl shadow-md transition-all"
                      >
                        Return to Store
                      </button>
                    </div>
                  )}
                </div>

                {/* Footer Checkout Actions */}
                {(cart.length > 0 || subscription) && checkoutStep !== "success" && (
                  <div className="p-6 border-t border-slate-100 bg-brand-bg">
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between text-xs text-brand-textLight">
                        <span>Harvest Subtotal:</span>
                        <span>₹{cartTotal}</span>
                      </div>
                      <div className="flex justify-between text-xs text-brand-textLight">
                        <span>Delivery Charge:</span>
                        <span className="text-brand-primary font-bold">FREE</span>
                      </div>
                      <div className="flex justify-between text-sm font-extrabold text-brand-textDark pt-3 border-t border-slate-200">
                        <span>Total:</span>
                        <span className="text-brand-primary text-base">₹{cartTotal}</span>
                      </div>
                    </div>

                    {checkoutStep === "cart" && (
                      <button
                        onClick={() => setCheckoutStep("details")}
                        className="w-full py-4 bg-brand-primary hover:bg-brand-primaryDark text-white font-extrabold rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group"
                      >
                        Enter Delivery Details
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    )}

                    {checkoutStep === "details" && (
                      <div className="flex gap-3">
                        <button
                          onClick={() => setCheckoutStep("cart")}
                          className="flex-1 py-4 border border-slate-200 hover:bg-slate-50 text-brand-textDark font-bold rounded-2xl text-center text-sm"
                        >
                          Back to Cart
                        </button>
                        <button
                          onClick={handleCheckoutSubmit}
                          className="flex-[2] py-4 bg-brand-primary hover:bg-brand-primaryDark text-white font-extrabold rounded-2xl text-center shadow-md text-sm"
                        >
                          Confirm Order
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )
      }
    </>
  );
};
export default Header;
