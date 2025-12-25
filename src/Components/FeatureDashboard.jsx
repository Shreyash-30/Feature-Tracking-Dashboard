import React, { useState } from "react";

function FeatureDashboard({ features: initialFeatures }) {
  const [features, setFeatures] = useState(initialFeatures);

  /* ---------- Update Handlers ---------- */

  const updateFeatureStatus = (id, newStatus) => {
    setFeatures((prev) =>
      prev.map((feature) =>
        feature.id === id
          ? {
              ...feature,
              status: newStatus,
              rollout: newStatus === "OFF" ? 0 : feature.rollout,
            }
          : feature
      )
    );
  };

  const updateFeatureRollout = (id, newRollout) => {
    setFeatures((prev) =>
      prev.map((feature) =>
        feature.id === id
          ? { ...feature, rollout: newRollout }
          : feature
      )
    );
  };

  /* ---------- UI ---------- */

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-6">Feature Dashboard</h1>

      {/* Table */}
      <table className="w-full border-collapse border border-gray-300 bg-white">
        <thead className="bg-gray-100">
          <tr>
            {["ID", "Feature", "Status", "Rollout", "Depends On"].map((h) => (
              <th
                key={h}
                className="border border-gray-300 px-4 py-2 text-center text-gray-600"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {features.map((feature) => (
            <React.Fragment key={feature.id}>
              <tr className="hover:bg-gray-50 transition">
                <td className="border px-4 py-2 text-center">
                  {feature.id}
                </td>

                <td className="border px-4 py-2">
                  {feature.name}
                </td>

                <td className="border px-4 py-2 text-center">
                  <StatusDropdown
                    value={feature.status}
                    onChange={(status) =>
                      updateFeatureStatus(feature.id, status)
                    }
                  />
                </td>

                <td className="border px-4 py-2 text-center">
                  <div className="flex items-center gap-3 justify-center">
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={10}
                      value={feature.rollout}
                      onChange={(e) =>
                        updateFeatureRollout(
                          feature.id,
                          Number(e.target.value)
                        )
                      }
                      disabled={feature.status === "OFF"}
                      className="w-32 accent-blue-600 cursor-pointer disabled:opacity-50"
                    />
                    <span className="text-sm font-medium">
                      {feature.rollout}%
                    </span>
                  </div>
                </td>

                <td className="border px-4 py-2 text-center text-gray-500">
                  {feature.dependsOn || "—"}
                </td>
              </tr>

              {/* BETA Warning */}
              {feature.status === "BETA" && (
                <tr>
                  <td colSpan="5" className="bg-yellow-50">
                    <p className="text-yellow-700 text-sm px-4 py-2 text-center">
                      ⚠️ This feature is in BETA and may be unstable
                    </p>
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- Status Dropdown ---------- */

function StatusDropdown({ value, onChange }) {
  const [open, setOpen] = useState(false);

  const statuses = ["ON", "OFF", "BETA"];

  return (
    <div className="relative w-28 mx-auto">
      <button
        onClick={() => setOpen(!open)}
        className="w-full border border-gray-300 rounded px-3 py-1 bg-white text-left"
      >
        {value}
      </button>

      {open && (
        <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded shadow">
          {statuses.map((status) => (
            <li
              key={status}
              onClick={() => {
                onChange(status);
                setOpen(false);
              }}
              className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm"
            >
              {status}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default FeatureDashboard;
