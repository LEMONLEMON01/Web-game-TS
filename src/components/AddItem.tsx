import { useState } from "react";
import Button from "./Button.tsx";
import { Input } from "./Input.tsx";

interface AddItemProps {
  isOpen: boolean;
  onClose: () => void;
  onAddItem: (item: { name: string; fulfillment: number }) => void;
}

const AddItem = ({ isOpen, onClose, onAddItem }: AddItemProps) => {
  const [itemName, setItemName] = useState("");
  const [fulfillment, setFulfillment] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (itemName.trim() && fulfillment.trim()) {
      const newItem = { 
        name: itemName, 
        fulfillment: Number(fulfillment) 
      };
      onAddItem(newItem);
      setItemName("");
      setFulfillment("");
      onClose();
    } else {
      alert("Please fill both fields");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-60">
      <div
        className="inset-0 fixed backdrop-blur-sm bg-black/50"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-xl p-6 z-60 max-w-md w-full">
        <h2 className="text-xl mb-4">Add New Food Item</h2>
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-4">
            <Input 
              placeholder="Enter food name" 
              inputType="primary"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
            />
            <Input
              placeholder="Enter fulfillment number"
              inputType="primary"
              value={fulfillment}
              onChange={(e) => setFulfillment(e.target.value)}
            />

            <div className="flex flex-row gap-4">
              <Button 
                color="primary" 
                size="middle" 
                title="Add" 
                type="submit"
              />
              <Button
                color="secondary"
                size="middle"
                title="Cancel"
                onClick={onClose}
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddItem;