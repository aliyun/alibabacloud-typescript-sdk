// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAutoClusterInfoResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The number of jobs that benefited from automatic clustering in the benefit statistics.
   * 
   * @example
   * 12
   */
  benefitJobCount?: number;
  /**
   * @remarks
   * The number of buckets in the cluster.
   * 
   * @example
   * 32
   */
  bucketNum?: number;
  /**
   * @remarks
   * The list of cluster key column names.
   * 
   * @example
   * ["customer_id"]
   */
  clusterKey?: string[];
  /**
   * @remarks
   * The clustering type. For example, hash indicates hash clustering.
   * 
   * @example
   * hash
   */
  clusterType?: string;
  /**
   * @remarks
   * The date when the clustering configuration of the table was last adjusted, in the yyyyMMdd format.
   * 
   * @example
   * 20251123
   */
  date?: string;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on it. The example is provided only to illustrate the data type.
   * 
   * @example
   * 2.5
   * 
   * @deprecated
   */
  increasedWriteCu?: number;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on it. The example is provided only to illustrate the data type.
   * 
   * @example
   * 4.5
   * 
   * @deprecated
   */
  increasedWriteShuffle?: number;
  /**
   * @remarks
   * The name of the partition column.
   * 
   * @example
   * ds
   */
  partition?: string;
  /**
   * @remarks
   * The name of the MaxCompute project.
   * 
   * @example
   * analytics_prod
   */
  project?: string;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on it.
   * 
   * @deprecated
   */
  readInstanceList?: string[];
  /**
   * @remarks
   * The amount of computing resources saved by automatic clustering, in CU hours.
   * 
   * @example
   * 12.5
   */
  savedCu?: number;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on it. The example is provided only to illustrate the data type.
   * 
   * @example
   * 12.5
   * 
   * @deprecated
   */
  savedReadCu?: number;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on it. The example is provided only to illustrate the data type.
   * 
   * @example
   * 35.5
   * 
   * @deprecated
   */
  savedReadShuffle?: number;
  /**
   * @remarks
   * The volume of shuffle data saved by automatic clustering, in GB.
   * 
   * @example
   * 9.75
   */
  savedShuffle?: number;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on it. The example is provided only to illustrate the data type.
   * 
   * @example
   * 15.5
   * 
   * @deprecated
   */
  savedTime?: number;
  /**
   * @remarks
   * The name of the schema to which the table belongs.
   * 
   * @example
   * sales
   */
  schema?: string;
  /**
   * @remarks
   * The list of sort key column names within the cluster.
   */
  sortKey?: string[];
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on it. The example is provided only to illustrate the data type.
   * 
   * @example
   * 64
   * 
   * @deprecated
   */
  suggestBucketNum?: number;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on it.
   * 
   * @deprecated
   */
  suggestClusterKey?: string[];
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on it. The example is provided only to illustrate the data type.
   * 
   * @example
   * hash
   * 
   * @deprecated
   */
  suggestClusterType?: string;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on it.
   * 
   * @deprecated
   */
  suggestSortKey?: string[];
  /**
   * @remarks
   * The name of the MaxCompute table.
   * 
   * @example
   * order_detail
   */
  table?: string;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on it.
   * 
   * @deprecated
   */
  writeInstanceList?: string[];
  static names(): { [key: string]: string } {
    return {
      benefitJobCount: 'benefitJobCount',
      bucketNum: 'bucketNum',
      clusterKey: 'clusterKey',
      clusterType: 'clusterType',
      date: 'date',
      increasedWriteCu: 'increasedWriteCu',
      increasedWriteShuffle: 'increasedWriteShuffle',
      partition: 'partition',
      project: 'project',
      readInstanceList: 'readInstanceList',
      savedCu: 'savedCu',
      savedReadCu: 'savedReadCu',
      savedReadShuffle: 'savedReadShuffle',
      savedShuffle: 'savedShuffle',
      savedTime: 'savedTime',
      schema: 'schema',
      sortKey: 'sortKey',
      suggestBucketNum: 'suggestBucketNum',
      suggestClusterKey: 'suggestClusterKey',
      suggestClusterType: 'suggestClusterType',
      suggestSortKey: 'suggestSortKey',
      table: 'table',
      writeInstanceList: 'writeInstanceList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      benefitJobCount: 'number',
      bucketNum: 'number',
      clusterKey: { 'type': 'array', 'itemType': 'string' },
      clusterType: 'string',
      date: 'string',
      increasedWriteCu: 'number',
      increasedWriteShuffle: 'number',
      partition: 'string',
      project: 'string',
      readInstanceList: { 'type': 'array', 'itemType': 'string' },
      savedCu: 'number',
      savedReadCu: 'number',
      savedReadShuffle: 'number',
      savedShuffle: 'number',
      savedTime: 'number',
      schema: 'string',
      sortKey: { 'type': 'array', 'itemType': 'string' },
      suggestBucketNum: 'number',
      suggestClusterKey: { 'type': 'array', 'itemType': 'string' },
      suggestClusterType: 'string',
      suggestSortKey: { 'type': 'array', 'itemType': 'string' },
      table: 'string',
      writeInstanceList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.clusterKey)) {
      $dara.Model.validateArray(this.clusterKey);
    }
    if(Array.isArray(this.readInstanceList)) {
      $dara.Model.validateArray(this.readInstanceList);
    }
    if(Array.isArray(this.sortKey)) {
      $dara.Model.validateArray(this.sortKey);
    }
    if(Array.isArray(this.suggestClusterKey)) {
      $dara.Model.validateArray(this.suggestClusterKey);
    }
    if(Array.isArray(this.suggestSortKey)) {
      $dara.Model.validateArray(this.suggestSortKey);
    }
    if(Array.isArray(this.writeInstanceList)) {
      $dara.Model.validateArray(this.writeInstanceList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAutoClusterInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result of querying the actual benefits of automatic clustering for the table.
   */
  data?: GetAutoClusterInfoResponseBodyData;
  /**
   * @remarks
   * The error code returned when the request fails.
   * 
   * @example
   * InvalidArgument
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the request fails.
   * 
   * @example
   * The specified parameter is invalid.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code of the request.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The unique identifier of the API request. You can provide this identifier when troubleshooting call issues.
   * 
   * @example
   * 0be3e0aa16667684362147582e038f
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
      data: GetAutoClusterInfoResponseBodyData,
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

