export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      products: {
        Row: {
          id: string;
          slug: string;
          name: string;
          description: string | null;
          price_inr: number;
          size_label: string;
          stock_grams: number;
          image_url: string | null;
          tag: string | null;
          is_active: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          name: string;
          description?: string | null;
          price_inr: number;
          size_label: string;
          stock_grams?: number;
          image_url?: string | null;
          tag?: string | null;
          is_active?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          name?: string;
          description?: string | null;
          price_inr?: number;
          size_label?: string;
          stock_grams?: number;
          image_url?: string | null;
          tag?: string | null;
          is_active?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
          Relationships: [];
        }
      };
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          phone: string | null;
          email: string | null;
          address_line1: string | null;
          address_line2: string | null;
          city: string;
          pincode: string | null;
          lat: number | null;
          lng: number | null;
          role: "customer" | "admin" | "delivery_partner";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          phone?: string | null;
          email?: string | null;
          address_line1?: string | null;
          address_line2?: string | null;
          city?: string;
          pincode?: string | null;
          lat?: number | null;
          lng?: number | null;
          role?: "customer" | "admin" | "delivery_partner";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string | null;
          phone?: string | null;
          email?: string | null;
          address_line1?: string | null;
          address_line2?: string | null;
          city?: string;
          pincode?: string | null;
          lat?: number | null;
          lng?: number | null;
          role?: "customer" | "admin" | "delivery_partner";
          created_at?: string;
          updated_at?: string;
          Relationships: [];

        }
      };
      delivery_partners: {
        Row: {
          id: string;
          profile_id: string | null;
          partner_name: string;
          phone: string;
          vehicle_type: "bike" | "cycle" | "auto";
          zone: string;
          max_deliveries: number;
          is_active: boolean;
          is_available: boolean;
          current_lat: number | null;
          current_lng: number | null;
          last_seen: string | null;
          total_deliveries: number;
          rating: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          profile_id?: string | null;
          partner_name: string;
          phone: string;
          vehicle_type?: "bike" | "cycle" | "auto";
          zone: string;
          max_deliveries?: number;
          is_active?: boolean;
          is_available?: boolean;
          current_lat?: number | null;
          current_lng?: number | null;
          last_seen?: string | null;
          total_deliveries?: number;
          rating?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          profile_id?: string | null;
          partner_name?: string;
          phone?: string;
          vehicle_type?: "bike" | "cycle" | "auto";
          zone?: string;
          max_deliveries?: number;
          is_active?: boolean;
          is_available?: boolean;
          current_lat?: number | null;
          current_lng?: number | null;
          last_seen?: string | null;
          total_deliveries?: number;
          rating?: number;
          created_at?: string;
          Relationships: [];
        };
      };
      feedback: {
        Row: {
          id: string;
          order_id: string;
          customer_id: string;
          product_rating: number;
          delivery_rating: number;
          comment: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          order_id: string;
          customer_id: string;
          product_rating: number;
          delivery_rating: number;
          comment?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          order_id?: string;
          customer_id?: string;
          product_rating?: number;
          delivery_rating?: number;
          comment?: string | null;
          created_at?: string;
          Relationships: [];
        }
      };
      orders: {
        Row: {
          id: string;
          order_number: string;
          customer_id: string | null;
          status:
          | "pending"
          | "confirmed"
          | "preparing"
          | "assigned"
          | "out_for_delivery"
          | "delivered"
          | "failed"
          | "cancelled"
          | "refunded";
          order_type: "one_time" | "subscription";
          subtotal_paise: number;
          discount_paise: number;
          delivery_fee_paise: number;
          total_paise: number;
          delivery_name: string | null;
          delivery_phone: string | null;
          delivery_address: string | null;
          delivery_city: string | null;
          delivery_pincode: string | null;
          delivery_lat: number | null;
          delivery_lng: number | null;
          delivery_zone: string | null;
          payment_method: "razorpay" | "cod" | "wallet" | null;
          payment_status: "pending" | "paid" | "failed" | "refunded";
          razorpay_order_id: string | null;
          razorpay_payment_id: string | null;
          scheduled_delivery_date: string | null;
          scheduled_delivery_slot: "morning" | "evening";
          assigned_partner_id: string | null;
          delivery_run_id: string | null;
          sequence_in_run: number | null;
          delivered_at: string | null;
          delivery_photo_url: string | null;
          delivery_notes: string | null;
          special_instructions: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          order_number?: string;
          customer_id?: string | null;
          status?:
          | "pending"
          | "confirmed"
          | "preparing"
          | "assigned"
          | "out_for_delivery"
          | "delivered"
          | "failed"
          | "cancelled"
          | "refunded";
          order_type?: "one_time" | "subscription";
          subtotal_paise: number;
          discount_paise?: number;
          delivery_fee_paise?: number;
          total_paise: number;
          delivery_name?: string | null;
          delivery_phone?: string | null;
          delivery_address?: string | null;
          delivery_city?: string | null;
          delivery_pincode?: string | null;
          delivery_lat?: number | null;
          delivery_lng?: number | null;
          delivery_zone?: string | null;
          payment_method?: "razorpay" | "cod" | "wallet" | null;
          payment_status?: "pending" | "paid" | "failed" | "refunded";
          razorpay_order_id?: string | null;
          razorpay_payment_id?: string | null;
          scheduled_delivery_date?: string | null;
          scheduled_delivery_slot?: "morning" | "evening";
          assigned_partner_id?: string | null;
          delivery_run_id?: string | null;
          sequence_in_run?: number | null;
          delivered_at?: string | null;
          delivery_photo_url?: string | null;
          delivery_notes?: string | null;
          special_instructions?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          order_number?: string;
          customer_id?: string | null;
          status?:
          | "pending"
          | "confirmed"
          | "preparing"
          | "assigned"
          | "out_for_delivery"
          | "delivered"
          | "failed"
          | "cancelled"
          | "refunded";
          order_type?: "one_time" | "subscription";
          subtotal_paise?: number;
          discount_paise?: number;
          delivery_fee_paise?: number;
          total_paise?: number;
          delivery_name?: string | null;
          delivery_phone?: string | null;
          delivery_address?: string | null;
          delivery_city?: string | null;
          delivery_pincode?: string | null;
          delivery_lat?: number | null;
          delivery_lng?: number | null;
          delivery_zone?: string | null;
          payment_method?: "razorpay" | "cod" | "wallet" | null;
          payment_status?: "pending" | "paid" | "failed" | "refunded";
          razorpay_order_id?: string | null;
          razorpay_payment_id?: string | null;
          scheduled_delivery_date?: string | null;
          scheduled_delivery_slot?: "morning" | "evening";
          assigned_partner_id?: string | null;
          delivery_run_id?: string | null;
          sequence_in_run?: number | null;
          delivered_at?: string | null;
          delivery_photo_url?: string | null;
          delivery_notes?: string | null;
          special_instructions?: string | null;
          created_at?: string;
          updated_at?: string;
          Relationships: [];
        };
      };
      order_items: {
        Row: {
          id: string;
          order_id: string | null;
          product_id: string | null;
          product_name: string;
          quantity: number;
          unit_price_paise: number;
          total_price_paise: number;
        };
        Insert: {
          id?: string;
          order_id?: string | null;
          product_id?: string | null;
          product_name: string;
          quantity: number;
          unit_price_paise: number;
          total_price_paise: number;
        };
        Update: {
          id?: string;
          order_id?: string | null;
          product_id?: string | null;
          product_name?: string;
          quantity?: number;
          unit_price_paise?: number;
          total_price_paise?: number;
          Relationships: [];
        };
      };
      subscriptions: {
        Row: {
          id: string;
          customer_id: string | null;
          plan_id: string;
          plan_name: string;
          price_paise: number;
          deliveries_per_month: number;
          status: "pending_payment" | "active" | "paused" | "cancelled" | "expired";
          current_period_start: string | null;
          current_period_end: string | null;
          next_billing_date: string | null;
          delivery_days: string[];
          preferred_slot: "morning" | "evening";
          current_rotation_index: number;
          razorpay_subscription_id: string | null;
          deliveries_remaining: number | null;
          total_deliveries_made: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          customer_id?: string | null;
          plan_id: string;
          plan_name: string;
          price_paise: number;
          deliveries_per_month: number;
          status?: "pending_payment" | "active" | "paused" | "cancelled" | "expired";
          current_period_start?: string | null;
          current_period_end?: string | null;
          next_billing_date?: string | null;
          delivery_days?: string[];
          preferred_slot?: "morning" | "evening";
          current_rotation_index?: number;
          razorpay_subscription_id?: string | null;
          deliveries_remaining?: number | null;
          total_deliveries_made?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          customer_id?: string | null;
          plan_id?: string;
          plan_name?: string;
          price_paise?: number;
          deliveries_per_month?: number;
          status?: "pending_payment" | "active" | "paused" | "cancelled" | "expired";
          current_period_start?: string | null;
          current_period_end?: string | null;
          next_billing_date?: string | null;
          delivery_days?: string[];
          preferred_slot?: "morning" | "evening";
          current_rotation_index?: number;
          razorpay_subscription_id?: string | null;
          deliveries_remaining?: number | null;
          total_deliveries_made?: number;
          created_at?: string;
          updated_at?: string;
          Relationships: [];
        };
      };
      delivery_runs: {
        Row: {
          id: string;
          run_date: string;
          zone: string;
          slot: "morning" | "evening";
          partner_id: string | null;
          status: "pending" | "assigned" | "in_progress" | "completed" | "failed";
          total_stops: number;
          total_distance_km: number | null;
          estimated_duration_min: number | null;
          optimized_route: Json | null;
          started_at: string | null;
          completed_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          run_date: string;
          zone: string;
          slot: "morning" | "evening";
          partner_id?: string | null;
          status?: "pending" | "assigned" | "in_progress" | "completed" | "failed";
          total_stops?: number;
          total_distance_km?: number | null;
          estimated_duration_min?: number | null;
          optimized_route?: Json | null;
          started_at?: string | null;
          completed_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          run_date?: string;
          zone?: string;
          slot?: "morning" | "evening";
          partner_id?: string | null;
          status?: "pending" | "assigned" | "in_progress" | "completed" | "failed";
          total_stops?: number;
          total_distance_km?: number | null;
          estimated_duration_min?: number | null;
          optimized_route?: Json | null;
          started_at?: string | null;
          completed_at?: string | null;
          created_at?: string;
          Relationships: [];
        };
      };
      Views: {
        [_ in never]: never;
      };
      Functions: {
        [_ in never]: never;
      };
      Enums: {
        [_ in never]: never;
      };
      CompositeTypes: {
        [_ in never]: never;
      };
    };
  }
}
