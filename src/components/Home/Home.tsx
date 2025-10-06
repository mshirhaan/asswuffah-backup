import { useState } from "react";
import Hero from "../Hero/Hero";
import Courses from "../Courses/Courses";
import Library from "../Library/Library";
import LatestEvents from "../Events/LatestEvents";
import EventAlbum from "../Events/EventAlbum";
import HomeIntro from "../HomeIntro/HomeIntro";
import Hero2 from "../Hero2/Hero2";

function Home() {
  return (
    <>
      <Hero />
      <Hero2 />
      <HomeIntro />
      <EventAlbum />
      <Library />
      <LatestEvents />
    </>
  );
}

export default Home;
