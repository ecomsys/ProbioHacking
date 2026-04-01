import { useDropzone } from "react-dropzone";
import { useState } from "react";
import { RenameFileModal } from "@/components/RenameFileModal";
import DashedBorder from "@/components/DashedBorder";
import { useAnalysesStore } from "@/stores/useAnalysesStore";

interface UploadDropzoneProps {
  userId: string; // теперь обязательно
  scrollToUploaded: () => void;
  openCamera: () => void; // кнопка «Сделать фото»
}

export default function UploadDropzone({
  userId,
  scrollToUploaded,
  openCamera,
}: UploadDropzoneProps) {
  //  подключаем персональный стор
  const { addAnalysis } = useAnalysesStore(userId);

  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  // состояние модалки переименования
  const [renameModalFile, setRenameModalFile] = useState<File | null>(null);

  const { getRootProps, getInputProps, open, isDragActive } = useDropzone({
    noClick: true,
    noKeyboard: true,
    noDrag: isMobile, // drag&drop только на десктопе
    onDrop: (files) => {
      if (files.length === 0) return;
      setRenameModalFile(files[0]); // первый файл
    },
  });

  // Сохранение файла с корректным расширением
  const handleSaveName = (newName: string) => {
    if (!renameModalFile) return;

    const mime = renameModalFile.type; // image/png
    const ext = mime.split("/")[1] || "file";

    const cleanName = newName.replace(/\.[^/.]+$/, ""); // убираем расширение, если юзер вписал
    const finalName = `${cleanName}.${ext}`;

    addAnalysis({
      id: Date.now().toString(),
      name: finalName,
      date: new Date().toLocaleDateString(),
      done: true,
    });

    setRenameModalFile(null);
    scrollToUploaded();
  };

  // Пропустить переименование
  const handleSkip = () => {
    if (!renameModalFile) return;

    addAnalysis({
      id: Date.now().toString(),
      name: renameModalFile.name,
      date: new Date().toLocaleDateString(),
      done: true,
    });

    setRenameModalFile(null);
    scrollToUploaded();
  };

  return (
    <>
      <div
        {...(!isMobile ? getRootProps() : {})}
        className={`relative mx-3 bg-brand-vtor rounded-[20px] p-5 h-[205px] flex flex-col items-center justify-center gap-2.5 ${
          isDragActive ? "bg-opacity-80" : ""
        }`}
      >
        <DashedBorder radius={7.3} strokeColor="#9CA3AF" strokeWidth={1.5} dash={7} gap={7} offset={0.3} />
        <input {...getInputProps()} />

        <div className="w-[60px] h-[60px] rounded-full bg-grayscale-200 flex items-center justify-center">
          <svg width={26} height={26}>
            <use xlinkHref="/sprite/sprite.svg#arhive" />
          </svg>
        </div>

        <div className="text-brand-primary text-base font-medium">Загрузить файл</div>
        <div className="text-center text-[12px] font-medium text-brand-primary">
          Поддерживаются форматы PDF, JPG и PNG
        </div>

        <div className="flex gap-5 mt-2">
          <button
            className="bg-brand-primary text-white text-[12px] px-3 py-1 rounded-[20px] border border-brand-primary"
            onClick={open}
          >
            Выбрать файл
          </button>

          <button
            className="border border-grayscale-200 text-[12px] px-3 py-1 rounded-[20px] text-brand-primary"
            onClick={openCamera}
          >
            Сделать фото
          </button>
        </div>
      </div>

      {/* Модалка переименования */}
      {renameModalFile && (
        <RenameFileModal
          initialName={renameModalFile.name.replace(/\.[^/.]+$/, "")}
          onClose={() => setRenameModalFile(null)}
          onSave={handleSaveName}
          onSkip={handleSkip}
        />
      )}
    </>
  );
}
