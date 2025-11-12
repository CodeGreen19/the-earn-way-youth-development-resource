"use client";

import { JSX } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function ButtonWithDialog({
  buttonText,
  dialogContent,
  dialogTitle,
  disabled,
}: {
  buttonText: string;
  dialogTitle: string;
  dialogContent: JSX.Element;
  disabled?: boolean;
}) {
  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button disabled={disabled} variant="default">
            {buttonText}
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{dialogTitle}</DialogTitle>
          </DialogHeader>
          {dialogContent}
        </DialogContent>
      </form>
    </Dialog>
  );
}
