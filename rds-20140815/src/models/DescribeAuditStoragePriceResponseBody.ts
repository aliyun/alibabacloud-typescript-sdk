// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAuditStoragePriceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The billing eligibility frozen for the hour to which the sample belongs. This field is returned only when a usage sample exists and does not indicate the current activation status.
   * 
   * @example
   * true
   */
  billable?: boolean;
  /**
   * @remarks
   * The billable storage bytes in the latest sample. If AssumedStorageGB is not specified, this value is divided by 2^30 to serve as the estimated capacity. This is not a bill amount.
   * 
   * @example
   * 1073741824
   */
  billableStorageBytes?: number;
  /**
   * @remarks
   * The currency of the list price. Valid values: CNY for the China site and USD for the international site. The currency is determined by the site of the calling account and the actual quote, and is not converted based on the browser language.
   * 
   * @example
   * CNY
   */
  currency?: string;
  /**
   * @remarks
   * The ID of the instance queried in this request.
   * 
   * @example
   * rm-example
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * The estimation duration for this request, in hours. Default value: 24. Valid values: 1 to 8760.
   * 
   * @example
   * 720
   */
  estimateHours?: number;
  /**
   * @remarks
   * The source of the estimated capacity. Valid values:
   * - ASSUMED: Uses the AssumedStorageGB value from the request.
   * - LATEST_SAMPLE: Uses the latest billable usage sample.
   * - NONE: No estimated capacity is available, and no cost is returned.
   * 
   * @example
   * ASSUMED
   */
  estimateSource?: string;
  /**
   * @remarks
   * The linear estimated cost assuming constant capacity, represented as a decimal string. The value is calculated as EstimatedStorageGB × UnitPrice × EstimateHours, and the currency is specified by Currency. This is not a bill or discounted price. This field is omitted if the price is unavailable or no capacity is available.
   * 
   * @example
   * 0.27
   */
  estimatedCost?: string;
  /**
   * @remarks
   * The capacity used for this estimation, represented as a decimal string, in GB. If EstimateSource is ASSUMED, this is the requested value. If EstimateSource is LATEST_SAMPLE, this is BillableStorageBytes divided by 2^30. This field is omitted if no capacity is available.
   * 
   * @example
   * 1.5
   */
  estimatedStorageGB?: string;
  /**
   * @remarks
   * The end time of the hour to which the usage belongs, in UTC UNIX timestamp format, in seconds.
   * 
   * @example
   * 1796914800
   */
  hourEndUtc?: number;
  /**
   * @remarks
   * The start time of the hour to which the usage belongs, in UTC UNIX timestamp format, in seconds.
   * 
   * @example
   * 1796911200
   */
  hourStartUtc?: number;
  /**
   * @remarks
   * The availability status of the price. Valid values:
   * - AVAILABLE: The list price is retrieved.
   * - UNAVAILABLE: The price is temporarily unavailable. If the value is UNAVAILABLE, Currency, UnitPrice, PriceUnit, and EstimatedCost are omitted. A zero price is not returned, and the retrieved usage fields are retained.
   * 
   * @example
   * AVAILABLE
   */
  priceStatus?: string;
  /**
   * @remarks
   * The unit of the list price. Valid values: CNY/(GB*hour) and USD/(GB*hour). 1 GB equals 2^30 bytes.
   * 
   * @example
   * CNY/(GB*hour)
   */
  priceUnit?: string;
  /**
   * @remarks
   * The region where the instance resides. It is consistent with the RDS region endpoint accessed in this request.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the request. It is used to troubleshoot call issues.
   * 
   * @example
   * 00000000-0000-0000-0000-000000000000
   */
  requestId?: string;
  /**
   * @remarks
   * The actual completion time of the sampling, in UTC UNIX timestamp format, in seconds.
   * 
   * @example
   * 1796915894
   */
  sampleFinishedAtUtc?: number;
  /**
   * @remarks
   * The actual start time of the sampling, in UTC UNIX timestamp format, in seconds.
   * 
   * @example
   * 1796915892
   */
  sampleStartedAtUtc?: number;
  /**
   * @remarks
   * The time when the billing for the hour to which the usage belongs is sealed, in UTC UNIX timestamp format, in seconds.
   * 
   * @example
   * 1796915903
   */
  sealedAtUtc?: number;
  /**
   * @remarks
   * The physical storage bytes of all DATA files in the latest sample. This field is not returned if no sample is available. This is not a cost value.
   * 
   * @example
   * 1073741824
   */
  storageBytes?: number;
  /**
   * @remarks
   * The list price of SQL analysis storage, represented as a decimal string. For the unit, see PriceUnit. This is not the discounted transaction price.
   * 
   * @example
   * 0.00025
   */
  unitPrice?: string;
  /**
   * @remarks
   * The status of the usage sample. Valid values:
   * - PENDING: No sample has been collected.
   * - CURRENT: The latest sample.
   * - STALE: The latest sample has expired.
   * A PENDING status does not indicate zero usage.
   * 
   * @example
   * CURRENT
   */
  usageStatus?: string;
  static names(): { [key: string]: string } {
    return {
      billable: 'Billable',
      billableStorageBytes: 'BillableStorageBytes',
      currency: 'Currency',
      DBInstanceId: 'DBInstanceId',
      estimateHours: 'EstimateHours',
      estimateSource: 'EstimateSource',
      estimatedCost: 'EstimatedCost',
      estimatedStorageGB: 'EstimatedStorageGB',
      hourEndUtc: 'HourEndUtc',
      hourStartUtc: 'HourStartUtc',
      priceStatus: 'PriceStatus',
      priceUnit: 'PriceUnit',
      regionId: 'RegionId',
      requestId: 'RequestId',
      sampleFinishedAtUtc: 'SampleFinishedAtUtc',
      sampleStartedAtUtc: 'SampleStartedAtUtc',
      sealedAtUtc: 'SealedAtUtc',
      storageBytes: 'StorageBytes',
      unitPrice: 'UnitPrice',
      usageStatus: 'UsageStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      billable: 'boolean',
      billableStorageBytes: 'number',
      currency: 'string',
      DBInstanceId: 'string',
      estimateHours: 'number',
      estimateSource: 'string',
      estimatedCost: 'string',
      estimatedStorageGB: 'string',
      hourEndUtc: 'number',
      hourStartUtc: 'number',
      priceStatus: 'string',
      priceUnit: 'string',
      regionId: 'string',
      requestId: 'string',
      sampleFinishedAtUtc: 'number',
      sampleStartedAtUtc: 'number',
      sealedAtUtc: 'number',
      storageBytes: 'number',
      unitPrice: 'string',
      usageStatus: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

