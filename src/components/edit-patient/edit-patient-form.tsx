"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Button } from "../ui/button";
import { Input } from "../ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card } from "../ui/card";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { usePatientStore } from "@/store/patient-store";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useParams } from "next/navigation";

const patientSchema = z.object({
  name: z.string().min(1, "nama wajib diisi"),
  nik: z
    .string()
    .min(16, "NIK wajib 16 angka")
    .max(16, "NIK maksimal 16 angka")
    .regex(/^\d+$/, "NIK hanya boleh berisi angka"),
  date: z.date().min(1, "tanggal wajib diisi"),
  doctor: z.string().min(1, "dokter wajib diisi"),
  room: z.string().min(1, "ruangan wajib diisi"),
});

type patientFormValue = z.infer<typeof patientSchema>;
const EditPatientForm = () => {
  const [open, setOpen] = useState(false);
  const { data, updateData } = usePatientStore();
  const { id } = useParams();
  const router = useRouter();

  const detailPatient = data.find((p) => p.id == Number(id));

  const form = useForm<patientFormValue>({
    resolver: zodResolver(patientSchema),
    defaultValues: {
      name: detailPatient?.name,
      date: new Date(detailPatient!.date),
      doctor: detailPatient?.doctor,
      nik: detailPatient?.nik.toString(),
      room: detailPatient?.room,
    },
  });

  const onSubmit = (values: patientFormValue) => {
    const payload = {
      ...values,
      id: detailPatient!.id,
      nik: Number(values.nik),
    };
    if (payload) {
      toast.success("Berhasil mengedit data pasient");
      router.push("/");
    } else {
      toast.error("Gagal mengedit data pasient");
    }
    updateData(payload);
  };
  return (
    <Card className="max-w-5xl mx-auto p-4 md:p-8">
      <h1 className="font-semibold">Form Edit Pasien</h1>
      <Form {...form}>
        <form
          className="flex flex-col gap-4"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nama</FormLabel>
                <FormControl>
                  <Input placeholder="Masukan Nama" {...field} />
                </FormControl>
                <FormMessage className="capitalize" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="nik"
            render={({ field }) => (
              <FormItem>
                <FormLabel>NIK</FormLabel>
                <FormControl>
                  <Input placeholder="Masukan NIK" {...field} />
                </FormControl>
                <FormMessage className="capitalize" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Tanggal</FormLabel>
                <Popover open={open} onOpenChange={setOpen}>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        className={` justify-start text-left font-normal ${
                          !field.value && "text-muted-foreground"
                        }`}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {field.value
                          ? format(field.value, "PPP")
                          : "Pilih tanggal"}
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={(date) => {
                        field.onChange(date);
                        setOpen(false);
                      }}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="doctor"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Dokter</FormLabel>
                <FormControl>
                  <Input placeholder="Nama Dokter" {...field} />
                </FormControl>
                <FormMessage className="capitalize" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="room"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Ruangan</FormLabel>
                <FormControl>
                  <Input placeholder="Nama lengkap" {...field} />
                </FormControl>
                <FormMessage className="capitalize" />
              </FormItem>
            )}
          />
          <div className="flex items-center gap-2 justify-end">
            <Button
              type="submit"
              className="bg-accent-green hover:bg-green-500 font-bold cursor-pointer"
            >
              Edit
            </Button>
            <Button
              className="bg-red-500 hover:bg-red-600"
              onClick={() => router.push("/")}
              type="button"
            >
              Kembali
            </Button>
          </div>
        </form>
      </Form>
    </Card>
  );
};

export default EditPatientForm;
