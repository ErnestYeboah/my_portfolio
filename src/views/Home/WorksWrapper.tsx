import WorkCard from "./WorkCard";

const WorksWrapper = () => {
  const amfAttributes = [
    "Express",
    "Bullmq",
    "Redis",
    "Postgres",
    "Docker",
    "Authentication",
  ];
  const stormAttributes = ["AI", "Dart", "Flutter", "Mobile First"];
  const akokoTakraAttributes = [
    "Vue",
    "Responsive",
    "Design",
    "Development",
    "Smooth",
  ];
  const aShareAttributes = [
    "AI",
    "Mobile First",
    "Flutter",
    "Dart",
    "Problem Solving",
  ];

  // const skillsLogos = [
  //   "html.png",
  //   "CSS-Logo.png",
  //   "tailwind.png",
  //   "JavaScript-Logo.png",
  //   "react.png",
  //   "postgres.png",
  //   "vue.png",
  //   "typescript.png",
  //   "flutter.png",
  //   "dart.png",
  //   "figma.png",
  //   "zod.png",
  //   "redux.png",
  //   "redis.png",
  // ];

  return (
    <div className="work_section grid_surface p-(--padding)">
      <h2 className="mb-4">MY WORKS</h2>
      <div className="works_wrapper max-[992px]:space-y-8  min-[992px]:grid min-[992px]:grid-cols-2 gap-8">
        <WorkCard attributesData={amfAttributes} title="" video_url="" />
        <WorkCard
          attributesData={akokoTakraAttributes}
          title="Akoko Takra Official Website"
          video_url="/videos/akoko_takra_video.mp4"
        />
        <WorkCard
          attributesData={stormAttributes}
          title="Mobile Storm Trivia"
          video_url="/videos/storm_video.mp4"
        />

        <WorkCard
          attributesData={aShareAttributes}
          title="Mobile Contacts Sharing App"
          video_url="/videos/a_share.mp4"
        />
      </div>
    </div>
  );
};

export default WorksWrapper;
