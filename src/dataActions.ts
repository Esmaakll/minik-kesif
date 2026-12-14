export class ClearAllDataError extends Error {
  constructor(public readonly failedStore:'videos'|'app-data'){super('Cihaz verileri temizlenemedi');this.name='ClearAllDataError'}
}
export async function clearAllData(clearVideoRecords:()=>Promise<void>,clearAppRecords:()=>void){
  try{await clearVideoRecords()}catch{throw new ClearAllDataError('videos')}
  try{clearAppRecords()}catch{throw new ClearAllDataError('app-data')}
}
