"use client";
import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { patient } from "@/type/patient-type";
import { formatDate } from "@/utils/date-formatter";
import { Button } from "../ui/button";
import { Pencil, Trash } from "lucide-react";
import Link from "next/link";
import ModalDeletePatient from "../comon/modal-delete-patient";
import { toast } from "sonner";

type PatientListTableProps = {
  data: patient[];
  onDelete: (id: number) => void;
};

type SortField = "name" | "date" | "";
type SortOrder = "asc" | "desc";

const PatientListTable = ({ data, onDelete }: PatientListTableProps) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<patient | null>(null);

  // Sorting state
  const [sortField, setSortField] = useState<SortField>("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

  const handleOpenModal = (patient: patient) => {
    setSelected(patient);
    setOpen(true);
  };

  const handleCloseModal = () => {
    setSelected(null);
    setOpen(false);
  };

  // Sorting logic
  const sortedData = [...data].sort((a, b) => {
    if (!sortField) return 0;

    let aValue: number | string;
    let bValue: number | string;

    if (sortField === "date") {
      aValue = new Date(a.date).getTime();
      bValue = new Date(b.date).getTime();
    } else if (sortField === "name") {
      aValue = a.name.toLowerCase();
      bValue = b.name.toLowerCase();
    } else {
      return 0;
    }

    if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
    if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>No</TableHead>
            <TableHead
              className="cursor-pointer select-none"
              onClick={() => toggleSort("name")}
            >
              Nama{" "}
              {sortField === "name" ? (sortOrder === "asc" ? "▲" : "▼") : "⇅"}
            </TableHead>
            <TableHead>NIK</TableHead>
            <TableHead
              className="cursor-pointer select-none"
              onClick={() => toggleSort("date")}
            >
              Tanggal Masuk{" "}
              {sortField === "date" ? (sortOrder === "asc" ? "▲" : "▼") : "⇅"}
            </TableHead>
            <TableHead>Dokter</TableHead>
            <TableHead>Ruangan</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedData.length > 0 ? (
            sortedData.map((dat, i) => (
              <TableRow key={dat.id}>
                <TableCell>{i + 1}</TableCell>
                <TableCell>{dat.name}</TableCell>
                <TableCell>{dat.nik}</TableCell>
                <TableCell>{formatDate(dat.date)}</TableCell>
                <TableCell>{dat.doctor}</TableCell>
                <TableCell>{dat.room}</TableCell>
                <TableCell className="flex gap-2">
                  <Link href={`/edit/${dat.id}`}>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="hover:bg-blue-100 cursor-pointer"
                    >
                      <Pencil className="h-4 w-4 text-blue-600" />
                    </Button>
                  </Link>

                  <Button
                    variant="ghost"
                    size="icon"
                    className="hover:bg-red-100 cursor-pointer"
                    onClick={() => handleOpenModal(dat)}
                  >
                    <Trash className="h-4 w-4 text-red-600" />
                  </Button>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={7}
                className="text-center text-muted-foreground py-4"
              >
                Data pasien kosong
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <ModalDeletePatient
        open={open}
        onClose={handleCloseModal}
        onConfirm={() => {
          selected && onDelete(selected.id);
          toast.success("Berhasil menghapus data pasien");
          handleCloseModal();
        }}
        selected={selected}
      />
    </>
  );
};

export default PatientListTable;
