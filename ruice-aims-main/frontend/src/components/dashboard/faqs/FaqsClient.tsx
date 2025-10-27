"use client";

import axios from "axios";
import { Plus, Loader2 } from "lucide-react";
import React, { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import type { FaqResponseType, FaqType } from "@/types/faqs.types";

import FaqCard from "./FaqCard";
import FaqFormModal from "./FaqFormModal";

const FaqClient = () => {
  const [faqs, setFaqs] = useState<FaqType[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [openModal, setOpenModal] = useState(false);
  const [editFaq, setEditFaq] = useState<FaqType | null>(null);

  const fetchFaqs = async () => {
    setLoading(true);
    try {
      const res = await axios.get<FaqResponseType>(`${process.env.NEXT_PUBLIC_API_URL}/faqs`, {
        withCredentials: true,
      });
      setFaqs(res.data.faqs || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load FAQs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFaqs();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/faqs/${id}`, {
        withCredentials: true,
      });
      setFaqs((prev) => prev.filter((faq) => faq._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete FAQ.");
    }
  };

  const handleAdd = () => {
    setEditFaq(null);
    setOpenModal(true);
  };

  const handleEdit = (id: string) => {
    const faqToEdit = faqs.find((faq) => faq._id === id);
    if (faqToEdit) {
      setEditFaq(faqToEdit);
      setOpenModal(true);
    }
  };

  const handleFormSubmit = async (
    data: { question: string; answer: string; icon: { public_id: string; url: string } },
    id?: string,
  ) => {
    try {
      if (id) {
        const res = await axios.put<{ faq: FaqType }>(
          `${process.env.NEXT_PUBLIC_API_URL}/faqs/${id}`,
          data,
          { withCredentials: true },
        );
        const updatedFaq = res.data.faq;
        setFaqs((prev) => prev.map((faq) => (faq._id === id ? updatedFaq : faq)));
      } else {
        const res = await axios.post<{ faq: FaqType }>(
          `${process.env.NEXT_PUBLIC_API_URL}/faqs`,
          data,
          { withCredentials: true },
        );
        const newFaq = res.data.faq;
        setFaqs((prevFaqs) => [newFaq, ...prevFaqs]);
      }

      setOpenModal(false);
      setEditFaq(null);
    } catch (err) {
      console.error(err);
      alert("Failed to save FAQ.");
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-4xl font-bold text-[#13263c]">FAQs</h2>
          <p className="text-[#7E8299] text-sm">Common questions asked by our community.</p>
        </div>
        <Button onClick={handleAdd} className="flex gap-2 items-center">
          <Plus size={16} />
          Add FAQ
        </Button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin text-gray-500" />
        </div>
      ) : error ? (
        <p className="text-red-500 text-center">{error}</p>
      ) : faqs.length === 0 ? (
        <p className="text-gray-500 text-center">No FAQs available.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {faqs.map((faq) => (
            <FaqCard
              key={faq._id}
              faq={faq}
              onDelete={(e) => handleDelete(faq._id)}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}

      <FaqFormModal
        open={openModal}
        onClose={() => {
          setOpenModal(false);
          setEditFaq(null);
        }}
        onSubmit={handleFormSubmit}
        initialData={editFaq}
      />
    </section>
  );
};

export default FaqClient;
