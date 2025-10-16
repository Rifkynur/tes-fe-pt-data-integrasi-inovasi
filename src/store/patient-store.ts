import { create } from "zustand";
import { patient } from "@/type/patient-type";
import { DataPatient } from "@/data/data-patient";

type PatientStore = {
  data: patient[];
  setData: (patientData: Omit<patient, "id">) => void;
  deleteData: (id: number) => void;
  updateData: (updatedPatient: patient) => void;
};

export const usePatientStore = create<PatientStore>((set) => ({
  data: DataPatient,
  setData: (patientData) =>
    set((state) => ({
      data: [...state.data, { ...patientData, id: state.data.length + 1 }],
    })),
  deleteData: (id) =>
    set((state) => ({
      data: state.data.filter((p) => p.id !== id),
    })),
  updateData: (updatedPatient) =>
    set((state) => ({
      data: state.data.map((p) =>
        p.id === updatedPatient.id ? { ...p, ...updatedPatient } : p
      ),
    })),
}));
