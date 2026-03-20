export interface SensorData {
  machineId: string;
  timestamp: number;
  temperature: number;
}

export function generateFakeSensorData(): SensorData {
  const machineId = `machine-${Math.floor(Math.random() * 10) + 1}`;
  const timestamp = Date.now();
  const temperature = parseFloat((Math.random() * 100).toFixed(2));

  return {
    machineId,
    timestamp,
    temperature,
  };
}

export function generateBulkSensorData(count: number): SensorData[] {
  const usedMachineIds = new Set<string>();
  const data: SensorData[] = [];

  while (data.length < count) {
    const machineId = `machine-${Math.floor(Math.random() * 10) + 1}`;
    if (!usedMachineIds.has(machineId)) {
      usedMachineIds.add(machineId);
      const timestamp = Date.now();
      const temperature = parseFloat((Math.random() * 100).toFixed(2));
      data.push({ machineId, timestamp, temperature });
    }
    // If machineId is already used, loop continues to try another
  }

  return data;
}
