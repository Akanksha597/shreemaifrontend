"use client";

import CareerBanner from "../Compoent/Carrer/Banner";
import CareerVision from "../Compoent/Carrer/CareerVision";
import CurrentOpenings from "../Compoent/Carrer/CurrentOpenings";
import Letstalk from "../Compoent/Homepage/Letstalk";

export default function CarrerClient() {
  return (
    <>
      <CareerBanner />
      <CareerVision />
      <CurrentOpenings />
      <Letstalk />
    </>
  );
}