// pages/Analyses/Analyses.tsx
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import WebApp from "@twa-dev/sdk";

// Components
import SectionTitle from "@/components/SectionTitle";
import UploadDropzone from "./UploadDropZone";
import AnalysisType from "./AnalysesType";
import UploadedList from "./UploadList";
import GreenModal from "@/components/GreenModal";
import DelegateButton from "@/UI/Buttons/DelegateButton";
import CameraModal from "./CameraModal";

// Store & Hooks
import { useAnalysesStore } from "@/stores/useAnalysesStore";
import { useScrollToUploaded } from "@/hooks/useScrollToUploaded";

// Контент информационной модалки
const MODAL_CONTENT =
  "Следует отметить, что высокотехнологичная концепция общественного уклада, в своём классическом представлении, допускает внедрение как самодостаточных, так и внешне зависимых концептуальных решений. Являясь всего лишь частью общей картины, представители современных социальных резервов лишь добавляют фракционных разногласий и объявлены нарушающими общечеловеческие нормы этики и морали.";

export function Analyses() {
  // Получаем userId из Telegram
  const userId = String(WebApp.initDataUnsafe?.user?.id ?? "guest");

  // Состояния модалок
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const cameraFacingMode: "user" | "environment" = "environment";

  // Реф для автоскролла
  const uploadedRef = useRef<HTMLDivElement>(null);
  const scrollToUploaded = useScrollToUploaded(uploadedRef);

  // Навигация
  const navigate = useNavigate();

  // Достаём данные из пользовательского стора
  const { selectedType, addAnalysis } = useAnalysesStore(userId);

  const currentType = selectedType ?? "Безымянный";

  // Переход на рекомендации
  const handleRecommended = () => {
    navigate("/diagnostic/recommended", {
      state: { type: currentType },
    });
  };

  // Добавление фото
  const handleCapture = (file: File) => {
    addAnalysis({
      id: Date.now().toString(),
      name: file.name,
      date: new Date().toLocaleDateString(),
      done: true,
    });

    setIsCameraOpen(false);
    scrollToUploaded();
  };

  return (
    <>
      <div
        className="scroll-open scroll-touch scrollbar-none overflow-y-auto"
        style={{ height: "calc(100vh - 84px)" }}
      >
        <div className="min-h-full flex flex-col gap-4.5 mb-24">
          <SectionTitle
            title="Мои анализы"
            description="Загрузите результаты исследований"
            classNames="mb-2"
          />

          <UploadDropzone
            userId={userId}
            scrollToUploaded={scrollToUploaded}
            openCamera={() => setIsCameraOpen(true)}
          />

          <AnalysisType userId={userId} />

          <div ref={uploadedRef}>
            <UploadedList userId={userId} />
          </div>

          <div className="mx-3 mt-2 mb-3">
            <DelegateButton
              title="Посмотреть рекомендованные анализы"
              mainIcon="microscope"
              modalIcon="question"
              onMainClick={handleRecommended}
              onModalClick={() => setIsModalOpen(true)}
            />
          </div>
        </div>

        <div style={{ height: "1px" }} />
      </div>

      {isModalOpen && (
        <GreenModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          text={MODAL_CONTENT}
        />
      )}

      {isCameraOpen && (
        <CameraModal
          facingMode={cameraFacingMode}
          onCapture={handleCapture}
          onClose={() => setIsCameraOpen(false)}
          selectedType={currentType}
        />
      )}
    </>
  );
}
