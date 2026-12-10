import type { ComponentProps } from "react";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";

type LinkButtonProps = ComponentProps<"a"> & Pick<NonNullable<Parameters<typeof buttonVariants>[0]>, "variant" | "size">;

export function LinkButton({ variant, size, className, ...props }: LinkButtonProps) {
  return <a data-slot="button" className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
