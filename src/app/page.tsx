"use client";
import{ useState } from "react";
import A_href from "./components/A_href";
import Button from "./components/Button";
import H2 from "./components/H2";
import Img from "./components/Img";
import Imgmusic from "./components/Imgmusic";
import P1 from "./components/P1";
import P2 from "./components/P2";
import P3 from "./components/P3";
import Strong from "./components/Strong";


export default function Page() {
  const [plan, setPlan] = useState("Annual Plan");
  const [price, setPrice] = useState("$59.99/year");

  const [visible, setVisible] = useState(true);

  
  const handleCancel = () => {
    if (confirm("Are you sure you want to cancel?")) {
      setVisible(false);
    }
  };

  
  const handleChangePlan = () => {
    const input = prompt("Enter a new plan: 'monthly' or 'yearly or 'weekly'");
    if (input === "monthly") {
      setPlan("Monthly Plan");
      setPrice("$9.99/month");
    } else if (input === "yearly") {
      setPlan("Annual Plan");
      setPrice("$59.99/year");
      } else if (input === "weekly") {
    setPlan("Weekly Plan");
    setPrice("$19.99/week");
    } else {
      alert("Invalid plan");
    }
  };

  
  const handlePayment = () => {
    alert("Payment successful!");
  };

  
  if (!visible) {
    return null;
  }


  return (
    <main className="bg-[#eef5fc] h-screen flex justify-center items-center font-[Inter]">
   
 <div >
        <div className="card text-center bg-white overflow-hidden w-[350px] shadow-[0px_10px_50px_rgba(0,0,0,0.1)] rounded-[20px]" >
            <div >
                <Imgmusic src="/illustration-hero.svg"
                 alt="Music Illustration"
                 className="w-full rounded-[10px] mr-[10px]" />
            </div>
            <div className="card-body p-[30px]" >
                <H2  className="mb-[20px] text-[#333] font-bold text-xl">Order Summary</H2>
                <P1 className="mb-[20px] text-[#333]" >You can now listen to millions of songs, audiobooks, and podcasts on any device anywhere you like!</P1>
                <div  className="plan flex items-center justify-between bg-[#f0f4ff] p-[10px] rounded-[10px] my-[20px]">
                    <Img src="/icon-music.svg"
                     alt="Music Icon" 
                     className="w-[60px] mr-[10px]"/>

                    <div className="text-right mt-[10px] mr-[10px] text-black font-bold ">
                        <Strong> {plan} </Strong>
                        <P2>{price} </P2>
                    </div>
                    <A_href onClick={handleChangePlan} className="text-[#007BFF] text-[15px] underline font-bold">Change</A_href>
                </div>
               
               <Button onClick={handlePayment} className="btn bg-blue-500 hover:bg-black text-white text-[15px] w-full rounded-[10px] py-[5px] px-[10px] cursor-pointer ">Proceed to Payment</Button>
                <P3 onClick={handleCancel} className="cancel text-[#3516d3] hover:text-black mt-[10px] cursor-pointer text-[15px]">Cancel Order</P3>
            </div>
        </div>
    </div>





    </main>



  )
}