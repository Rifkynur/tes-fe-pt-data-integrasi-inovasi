import React from "react";
import { Input } from "../ui/input";

type FilterPatientProps = {
  value: string;
  SetValue: React.Dispatch<React.SetStateAction<string>>;
};

const FilterPatient = ({ value, SetValue }: FilterPatientProps) => {
  return (
    <>
      <Input
        className="w-52 border-black"
        placeholder="masukan nama/nik"
        value={value}
        onChange={(e) => SetValue(e.target.value)}
      />
    </>
  );
};

export default FilterPatient;
