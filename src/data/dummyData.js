// src/data/dummyData.js
import machineImg from "../assets/machine.png";
export const dummyMachines = [
  {
    id: "1",

    name: "Crusher Machine X1",

    serialNo: "SN928374651",

    image:
      machineImg,
  },

  {
    id: "2",

    name: "Excavator E220",

    serialNo: "SN847362910",

    image:
      machineImg,
  },

  {
    id: "3",

    name: "Loader L90",

    serialNo: "SN564738291",

    image:machineImg,
      
  }
];

export const dummyUsers = [

  {
    user_role_id: "1",
    user_role: "Assign to Me",
    email: "me@siagesolutions.com",
    status: "Available"
  },

  {
    user_role_id: "2",
    user_role: "PDI",
    email: "pdi3@siagesolutions.com",
    status: "Available"
  },

  {
    user_role_id: "3",
    user_role: "Sandeep DK",
    email: "sandeep@siage.com",
    status: "Available"
  },

  {
    user_role_id: "4",
    user_role: "Mohammad Abdullah",
    email: "abdullah@siagesolutions.com",
    status: "Available"
  }

];