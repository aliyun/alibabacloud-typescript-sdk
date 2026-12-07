// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCrossRegionReplicationTrendsRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the backup region for the replication task. This parameter is required.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  backupRegion?: string;
  /**
   * @remarks
   * The end date of the query. This parameter is required. The format is yyyy-MM-dd. The value must be a valid date. If the end date is the same as the start date, the trend records for that day are queried.
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-12-03
   */
  endDate?: string;
  /**
   * @remarks
   * The start date of the query. This parameter is required. The format is yyyy-MM-dd. The value must be a valid date and cannot be later than the end date.
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-12-01
   */
  startDate?: string;
  /**
   * @remarks
   * The ID of the tenant to which the replication task belongs. If this parameter is omitted or an empty string is passed, the tenant ID corresponding to the current request identity is used.
   * 
   * @example
   * 1000000000000000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      backupRegion: 'backupRegion',
      endDate: 'endDate',
      startDate: 'startDate',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backupRegion: 'string',
      endDate: 'string',
      startDate: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

