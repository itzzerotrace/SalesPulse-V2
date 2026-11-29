const managerDesignations: readonly string[] = [
  "RSM",
  "Interim RSM",
  "Multi Unit Store Manager",
];

export const trackedTeamDesignations = ["ME", ...managerDesignations];

export function isTrackedManager(designation: string | null | undefined) {
  return designation != null && managerDesignations.includes(designation);
}
