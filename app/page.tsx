'use client';
import Image from "next/image";
import { useState, useEffect, useRef } from "react";

export default function Home() {
  const [isPasswordCorrect, setIsPasswordCorrect] = useState(false);
  const [refusedAmount, setRefusedAmount] = useState(0);
  const [isAgreed, setIsAgreed] = useState(false);
  const [isValentine, setIsValentine] = useState(false);

  const agreeRef = useRef<HTMLButtonElement | null>(null);
  const [now, setNow] = useState<Date>(new Date());

  const valentineDate = new Date("2026-02-14T00:00:00");
  const password = "szczupak";

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const valentineCountdown = () => {
    const timeDiff = valentineDate.getTime() - now.getTime();

    if (timeDiff <= 0) {
      setIsValentine(true);
    }

    const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeDiff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((timeDiff / (1000 * 60)) % 60);
    const seconds = Math.floor((timeDiff / 1000) % 60);

    return `Poczekaj jeszcze ${days} dni, ${hours} godzin, ${minutes} minut i ${seconds} sekund.`;
  }

  const valentineComponent = () => {
    return (
      <div className="flex flex-col items-center"><h1 className="m-5 font-semibold text-2xl">Hola hola, nie tak szybko 🙄</h1>
        <p className="text-gray-500 text-center">{valentineCountdown()}</p>
      </div>
    );
  }

  const passwordComponent = () => {
    return (
      <div className="flex flex-col items-center">
        <Image src="/spiochomur/password.gif" alt="Password Icon" width={248} height={248} className="rounded-lg" />
        <div className="m-5">
          <form onSubmit={handlePasswordSubmit}>
          <input 
            type="password" 
            name="password"
            placeholder="Super tajne hasło" 
            className="ml-2 border border-gray-300 rounded px-2 py-1"
          ></input>
          <button 
            className="ml-2 bg-blue-500 text-white px-4 py-1 rounded"
          >
            Sprzedaj dusze
          </button>
          </form>
        </div>
        <p className="animate-bounce">Wpisz super tajne hasło, które ja i moja żona znamy 🙄</p>
      </div>
    );
  }

  const handlePasswordSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const enteredPassword = formData.get("password") as string;

    if (enteredPassword === password) {
      setIsPasswordCorrect(true);
    } else {
      alert("Niestety, to nie jest poprawne hasło. Spróbuj ponownie!");
    }
  }

  const handleRefusalComponent = () => {
    if(refusedAmount >= 20) {
      return (
        <Image src="/spiochomur/beatcat.jpg" alt="Valentine Icon" width={248} height={248} className="rounded-lg m-2" />
      );
    } else if(refusedAmount >= 5) {
      return (
        <Image src="/spiochomur/pleasecat.jpg" alt="Valentine Icon" width={248} height={248} className="rounded-lg m-2" />
      );
    } else {
      return (
        <Image src="/spiochomur/shycat.jpg" alt="Valentine Icon" width={248} height={248} className="rounded-lg m-2" />
      );
    }
  }

  const handleRefusal = () => {
    const newAmount = refusedAmount + 1;
    setRefusedAmount(newAmount);

    if (agreeRef.current) {
      const scale = 1 + newAmount * 0.08;
      agreeRef.current.style.transform = `scale(${scale})`;
      agreeRef.current.style.transition = 'transform 150ms';
    }
  }

  const askValentineComponent = () => {
    return (
      <div className="flex flex-col items-center">
        <div className="flex flex-row">
          {handleRefusalComponent()}
        </div>
        <h1 className="m-2 font-semibold text-2xl">Elizia, czy zostaniesz moją walentynką? 🥺🥺🙏</h1>
        <div className="flex flex-row justify-center items-center">
          <button id="agree" ref={agreeRef} style={{transform: 'scale(1)'}} className="bg-green-500 text-white px-4 py-2 rounded mr-2" onClick={() => setIsAgreed(true)}>Jo</button>
          <button className="bg-red-500 text-white px-4 py-2 rounded" onClick={handleRefusal}>Nie -_-</button>
        </div>
      </div>
    );
  }

  const agreedComponent = () => {
    return (
      <div className="flex flex-col items-center">
          <Image src="/spiochomur/yipee.gif" alt="Yayy" width={248} height={248} className="rounded-lg m-2" />
          <h1 className="text-2xl font-bold">Juupiiiii!! :3</h1>
          <p className="font-semibold">Na zawsze razem, słodziaczku mój ❤️</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 h-screen bg-white">
      { isValentine
        ? (isPasswordCorrect
          ? (isAgreed ? agreedComponent() : askValentineComponent())
          : passwordComponent())
        : valentineComponent()
      }
    </div>
  );
}
