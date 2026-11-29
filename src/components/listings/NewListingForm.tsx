"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import { clsx } from "clsx";

const schema = z.object({
  listing_type: z.enum(["supply", "demand", "transport"]),
  title: z.string().min(5, "Title must be at least 5 characters"),
  material_category: z.string().min(1, "Select a material type"),
  material_description: z.string().optional(),
  volume_m3: z.coerce.number().positive("Volume must be positive"),
  price_per_unit: z.coerce.number().min(0, "Price cannot be negative"),
  price_negotiable: z.boolean().default(false),
  transport_included: z.boolean().default(false),
  available_from: z.string().min(1, "Select available from date"),
  available_until: z.string().optional(),
  suburb: z.string().min(2, "Enter your suburb"),
  lat: z.coerce.number(),
  lng: z.coerce.number(),
});