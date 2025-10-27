"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { FaqType } from "@/types/faqs.types";

const faqSchema = z.object({
  question: z.string().min(5, "Question must be at least 5 characters"),
  answer: z.string().min(10, "Answer must be at least 10 characters"),
});

type FaqFormData = z.infer<typeof faqSchema>;

type Props = {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: FaqFormData, id?: string) => void;
  initialData?: FaqType | null;
};

const FaqFormModal = ({ open, onClose, onSubmit, initialData }: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FaqFormData>({
    resolver: zodResolver(faqSchema),
    defaultValues: {
      question: "",
      answer: "",
    },
  });

  useEffect(() => {
    if (open) {
      // ✅ Reset form when modal opens based on `initialData`
      reset({
        question: initialData?.question ?? "",
        answer: initialData?.answer ?? "",
      });
    }
  }, [open, initialData, reset]);

  const submit = (data: FaqFormData) => {
    onSubmit(data, initialData?._id);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{initialData ? "Edit FAQ" : "Add FAQ"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(submit)} className="space-y-4">
          <div>
            <Input {...register("question")} placeholder="FAQ question" />
            {errors.question && <p className="text-sm text-red-500">{errors.question.message}</p>}
          </div>
          <div>
            <Textarea {...register("answer")} placeholder="FAQ answer" />
            {errors.answer && <p className="text-sm text-red-500">{errors.answer.message}</p>}
          </div>
          <Button type="submit" disabled={isSubmitting} className="w-full">
            {initialData ? "Update" : "Create"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default FaqFormModal;
