import React from "react";
import "./Dummy.css";
import { FaSeedling, FaTruck, FaShoppingCart } from "react-icons/fa";
import { GiWheat, GiFarmer, GiChemicalDrop } from "react-icons/gi";
import { MdOutlineLocalShipping } from "react-icons/md";
import { BsShieldCheck } from "react-icons/bs";

const data = [
  { icon: <FaSeedling />, title: "Fertilizers" },
  { icon: <BsShieldCheck />, title: "General Insurance" },
  { icon: <FaTruck />, title: "Logistics" },
  { icon: <GiFarmer />, title: "Kisan SEZ" },
  { icon: <FaShoppingCart />, title: "Rural Retail" },
  { icon: <GiChemicalDrop />, title: "Agro Chemicals" },
  { icon: <GiWheat />, title: "Frozen Foods" },
  { icon: <MdOutlineLocalShipping />, title: "Organic Agri Input" },
];

const IFFCOPage = () => {
  return (
    <div className="ecosystem-container">
      <h2 className="title">The Matisakhaa Ecosystem</h2>

      <p className="description">
        Over the last five glorious decades, Matisakhaa has evolved into an ecosystem
        comprising products, services and support systems that ensure fairness,
        transparency and sustainable practices.
      </p>

      <div className="grid">
        {data.map((item, index) => (
          <div className="grid-card" key={index}>
            <div className="icon">{item.icon}</div>
            <p>{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IFFCOPage;