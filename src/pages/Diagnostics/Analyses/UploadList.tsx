// pages/Analyses/UploadedList.tsx
import { useAnalysesStore, type AnalysisItem } from "@/stores/useAnalysesStore";

interface Props {
  userId: string;
}

export default function UploadedList({ userId }: Props) {
  const { uploadedAnalyses, deleteAnalysis } = useAnalysesStore(userId);

  if (uploadedAnalyses.length === 0) return null;

  return (
    <div className="bg-brand-secondary rounded-[30px] px-3 py-[30px] flex flex-col gap-4">
      <h2 className="text-brand-vtor text-lg font-normal font-montserrat leading-[1.78]">
        Загруженные анализы
      </h2>

      {uploadedAnalyses.map((a: AnalysisItem) => (
        <div key={a.id} className="flex items-center justify-between gap-0">
          {/* Иконка файла */}
          <div className="w-[30px] h-[30px] bg-gray-300 rounded-full flex items-center justify-center shrink-0 mr-3">
            <svg width={18} height={15}>
              <use xlinkHref="/sprite/sprite.svg#book" />
            </svg>
          </div>

          {/* Название и дата */}
          <div className="flex-1 flex flex-col w-[calc(100%-122px)]">
            <span
              className="mr-1 text-[13px] text-brand-vtor leading-[1.1] font-medium mb-0.5 mt-0.5 truncate block"
              title={a.name}
            >
              {a.name}
            </span>

            <div className="flex items-center gap-1.5 font-medium leading-[2.4] text-[10px] text-grayscale-500">
              <svg width={12} height={11}>
                <use xlinkHref="/sprite/sprite.svg#mini_calendar" />
              </svg>
              <span>{a.date}</span>
            </div>
          </div>

          <div className="flex justify-between items-center w-20 shrink-0">
            {/* Статус выполнения */}
            <div className="w-[30px] h-[30px] flex items-center justify-center shrink-0 text-white">
              {a.done && (
                <svg width={30} height={30}>
                  <use xlinkHref="/sprite/sprite.svg#done_around" />
                </svg>
              )}
            </div>

            {/* Кнопка удаления */}
            <button
              className="w-[30px] h-[30px] rounded-full bg-white flex items-center justify-center shrink-0"
              onClick={() => deleteAnalysis(a.id)}
            >
              <svg width={20} height={20} className="text-red-500">
                <use xlinkHref="/sprite/sprite.svg#close" />
              </svg>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
