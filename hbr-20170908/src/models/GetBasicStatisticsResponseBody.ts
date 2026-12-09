// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetBasicStatisticsResponseBodyGlobalStatistics extends $dara.Model {
  /**
   * @remarks
   * The size of backed-up data. Unit: bytes.
   * - If SourceType is set to ECS_FILE, this parameter indicates the capacity of backed-up cloud disks.
   * 
   * @example
   * 42949672960
   */
  protectedDataSize?: number;
  /**
   * @remarks
   * The backup resource count.
   * - If SourceType is set to ECS_FILE, this parameter indicates the number of backup ECS instances.
   * 
   * @example
   * 5
   */
  protectedResourceCount?: number;
  static names(): { [key: string]: string } {
    return {
      protectedDataSize: 'ProtectedDataSize',
      protectedResourceCount: 'ProtectedResourceCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      protectedDataSize: 'number',
      protectedResourceCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetBasicStatisticsResponseBodyRegionStatistics extends $dara.Model {
  /**
   * @remarks
   * The size of backed-up data. Unit: bytes.
   * - If SourceType is set to ECS_FILE, this parameter indicates the capacity of backed-up cloud disks.
   * 
   * @example
   * 42949672960
   */
  protectedDataSize?: number;
  /**
   * @remarks
   * The backup resource count.
   * - If SourceType is set to ECS_FILE, this parameter indicates the number of backup ECS instances.
   * 
   * @example
   * 5
   */
  protectedResourceCount?: number;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-shenzhen
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      protectedDataSize: 'ProtectedDataSize',
      protectedResourceCount: 'ProtectedResourceCount',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      protectedDataSize: 'number',
      protectedResourceCount: 'number',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetBasicStatisticsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code. A value of 200 indicates success.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The backup statistics across all regions.
   */
  globalStatistics?: GetBasicStatisticsResponseBodyGlobalStatistics;
  /**
   * @remarks
   * The return message. successful is returned if the request is successful. If an error occurs, the corresponding error message is returned.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The backup statistics for each region.
   */
  regionStatistics?: GetBasicStatisticsResponseBodyRegionStatistics[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * EB526A5D-1FE2-51C1-B790-1732C1DBA969
   */
  requestId?: string;
  /**
   * @remarks
   * The backup type. Valid values:
   * * **ECS_FILE**: ECS file backup.
   * 
   * @example
   * ECS_FILE
   */
  sourceType?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * - true: The request is successful.
   * - false: The request failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      globalStatistics: 'GlobalStatistics',
      message: 'Message',
      regionStatistics: 'RegionStatistics',
      requestId: 'RequestId',
      sourceType: 'SourceType',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      globalStatistics: GetBasicStatisticsResponseBodyGlobalStatistics,
      message: 'string',
      regionStatistics: { 'type': 'array', 'itemType': GetBasicStatisticsResponseBodyRegionStatistics },
      requestId: 'string',
      sourceType: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.globalStatistics && typeof (this.globalStatistics as any).validate === 'function') {
      (this.globalStatistics as any).validate();
    }
    if(Array.isArray(this.regionStatistics)) {
      $dara.Model.validateArray(this.regionStatistics);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

