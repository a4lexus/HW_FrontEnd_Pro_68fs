console.log("HW_Astronaut_15_10_25");

type Missions = "Moon Landing" | "ISS Maintenance";
type Robot = {
  model: string;
};

interface Astronaut {
  isInSpace: boolean;
  experienceYears: number;
  assistantRobot: Robot;
  missions: Missions[];
}

const astronaut1: Astronaut = {
  isInSpace: true,
  experienceYears: 15,
  assistantRobot: {
    model: "XR-12",
  },
  missions: ["ISS Maintenance"],
};

const astronaut2: Astronaut = {
    isInSpace:false,
    experienceYears: 7,
    assistantRobot:{
        model: "RX-25"
    },
    missions: ["Moon Landing"],
}