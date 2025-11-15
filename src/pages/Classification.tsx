import { LuBicepsFlexed } from "react-icons/lu";

import { ClassificationForm } from "../components/clasification-form";
import { ClassificationTable } from "../components/tables/ClassificationTable";

const Classification = () => {
  //   const

  return (
    <div className="h-full w-full p-7">
      <div className="flex gap-1 justify-start text-base font-bold mb-4 ">
        <h2>Workout Classification</h2>
        <LuBicepsFlexed size={20} />
      </div>
      <div className="w-full flex justify-between gap-6 lg:flex-row flex-col">
        <div className="w-full md:max-w-sm pt-3">
          <ClassificationForm />
        </div>

        <div className="w-full">
          <ClassificationTable />
        </div>
      </div>
    </div>
  );
};

export default Classification;
