// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAutoClusterSuggestionResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The table modification SQL statement used to apply the recommendation.
   * 
   * @example
   * ALTER TABLE order_detail CLUSTERED BY (customer_id) SORTED BY (customer_id) INTO 32 BUCKETS;
   */
  alterTableSql?: string;
  /**
   * @remarks
   * Specifies whether the current table configuration is consistent with the recommendation. The clustering type, number of buckets, cluster key, and sort key are compared.
   */
  applied?: boolean;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on it. The example is only used to illustrate the data type.
   * 
   * @example
   * 24
   * 
   * @deprecated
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
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on it. The example is only used to illustrate the data type.
   * 
   * @example
   * 2.5
   * 
   * @deprecated
   */
  increasedWriteCu?: number;
  /**
   * @remarks
   * The estimated amount of write shuffle data increased after the recommendation is applied, in GB.
   * 
   * @example
   * 0.75
   */
  increasedWriteShuffle?: number;
  /**
   * @remarks
   * The names of the partition columns of the table. Multiple column names are separated by commas.
   * 
   * @example
   * ds,region
   */
  partition?: string;
  /**
   * @remarks
   * The list of table partitions involved in the recommendation analysis.
   */
  partitionScanList?: string[];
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
   * The list of read job instance IDs associated with the evaluation of this recommendation.
   */
  readInstanceList?: string[];
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on it. The example is only used to illustrate the data type.
   * 
   * @example
   * 8.5
   * 
   * @deprecated
   */
  savedCu?: number;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on it. The example is only used to illustrate the data type.
   * 
   * @example
   * 12.5
   * 
   * @deprecated
   */
  savedReadCu?: number;
  /**
   * @remarks
   * The estimated amount of read shuffle data saved after the recommendation is applied, in GB.
   * 
   * @example
   * 10.5
   */
  savedReadShuffle?: number;
  /**
   * @remarks
   * The estimated net amount of shuffle data saved, in GB. This is calculated by subtracting the increased write shuffle data from the saved read shuffle data.
   * 
   * @example
   * 9.75
   */
  savedShuffle?: number;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on it. The example is only used to illustrate the data type.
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
   * The list of sort column names within the cluster.
   */
  sortKey?: string[];
  /**
   * @remarks
   * The recommended number of buckets in the cluster.
   * 
   * @example
   * 32
   */
  suggestBucketNum?: number;
  /**
   * @remarks
   * The list of recommended cluster key column names.
   */
  suggestClusterKey?: string[];
  /**
   * @remarks
   * The recommended clustering type. hash indicates hash clustering.
   * 
   * @example
   * hash
   */
  suggestClusterType?: string;
  /**
   * @remarks
   * The list of recommended sort column names within the cluster.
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
   * The list of write job instance IDs associated with the evaluation of this recommendation.
   */
  writeInstanceList?: string[];
  static names(): { [key: string]: string } {
    return {
      alterTableSql: 'alterTableSql',
      applied: 'applied',
      benefitJobCount: 'benefitJobCount',
      bucketNum: 'bucketNum',
      clusterKey: 'clusterKey',
      clusterType: 'clusterType',
      increasedWriteCu: 'increasedWriteCu',
      increasedWriteShuffle: 'increasedWriteShuffle',
      partition: 'partition',
      partitionScanList: 'partitionScanList',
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
      alterTableSql: 'string',
      applied: 'boolean',
      benefitJobCount: 'number',
      bucketNum: 'number',
      clusterKey: { 'type': 'array', 'itemType': 'string' },
      clusterType: 'string',
      increasedWriteCu: 'number',
      increasedWriteShuffle: 'number',
      partition: 'string',
      partitionScanList: { 'type': 'array', 'itemType': 'string' },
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
    if(Array.isArray(this.partitionScanList)) {
      $dara.Model.validateArray(this.partitionScanList);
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

export class GetAutoClusterSuggestionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result of querying automatic clustering recommendations for the table.
   */
  data?: GetAutoClusterSuggestionResponseBodyData;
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
      data: GetAutoClusterSuggestionResponseBodyData,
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

