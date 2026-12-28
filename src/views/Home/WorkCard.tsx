import { useRef } from "react";

type WorkCardProps = {
  title: string;
  video_url: string;
  padding?: string;
  fit?: "object-cover" | "object-contain" | "";
  attributesData: string[];
};

const WorkCard = ({
  title,
  video_url,
  fit,
  padding,
  attributesData,
}: WorkCardProps) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleVideoPlay = () => {
    const video = videoRef.current as HTMLVideoElement;
    video.play().catch(() => console.log("Autoplay prevented"));
  };

  return (
    <div className={`h-min-[75vh]  shadow ${padding || ""}  bg-white`}>
      <video
        muted
        loop
        ref={videoRef}
        onMouseEnter={handleVideoPlay}
        className={` h-[60vh] w-full ${fit} video `}
        src={video_url || "/videos/amf_video.mp4"}
      ></video>
      <div className="p-4">
        <p className="text-2xl mb-4 ">{title || "Amaeton Fashion House"}</p>
        <div className="chips flex gap-2 flex-wrap">
          {attributesData.map((item, index) => (
            <p key={index}>{item}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkCard;
