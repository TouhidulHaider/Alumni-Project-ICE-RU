import Image from "next/image";
import React from "react";

import type { FaqType } from "@/types/faqs.types";

type Props = {
  faq: FaqType;
  onDelete?: (id: string) => void;
  onEdit?: (id: string) => void;
};

const FaqCard = ({ faq, onDelete, onEdit }: Props) => {
  return (
    <div className="p-6 bg-white rounded-2xl shadow-md border hover:shadow-lg transition">
      <Image src={faq.icon.url} alt={faq.icon.public_id} width={50} height={50} />
      <h3 className="text-xl font-semibold my-2 text-[#13263c]">{faq.question}</h3>
      <p className="text-sm text-[#7E8299] mb-4">{faq.answer}</p>
      {(onEdit || onDelete) && (
        <div className="flex gap-4">
          {onEdit && (
            <button
              onClick={() => onEdit(faq._id)}
              className="text-blue-600 hover:underline text-sm"
            >
              Edit
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(faq._id)}
              className="text-red-600 hover:underline text-sm"
            >
              Delete
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default FaqCard;
