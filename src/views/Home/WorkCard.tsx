import { useRef } from "react";

type WorkCardProps = {
  title: string;
  video_url: string;
  attributesData: string[];
};

const WorkCard = ({ title, video_url, attributesData }: WorkCardProps) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleVideoPlay = () => {
    const video = videoRef.current as HTMLVideoElement;
    video.play().catch(() => console.log("Autoplay prevented"));
  };

  return (
    <article className="work_card flex h-full flex-col overflow-hidden shadow">
      <video
        muted
        loop
        ref={videoRef}
        onMouseEnter={handleVideoPlay}
        className="video aspect-video w-full shrink-0 bg-transparent object-contain"
        src={video_url || "/videos/amf_video.mp4"}
      ></video>
      <div className="p-4">
        <p className="mb-4">{title || "Amaeton Fashion House"}</p>
        <ul className="flex gap-2 flex-wrap">
          {attributesData.map((item, index) => (
            <li className="chips" key={index}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
};

export default WorkCard;
