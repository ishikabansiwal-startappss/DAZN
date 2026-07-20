import HeroBanner from "../../../../components/common/HeroBanner/HeroBanner";
import Rail from "../../../../components/common/Rail/Rail";

const ModuleRenderer = ({ module }) => {
  switch (module.type) {
    case "hero":
      return <HeroBanner hero={module.data} />;

    case "liveRail":
      return (
        <Rail
          title={module.title}
          items={module.items}
          moduleId={module.id}
        />
      );

    case "rail":
      return (
        <Rail
          title={module.title}
          items={module.items}
          moduleId={module.id}
        />
      );

    case "continueWatching":
      return (
        <Rail
          title={module.title}
          items={module.items}
          moduleId={module.id}
        />
      );

    default:
      return null;
  }
};

export default ModuleRenderer;