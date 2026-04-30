const allStudents = ["jay", "keshav", "elf", "orc", "massi"];

const getStudent = ({
  allStudents,
  studentName,
}: {
  allStudents: string[];
  studentName: string;
}) => {
  // will return a array having the name then notdefine etccc
  //   return allStudents.map((name) => {
  //     if (name == studentName) {
  //       return name;
  //     } else {
  //       return "no name found";
  //     }
  //   });

  return (
    allStudents.find((name, idx) => {
      name === studentName;
      return { name, idx };
    }) ?? null
  );
};

const findName = "jay";

console.log(getStudent({ allStudents, studentName: findName }));
