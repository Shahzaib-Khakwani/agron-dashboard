import { useEffect, useState } from "react";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  BoxIconLine,
  GroupIcon,
} from "../../icons";
import { Layers } from "lucide-react";
import { getFieldsCount, getProfilesCount, getTotalArea } from "../../lib/utils";


export default function EcommerceMetrics() {
  const [totalProfiles, setTotalProfiles] = useState(0);
  const [totalFields, setTotalFields] = useState(0);
  const [totalArea, setTotalArea] = useState(0);

  useEffect(() => {
    getProfilesCount().then(setTotalProfiles);
    getFieldsCount().then(setTotalFields);
    getTotalArea().then(setTotalArea);
    
  }, []);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:gap-6">
      {/* <!-- Metric Item Start --> */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
          <GroupIcon className="text-gray-800 size-6 dark:text-white/90" />
        </div>

        <div className="flex items-end justify-end mt-5">
          <div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Users
            </span>
            <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
              {totalProfiles}
            </h4>
          </div>
        </div>
      </div>
      {/* <!-- Metric Item End --> */}

      {/* <!-- Metric Item Start --> */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
          <Layers className="text-gray-800 size-6 dark:text-white/90" />
        </div>
        <div className="flex items-end justify-end mt-5">
          <div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Fields
            </span>
            <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
              {totalFields}
            </h4>
          </div>

        </div>
      </div>
      {/* <!-- Metric Item End --> */}

      {/* <!-- Metric Item Start --> */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
          <BoxIconLine className="text-gray-800 size-6 dark:text-white/90" />
        </div>
        <div className="flex items-end justify-end mt-5">
          <div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Total Area
            </span>
            <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
              {totalArea}
            </h4>
          </div>

        </div>
      </div>
      {/* <!-- Metric Item End --> */}


    </div>
  );
}
