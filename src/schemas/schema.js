import { z } from "zod";

export const User = z.object({
  name: z.string().min(1).max(100),
  isOnline: z.boolean().default(false),
  isAdmin: z.boolean().default(false),
});
