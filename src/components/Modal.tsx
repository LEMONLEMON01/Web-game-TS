import { useState, useEffect } from "react";
import Button from "../components/Button.tsx";
import MenuItem from "../components/MenuItem.tsx";
import AddItem from "../components/AddItem.tsx";

interface modal {
  onClose: () => void;
  isOpen: boolean;
  onSelectFood: (itemName: string, fulfillment: number) => void;
}

interface MenuItemData {
  id: number;
  name: string;
  fulfillment: number;
}

const Modal = ({ onClose, isOpen, onSelectFood }: modal) => {
  const [menuItems, setMenuItems] = useState<MenuItemData[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchMenuItems();
    }
  }, [isOpen]);

  const fetchMenuItems = async () => {
    setLoading(true);
    try {
      console.log("Fetching menu items...");
      const response = await fetch("http://localhost:5000/api/data");
      const result = await response.json();
      console.log("Fetched items:", result);
      setMenuItems(result);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  const handleAddItem = async (item: { name: string; fulfillment: number }) => {
      const response = await fetch("http://localhost:5000/data", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: item.name,
          fulfillment: item.fulfillment
        })
      });
      
      const savedItem = await response.json();
      
      setMenuItems(prevItems => [...prevItems, savedItem]);
      setShowAddForm(false);
      
  };

  const handleMenuItemClick = (item: MenuItemData) => {
    onSelectFood(item.name, item.fulfillment);
    onClose();
  };

  if (!isOpen) {
    return null;
  }

  return (
    <>
      <div className="fixed inset-0 flex item-center justify-center z-50 rounded-xl bg-opacity-50 font-nunito">
        <div className="inset-0 fixed backdrop-blur-sm bg-black/50" />

        <div className="relative flex flex-col bg-white rounded-xl justify-center item-center shadow-sm p-6 z-50 max-w-md w-full">
          <div className="flex flex-col gap-5">
            <h2>Choose your food:</h2>

            {loading ? (
              <div className="text-center py-4">Loading menu...</div>
            ) : (
              <div className="flex flex-col gap-4">
                {menuItems.map((item) => (
                  <MenuItem
                    key={item.id}
                    id={item.id}
                    title={`${item.name} (+${item.fulfillment} food)`}
                    onClick={() => handleMenuItemClick(item)}
                  />
                ))}
              </div>
            )}

            <div className="h-5 flex flex-row gap-4">
              <Button
                color="primary"
                size="middle"
                title="Add"
                onClick={() => setShowAddForm(true)}
              />
              <Button
                color="secondary"
                size="middle"
                title="Cancel"
                onClick={onClose}
              />
            </div>
          </div>
        </div>
      </div>

      <AddItem
        isOpen={showAddForm}
        onClose={() => setShowAddForm(false)}
        onAddItem={handleAddItem}
      />
    </>
  );
};

export default Modal;