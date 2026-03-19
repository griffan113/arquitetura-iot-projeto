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
