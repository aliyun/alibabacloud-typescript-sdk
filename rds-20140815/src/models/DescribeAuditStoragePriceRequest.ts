// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAuditStoragePriceRequest extends $dara.Model {
  /**
   * @remarks
   * The assumed storage capacity used for estimation, in GB. 1 GB equals 2^30 bytes. Valid values: 0 to 1000000000, with up to 9 decimal places. If this parameter is not specified, the latest billable usage sample is used. If no sample is available, no estimated amount is returned.
   * 
   * @example
   * 1.5
   */
  assumedStorageGB?: number;
  /**
   * @remarks
   * The commodity code of the ApsaraDB RDS instance to be purchased. This parameter and DBInstanceId are mutually exclusive. For the China site, supported values include rds, bards, rords, rds_rordspre_public_cn, and rds_serverless_public_cn. For the international site, the corresponding _intl commodities are supported. Use the actual commodity from the buy page. The account site is determined by the gateway identity.
   * 
   * @example
   * bards
   */
  commodityCode?: string;
  /**
   * @remarks
   * The ID of the instance. The instance must be an ApsaraDB RDS for MySQL instance that is owned by or authorized for the current caller. The region is determined by the access domain name. Example: rm-example.
   * 
   * @example
   * rm-example
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * The estimation duration, in hours. Valid values: 1 to 8760. Default value: 24. This parameter specifies the estimation interval assuming constant capacity, not the actual billing cycle.
   * 
   * @example
   * 720
   */
  estimateHours?: number;
  static names(): { [key: string]: string } {
    return {
      assumedStorageGB: 'AssumedStorageGB',
      commodityCode: 'CommodityCode',
      DBInstanceId: 'DBInstanceId',
      estimateHours: 'EstimateHours',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assumedStorageGB: 'number',
      commodityCode: 'string',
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

