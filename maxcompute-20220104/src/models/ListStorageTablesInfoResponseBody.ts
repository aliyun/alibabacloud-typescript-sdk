// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListStorageTablesInfoResponseBodyDataStorageTableInfoList extends $dara.Model {
  /**
   * @remarks
   * The statistical date. This field is not returned. The format is YYYYMMDD.
   * 
   * @example
   * 20241205
   */
  date?: string;
  /**
   * @remarks
   * Indicates whether the table is a partitioned table.
   * 
   * @example
   * false
   */
  isPartitioned?: boolean;
  /**
   * @remarks
   * The last time the table data was accessed. This field is returned only for non-partitioned tables.
   * > The collection of this data has been gradually upgraded since July 2023. If the table has not been accessed after the upgrade, or if it was accessed through ALGO jobs or Hologres direct read, the last_access_time cannot be collected.
   * 
   * @example
   * 1694589365
   */
  lastAccessTime?: number;
  /**
   * @remarks
   * The long-term storage usage.
   * 
   * @example
   * 0
   */
  longTermStorage?: number;
  /**
   * @remarks
   * The number of files in long-term storage.
   * 
   * @example
   * 0
   */
  longTermStorageFileCount?: number;
  /**
   * @remarks
   * The unit of long-term storage usage.
   * 
   * @example
   * B
   */
  longTermStorageUnit?: string;
  /**
   * @remarks
   * The infrequent access storage usage.
   * 
   * @example
   * 0
   */
  lowFreqStorage?: number;
  /**
   * @remarks
   * The number of files in infrequent access storage.
   * 
   * @example
   * 0
   */
  lowFreqStorageFileCount?: number;
  /**
   * @remarks
   * The unit of infrequent access storage usage.
   * 
   * @example
   * B
   */
  lowFreqStorageUnit?: string;
  /**
   * @remarks
   * The name of the project.
   * 
   * @example
   * odps_project
   */
  projectName?: string;
  /**
   * @remarks
   * The total storage change rate. It is calculated by using the following formula: (Storage usage on the statistical date - Storage usage in the historical snapshot) / Storage usage in the historical snapshot. A decimal value is returned. For example, 0.25 indicates a 25% increase. A null value is returned if the historical snapshot does not exist or the storage usage is 0.
   * 
   * @example
   * 0.25
   */
  rate?: number;
  /**
   * @remarks
   * The name of the schema.
   * 
   * @example
   * schema
   */
  schemaName?: string;
  /**
   * @remarks
   * The standard storage usage.
   * 
   * @example
   * 600
   */
  standardStorage?: number;
  /**
   * @remarks
   * The number of files in standard storage.
   * 
   * @example
   * 2
   */
  standardStorageFileCount?: number;
  /**
   * @remarks
   * The unit of standard storage usage.
   * 
   * @example
   * KB
   */
  standardStorageUnit?: string;
  /**
   * @remarks
   * The storage type of the table. Valid values:
   * - standard: standard storage
   * - lowfrequency: infrequent access storage
   * - longterm: long-term storage
   * - unknown: returned when the table is a partitioned table. You must call ListStoragePartitionsInfo to query the storage type of each partition.
   * 
   * @example
   * standard
   */
  storageType?: string;
  /**
   * @remarks
   * The name of the table.
   * 
   * @example
   * bank_data
   */
  tableName?: string;
  /**
   * @remarks
   * The access frequency.
   * > - Access behaviors include:
   * >> - The table is used as an input table in SQL computing tasks.
   * >> - The table is downloaded through Tunnel.
   * >> - The table is read by calling the Read operation of StorageAPI (partition-level data for partitioned tables is not currently available). The access frequency increases by 1 for each additional access.
   * > - The statistics for this data have been gradually upgraded since July 2023. If the table has not been accessed after the upgrade, or if it was accessed through ALGO jobs or Hologres direct read, the access frequency cannot be calculated.
   * 
   * @example
   * 10
   */
  totalFrequency?: number;
  /**
   * @remarks
   * The total amount of accessed data.
   * > The total volume of data read by all access behaviors.
   * 
   * @example
   * 1
   */
  totalInputAmount?: number;
  /**
   * @remarks
   * The unit of the total amount of accessed data.
   * 
   * @example
   * GB
   */
  totalInputAmountUnit?: string;
  /**
   * @remarks
   * The total storage usage. For a partitioned table, this is the sum of the storage usage of all partitions. If the partitions have different storage types, this is the sum of the storage usage of all types.
   * 
   * @example
   * 600
   */
  totalStorage?: number;
  /**
   * @remarks
   * The total number of files.
   * 
   * @example
   * 2
   */
  totalStorageFileCount?: number;
  /**
   * @remarks
   * The unit of storage usage.
   * 
   * @example
   * KB
   */
  totalStorageUnit?: string;
  static names(): { [key: string]: string } {
    return {
      date: 'date',
      isPartitioned: 'isPartitioned',
      lastAccessTime: 'lastAccessTime',
      longTermStorage: 'longTermStorage',
      longTermStorageFileCount: 'longTermStorageFileCount',
      longTermStorageUnit: 'longTermStorageUnit',
      lowFreqStorage: 'lowFreqStorage',
      lowFreqStorageFileCount: 'lowFreqStorageFileCount',
      lowFreqStorageUnit: 'lowFreqStorageUnit',
      projectName: 'projectName',
      rate: 'rate',
      schemaName: 'schemaName',
      standardStorage: 'standardStorage',
      standardStorageFileCount: 'standardStorageFileCount',
      standardStorageUnit: 'standardStorageUnit',
      storageType: 'storageType',
      tableName: 'tableName',
      totalFrequency: 'totalFrequency',
      totalInputAmount: 'totalInputAmount',
      totalInputAmountUnit: 'totalInputAmountUnit',
      totalStorage: 'totalStorage',
      totalStorageFileCount: 'totalStorageFileCount',
      totalStorageUnit: 'totalStorageUnit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      date: 'string',
      isPartitioned: 'boolean',
      lastAccessTime: 'number',
      longTermStorage: 'number',
      longTermStorageFileCount: 'number',
      longTermStorageUnit: 'string',
      lowFreqStorage: 'number',
      lowFreqStorageFileCount: 'number',
      lowFreqStorageUnit: 'string',
      projectName: 'string',
      rate: 'number',
      schemaName: 'string',
      standardStorage: 'number',
      standardStorageFileCount: 'number',
      standardStorageUnit: 'string',
      storageType: 'string',
      tableName: 'string',
      totalFrequency: 'number',
      totalInputAmount: 'number',
      totalInputAmountUnit: 'string',
      totalStorage: 'number',
      totalStorageFileCount: 'number',
      totalStorageUnit: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListStorageTablesInfoResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The statistical snapshot date corresponding to the results on the current page. The format is yyyyMMdd.
   * 
   * @example
   * 20241205
   */
  date?: string;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The table storage details on the current page. An empty list is returned if no matching results are found.
   */
  storageTableInfoList?: ListStorageTablesInfoResponseBodyDataStorageTableInfoList[];
  /**
   * @remarks
   * The total number of returned results.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      date: 'date',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      storageTableInfoList: 'storageTableInfoList',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      date: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      storageTableInfoList: { 'type': 'array', 'itemType': ListStorageTablesInfoResponseBodyDataStorageTableInfoList },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.storageTableInfoList)) {
      $dara.Model.validateArray(this.storageTableInfoList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListStorageTablesInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: ListStorageTablesInfoResponseBodyData;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * OBJECT_NOT_EXIST
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * This object does not exist.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code.
   * - 1xx: Informational. The request was received and is being processed.
   * - 2xx: Success. The request was successfully received, understood, and accepted by the server.
   * - 3xx: Redirection. The request was redirected, and further action is required to complete it.
   * - 4xx: Client error. The request contains bad syntax, invalid parameters, or cannot be fulfilled.
   * - 5xx: Server error. The server failed to fulfill the request due to an internal error.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0bc12e6a16679892465424670db3eb
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListStorageTablesInfoResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

