import React, { useRef } from "react";
import Card from "../components/Card";
import { Globe } from "../components/Globe";
import CopyEmailButton from "../components/CopyEmailButton";
import { Frameworks } from "../components/Frameworks";
import { motion } from "motion/react";

const About = () => {
  const grid2container = useRef();
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <section className="c-space section-spacing">
        <h1 className="headtext font-black text-5xl">About me</h1>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12">
          <div className="flex items-end grid-default-color grid-1">
            <img
              src="public/icons/IMG_4417.jpg"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 
              scale-[1.75] md:scale-[3.5] rounded-xl"
              alt=""
            />
            <motion.div
              className="z-10"
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="headtext">Hi, I am Kishore</h2>
              <p>
                I’m a passionate MERN-stack and React Three Fiber developer with 2+ years of experience building dynamic, user-friendly web and mobile applications. 
                I love exploring new technologies, creating interactive 3D experiences, and turning ideas into polished, 
                functional products. Always learning. Always improving.
              </p>
            </motion.div>
            <div className="absolute inset-x-0 pointer-events-none -bottom-4 h-1/2 sm:h-1/2 bg-gradient-to-t from-indigo"></div>
          </div>

          <motion.div
            className="grid-default-color grid-2"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div
              ref={grid2container}
              className="flex items-center justify-center w-full h-full"
            >
              <p className="flex items-end text-5xl text-gray-500">
                Code is craft
              </p>
              <Card
                style={{ rotate: "75deg", top: "30%", left: "20%" }}
                text="Scalable"
                containerRef={grid2container}
              />
              <Card
                style={{ rotate: "-30deg", top: "60%", left: "45%" }}
                text="SEO"
                containerRef={grid2container}
              />
              <Card
                style={{ rotate: "90deg", bottom: "30%", left: "70%" }}
                text="Maintainable"
                containerRef={grid2container}
              />
              <Card
                style={{ rotate: "-45deg", top: "55%", left: "0%" }}
                text="Clean code"
                containerRef={grid2container}
              />
              <Card
                style={{ rotate: "20deg", top: "10%", left: "38%" }}
                text="Fast"
                containerRef={grid2container}
              />
              <Card
                style={{ rotate: "30deg", top: "70%", left: "70%" }}
                image="public/logos/blender-removebg-preview.png"
                containerRef={grid2container}
              />
              <Card
                style={{ rotate: "-45deg", top: "70%", left: "35%" }}
                image="public/logos/react-removebg-preview.png"
                containerRef={grid2container}
              />
              <Card
                style={{ rotate: "-30deg", top: "40%", left: "70%" }}
                image="public/logos/next-removebg-preview.png"
                containerRef={grid2container}
              />
              <Card
                style={{ rotate: "10deg", top: "10%", left: "35%" }}
                image="public/logos/laravel-removebg-preview.png"
                containerRef={grid2container}
              />
              <Card
                style={{ rotate: "-45deg", top: "70%", left: "20%" }}
                image="public/logos/java-removebg-preview.png"
                containerRef={grid2container}
              />
            </div>
          </motion.div>

          <motion.div
            className="grid-black-color grid-3"
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="z-10 w-full">
              <p className="headtext">Timezone</p>
              <p className="subtext">
                Timezone: Kigali (UTC+2) — available for international clients.
              </p>
            </div>
            <figure className="absolute left-[30%] top-[10%]">
              <Globe />
            </figure>
          </motion.div>

          <motion.div
            className="grid-special-color grid-4 size-full text-center"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-center headtext pt-15">
              Do you want to start a project together?{" "}
            </p>
            <CopyEmailButton />
          </motion.div>

          <motion.div
            className="grid-default-color grid-5"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="z-10 w-[50%]">
              <p className="headText">Tech Stack</p>
              <p className="subtext">
                I work with a versatile tech stack that empowers me to develop fast,
                scalable, and reliable digital experiences.
              </p>
            </div>
            <div className="absolute inset-y-0 md:inset-y-9 w-full h-full start-[50%] md:scale-125">
              <Frameworks />
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default About;
