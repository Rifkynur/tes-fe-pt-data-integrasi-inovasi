"use client";
import React, { useEffect, useState } from "react";
import PatientListTable from "./patient-list-table";
import FilterPatient from "./filter-patient";
import { Button } from "../ui/button";
import Link from "next/link";
import { PaginationComponent } from "../comon/pagination-component";
import { DataPatient } from "@/data/data-patient";
import { usePatientStore } from "@/store/patient-store";

const PatientListContainer = () => {
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const itemsPerPage = 10;
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);
  const { data, deleteData } = usePatientStore();

  const filteredData = data.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.nik.toString().includes(search)
  );
  const paginatedData = filteredData.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  return (
    <div>
      <div className="flex justify-end items-center gap-2 mb-8 ">
        <FilterPatient value={search} SetValue={setSearch} />
        <Button
          className="bg-accent-green hover:bg-green-600 cursor-pointer"
          asChild
        >
          <Link href={"/add"}>Tambah</Link>
        </Button>
      </div>
      {loading ? (
        <div className="loader mx-auto mt-4 md:mt-18"></div>
      ) : (
        <>
          <PatientListTable data={paginatedData} onDelete={deleteData} />
          <PaginationComponent
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
};

export default PatientListContainer;
