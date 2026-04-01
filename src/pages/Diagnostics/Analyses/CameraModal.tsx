// components/CameraModal.tsx
import Webcam from "react-webcam";
import { useEffect, useRef, useState } from "react";
import { generateFileName } from "@/utils/generate";
import { RenameFileModal } from "@/components/RenameFileModal";

interface CameraModalProps {
  facingMode: "user" | "environment"; // начальная камера
  onCapture: (file: File) => void;
  onClose: () => void;
  selectedType: string;
}

export default function CameraModal({
  facingMode,
  onCapture,
  onClose,
  selectedType,
}: CameraModalProps) {
  const webcamRef = useRef<Webcam>(null);
  const [currentFacing, setCurrentFacing] = useState(facingMode);
  const [isReady, setIsReady] = useState(false);
  const [fileToRename, setFileToRename] = useState<File | null>(null);

  const [cameraError, setCameraError] = useState(false);

  // блокируем скролл страницы, пока открыта камера
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // делаем фото и создаем файл с временным сгенерированным именем
  const capture = () => {
    if (!webcamRef.current) return;
    const imageSrc = webcamRef.current.getScreenshot();
    if (!imageSrc) return;

    const timestampName = generateFileName(selectedType);
    const byteString = atob(imageSrc.split(",")[1]);
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++)
      ia[i] = byteString.charCodeAt(i);
    const blob = new Blob([ab], { type: "image/png" });
    const file = new File([blob], timestampName, { type: "image/png" });

    // открываем модалку для переименования
    setFileToRename(file);
  };

  // Добавление корректного расширения файла
  function ensureExtension(name: string, mime: string) {
    const ext = mime.split("/")[1]; // png, jpeg, webp и тд

    if (name.toLowerCase().endsWith("." + ext)) {
      return name;
    }

    return `${name}.${ext}`;
  }

  // обработка сохранения имени
  const handleSaveName = (newName: string) => {
    if (!fileToRename) return;

    const finalName = ensureExtension(newName, fileToRename.type);

    const renamedFile = new File([fileToRename], finalName, {
      type: fileToRename.type,
    });

    onCapture(renamedFile);
    setFileToRename(null);
    onClose();
  };

  // пропуск переименования
  const handleSkip = () => {
    if (!fileToRename) return;
    onCapture(fileToRename);
    setFileToRename(null);
    onClose();
  };

  // переключение камеры
  const toggleCamera = () => {
    setCurrentFacing((prev) => (prev === "user" ? "environment" : "user"));
  };

  return (
    <>
      {/* Основной экран камеры */}
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
        <div className="absolute inset-0 bg-black" />

        <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/png"
          videoConstraints={{ facingMode: currentFacing }}
          onUserMedia={() => setIsReady(true)}
          onUserMediaError={() => setCameraError(true)} // ловим ошибки
          className={`relative w-full h-full object-cover transition-all duration-500 ${!isReady ? "opacity-0" : "opacity-100"}`}
        />

        {!isReady && !cameraError && (
          <div className="absolute inset-0 bg-black z-10" />
        )}
        {/* Показываем заглушку, если камера недоступна */}
        {cameraError && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-800 text-white text-center p-4">
            Камера недоступна на этом устройстве
          </div>
        )}

        {/* Кнопки съемки и смены камеры */}
        <div className="absolute left-0 right-0 bottom-4 flex justify-between w-full gap-4 px-3 font-montserrat">
          <button
            className={`bg-brand-primary text-white px-5 py-3 rounded-[12px] text-sm flex-1 ${!isReady || cameraError ? "opacity-50" : ""}`}
            onClick={capture}
            disabled={!isReady || cameraError}
          >
            Сделать фото
          </button>
          <button
            disabled={cameraError}
            className={`bg-gray-500 bg-opacity-50 text-white px-5 py-3 rounded-[12px] text-sm flex-1 ${cameraError ? "opacity-50" : ""}`}
            onClick={toggleCamera}
          >
            Сменить камеру
          </button>
          <button
            className="bg-red-500 bg-opacity-80 text-white px-5 py-3 rounded-[12px] text-sm flex-1"
            onClick={onClose}
          >
            Отмена
          </button>
        </div>
      </div>

      {/* Модалка переименования */}
      {fileToRename && (
        <RenameFileModal
          initialName={fileToRename.name}
          onSave={handleSaveName}
          onSkip={handleSkip}
          onClose={() => setFileToRename(null)}
        />
      )}
    </>
  );
}
