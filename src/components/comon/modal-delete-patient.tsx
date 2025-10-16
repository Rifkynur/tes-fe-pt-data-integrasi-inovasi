import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { patient } from "@/type/patient-type";

type ModalDeletePatientProps = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  selected: patient | null;
};
const ModalDeletePatient = ({
  open,
  onClose,
  onConfirm,
  selected,
}: ModalDeletePatientProps) => {
  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Apakah anda yakin menghapus data ini?
          </AlertDialogTitle>
          <AlertDialogDescription>
            {selected && (
              <>
                Data pasien <b>{selected.name}</b> akan dihapus secara permanen.
                Tindakan ini tidak dapat dibatalkan.
              </>
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            className="cursor-pointer"
            onClick={() => onClose()}
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            className="bg-red-500 hover:bg-red-600 cursor-pointer"
            onClick={onConfirm}
          >
            Continue
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default ModalDeletePatient;
