// Central data source for all project entries.
// ProjectCard, Projects page, and ProjectDetail page all read from here,
// so adding a new project only ever means adding one object to this array.
const projects = [
  {
    id: "neur",
    category: "Games",
    title: "Neur",
    description:
      "A Game Engine designed from the ground up using C, C++ and a built-in Physics Engine/Simulator.",
    longDescription:
      "Neur is a from-scratch game engine built to understand every layer between a render loop and a pixel on screen. " +
      "It ships with a custom physics simulator (broad-phase + narrow-phase collision, impulse resolution) and a minimal " +
      "GLSL-based rendering pipeline on top of OpenGL. The project started as a way to learn low-level graphics " +
      "programming and grew into a small but functional 2D/3D engine with its own scene graph and asset loader.",
    tech: ["C++", "GLSL", "OpenGL"],
    link: "#",
    image: null,
  },
  {
    id: "perniano",
    category: "Instrument",
    title: "Perniano",
    description:
      "An instrument with various sensors programmed to read a set of gestures that can be assigned to each note or key. Inspired by the movements made by a conductor in an orchestra.",
    longDescription:
      "Perniano reimagines how a musician might interact with a piano by replacing (or augmenting) direct key presses " +
      "with gesture recognition. An array of sensors on an STM32 microcontroller tracks hand movement and maps " +
      "specific gestures — conductor-style sweeps, flicks, holds — to notes, chords, or dynamic expression. The goal " +
      "is an instrument that responds to musical intent the way an orchestra responds to a conductor's baton.",
    tech: ["C", "STM32Cube", "Music"],
    link: "#",
    image: null,
  },
  {
    id: "sandbox-compiler",
    category: "Tools",
    title: "Sandbox Compiler",
    description:
      "A compiler plugin and framework that can allow you to set security policies for codes you run dynamically by analyzing the GIMPLE intermediate representation.",
    longDescription:
      "This project is a GCC plugin that hooks into the compilation pipeline and inspects the GIMPLE intermediate " +
      "representation to enforce configurable security policies before code is ever run. It's aimed at scenarios " +
      "where you need to execute untrusted or dynamically generated C/C++ code and want static guarantees about " +
      "what that code is allowed to do — restricting syscalls, memory patterns, or specific standard library calls.",
    tech: ["GCC", "C++", "Security"],
    link: "#",
    image: null,
  },
];

export default projects;
