import React from "react";


function Favorite() {
  const categories = [
    [
      "Traveling",
      "Solve problem",
      "Researching"
    ],
    [
      "Reading book",
      "Sharing knowledge",
      "Work by patiently"
    ],
    [
      "Focusing on tech",
      "Create new Production digital",
      "Collaboration in team"
    ]
  ];

  return (
    <div className="w-full pb-20 pt-10 flex flex-col gap-8 text-inherit ">
      {/* Header Section */}
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-bold whitespace-nowrap flex items-center gap-2">
             My Favorite
        </h2>
        <div className="h-[2px] w-full bg-slate-300 dark:bg-slate-700 max-w-md"></div>
      </div>

      {/* Clean Grid List Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {categories.map((column, colIdx) => (
          <ul key={colIdx} className="space-y-4">
            {column.map((item, itemIdx) => (
              <li key={itemIdx} className="flex items-center gap-3">
                {/* Standard Clean Bullet Point */}
                <span className="h-2 w-2 rounded-full bg-slate-400 dark:bg-slate-400 shrink-0" />
                <span className="text-base font-medium">{item}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default Favorite;