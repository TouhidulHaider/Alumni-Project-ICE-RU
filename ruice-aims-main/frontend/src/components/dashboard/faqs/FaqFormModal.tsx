"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { FaqType } from "@/types/faqs.types";
import { uploadToCloudinary } from "@/lib/handleImageUpload";

const faqSchema = z.object({
  question: z.string().min(5, "Question must be at least 5 characters"),
  answer: z.string().min(10, "Answer must be at least 10 characters"),
});

type FaqFormData = z.infer<typeof faqSchema>;

type Props = {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: FaqFormData & { icon: { public_id: string; url: string } }, id?: string) => void;
  initialData?: FaqType | null;
};

const FaqFormModal = ({ open, onClose, onSubmit, initialData }: Props) => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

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
      reset({
        question: initialData?.question ?? "",
        answer: initialData?.answer ?? "",
      });

      setPreview(initialData?.icon?.url ?? "/faq-icon.png");
      setFile(null);
    }
  }, [open, initialData, reset]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
    }
  };

  const submit = async (data: FaqFormData) => {
    let uploaded = null;
    let imageUrl = initialData?.icon?.url;
    let public_id = initialData?.icon?.public_id;

    if (file) {
      try {
        setUploading(true);
        uploaded = await uploadToCloudinary(file);
        setUploading(false);
        imageUrl = uploaded.url;
        public_id = uploaded.public_id;
      } catch (err) {
        setUploading(false);
        alert("Image upload failed");
        return;
      }
    }

    if (!imageUrl || !public_id) {
      imageUrl = "/faq-icon.png";
      public_id = "faq_default_icon";
    }

    onSubmit(
      {
        ...data,
        icon: {
          url: imageUrl,
          public_id,
        },
      },
      initialData?._id
    );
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

          <div>
            <input type="file" accept="image/*" onChange={handleImageChange} />
            {preview && (
              <Image
                src={preview}
                alt="FAQ Icon Preview"
                width={50}
                height={50}
                className="rounded-lg mt-2 object-cover"
              />
            )}
          </div>

          <Button type="submit" disabled={isSubmitting || uploading} className="w-full">
            {uploading ? "Uploading..." : initialData ? "Update" : "Create"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default FaqFormModal;
