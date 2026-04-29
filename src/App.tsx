import "./App.css";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CheckCircle, TrashIcon, Undo2Icon } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { useEffect, useState } from "react";

type Items = { item: string; amount: number; check: boolean };

function App() {
  const [item, setItem] = useState("");
  const [amount, setAmount] = useState<number>(0);
  const [items, setItems] = useState<Items[]>([]);

  useEffect(() => {
    const LsItems = localStorage.getItem("items");
    console.log(amount);
    if (LsItems) {
      setItems(JSON.parse(LsItems));
    }
  }, []);

  function addItemHandle() {
    console.log(amount);
    if (item === "" && amount === 0) {
      console.log(amount);
      toast.error("Alle Felder ausfüllen");
      return;
    }
    const exists = items.some(
      (el) => el.item.trim().toLowerCase() === item.trim().toLowerCase(),
    );

    if (exists) {
      toast.error("Der Artikel schon hinzugefügt");
      setItem("");
      setAmount(0);
      return;
    }

    const newItems = [{ item: item, amount: amount, check: false }, ...items];
    setItems(newItems);

    localStorage.setItem("items", JSON.stringify(newItems));

    toast("Erfolgreich hinzugefügt");
    setItem("");
    setAmount(0);
  }

  function checkOffHandle(index: number) {
    const clickedItem = items[index];
    clickedItem.check = true;
    const newItems = items.filter((_, ind) => ind !== index);
    newItems.push(clickedItem);
    localStorage.setItem("items", JSON.stringify(newItems));
    setItems(newItems);
  }

  function deleteHandle(index: number) {
    const newItems = items.filter((_, ind) => ind !== index);
    localStorage.setItem("items", JSON.stringify(newItems));
    setItems(newItems);
  }

  function undoHandle(index: number) {
    const clickedItem = items[index];
    clickedItem.check = false;
    const newItems = items.filter((_, ind) => ind !== index);
    newItems.unshift(clickedItem);
    localStorage.setItem("items", JSON.stringify(newItems));
    setItems(newItems);
  }

  return (
    <div className="flex flex-col justify-center items-center mt-8 w-2xl mx-auto">
      <p className="font-bold text-3xl">
        Einkaufsliste <br />
      </p>
      <div className="flex flex-row mt-4">
        <Input
          placeholder="Produkt eingeben"
          className="w-6/7"
          value={item}
          onChange={(e) => setItem(e.target.value)}
        />
        <Input
          type="number"
          className="w-1/7"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
        />
      </div>
      <Button className="mt-2 w-7/11" onClick={addItemHandle}>
        Eintrag Hinzufügen
      </Button>
      <div className="flex flex-col gap-2 w-1/1 items-center mt-2.5">
        {items.map((element, index) => (
          <div
            key={index}
            className="border-2 rounded-md w-7/11 py-4 px-4 flex flex-row justify-between items-center "
          >
            <div>
              <p
                className={
                  "font-bold text-xl" + (element.check ? " line-through " : "")
                }
              >
                {element.item}
              </p>
              <p>
                <span className="text-sm">Anzahl: </span>
                <span>{element.amount}</span>
              </p>
            </div>
            {element.check ? (
              <div className="flex flex-row gap-0.5">
                <Button
                  className="bg-red-600"
                  onClick={() => deleteHandle(index)}
                >
                  <TrashIcon />
                </Button>
                <Button variant={"outline"} onClick={() => undoHandle(index)}>
                  <Undo2Icon /> Zurück
                </Button>
              </div>
            ) : (
              <Button variant={"outline"} onClick={() => checkOffHandle(index)}>
                <CheckCircle /> Abhaken
              </Button>
            )}
          </div>
        ))}
      </div>
      <Toaster />
    </div>
  );
}

export default App;
