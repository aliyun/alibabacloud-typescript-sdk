// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAuditStoragePriceRequest extends $dara.Model {
  /**
   * @remarks
   * The assumed storage capacity for estimation, in GB. 1 GB = 2^30 bytes. Valid values: 0 to 1000000000, with up to 9 decimal places. If this parameter is not specified, the latest billable usage sample is used. If no sample is available, the estimated cost is not returned.
   * 
   * @example
   * 1.5
   */
  assumedStorageGB?: number;
  /**
   * @remarks
   * The instance ID. The instance must be an ApsaraDB RDS for MySQL instance that is owned by or authorized for the current caller. The region is determined by the endpoint. Example: rm-example.
   * 
   * This parameter is required.
   * 
   * @example
   * rm-example
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * The estimation duration, in hours. Valid values: 1 to 8760. Default value: 24. This parameter specifies the estimation interval when the capacity remains constant, not the actual billing cycle.
   * 
   * @example
   * 720
   */
  estimateHours?: number;
  static names(): { [key: string]: string } {
    return {
      assumedStorageGB: 'AssumedStorageGB',
      DBInstanceId: 'DBInstanceId',
      estimateHours: 'EstimateHours',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assumedStorageGB: 'number',
      DBInstanceId: 'string',
      estimateHours: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

