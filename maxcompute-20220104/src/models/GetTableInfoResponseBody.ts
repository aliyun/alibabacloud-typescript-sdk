// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTableInfoResponseBodyDataClusterInfoSortCols extends $dara.Model {
  /**
   * @remarks
   * The name of the sort column.
   * 
   * @example
   * col_2
   */
  name?: string;
  /**
   * @remarks
   * The sort order.
   * 
   * @example
   * DESC
   */
  order?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      order: 'order',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      order: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTableInfoResponseBodyDataClusterInfo extends $dara.Model {
  /**
   * @remarks
   * The number of buckets in the clustered table. This is an optional field. A value of 0 indicates that the number of buckets is dynamically determined during job execution.
   * 
   * @example
   * 1024
   */
  bucketNum?: number;
  /**
   * @remarks
   * The cluster key.
   */
  clusterCols?: string[];
  /**
   * @remarks
   * The clustering type of the table. MaxCompute currently supports <props="china">[Hash Clustering](https://www.alibabacloud.com/help/en/maxcompute/use-cases/hash-clustering)
   * <props="intl">[Hash Clustering](https://www.alibabacloud.com/help/maxcompute/use-cases/hash-clustering) and
   * <props="china"> [Range Clustering](https://www.alibabacloud.com/help/en/maxcompute/use-cases/hash-clustering)
   * <props="intl">[Range Clustering](https://www.alibabacloud.com/help/maxcompute/use-cases/range-clustering).
   * 
   * @example
   * Hash
   */
  clusterType?: string;
  /**
   * @remarks
   * The sort columns.
   */
  sortCols?: GetTableInfoResponseBodyDataClusterInfoSortCols[];
  static names(): { [key: string]: string } {
    return {
      bucketNum: 'bucketNum',
      clusterCols: 'clusterCols',
      clusterType: 'clusterType',
      sortCols: 'sortCols',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucketNum: 'number',
      clusterCols: { 'type': 'array', 'itemType': 'string' },
      clusterType: 'string',
      sortCols: { 'type': 'array', 'itemType': GetTableInfoResponseBodyDataClusterInfoSortCols },
    };
  }

  validate() {
    if(Array.isArray(this.clusterCols)) {
      $dara.Model.validateArray(this.clusterCols);
    }
    if(Array.isArray(this.sortCols)) {
      $dara.Model.validateArray(this.sortCols);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTableInfoResponseBodyDataNativeColumns extends $dara.Model {
  /**
   * @remarks
   * The column comment.
   * 
   * @example
   * Store name
   */
  comment?: string;
  /**
   * @remarks
   * The sensitivity level label of the column. For more information, see <props="china">[Label-based access control](https://www.alibabacloud.com/help/en/maxcompute/user-guide/label-based-access-control)
   * <props="intl">[Label-based access control](https://www.alibabacloud.com/help/maxcompute/user-guide/label-based-access-control).
   * 
   * @example
   * 0
   */
  label?: string;
  /**
   * @remarks
   * The column name.
   * 
   * @example
   * shop_name
   */
  name?: string;
  /**
   * @remarks
   * The data type.
   * 
   * @example
   * STRING
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      comment: 'comment',
      label: 'label',
      name: 'name',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      label: 'string',
      name: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTableInfoResponseBodyDataPartitionColumns extends $dara.Model {
  /**
   * @remarks
   * The partition column comment.
   * 
   * @example
   * Sale date
   */
  comment?: string;
  /**
   * @remarks
   * The sensitivity level label of the column. For more information, see <props="china">[Label-based access control](https://www.alibabacloud.com/help/en/maxcompute/user-guide/label-based-access-control)
   * <props="intl">[Label-based access control](https://www.alibabacloud.com/help/maxcompute/user-guide/label-based-access-control).
   * 
   * @example
   * 0
   */
  label?: string;
  /**
   * @remarks
   * The partition name.
   * 
   * @example
   * ds=\"20190130\"
   */
  name?: string;
  /**
   * @remarks
   * The data type.
   * 
   * @example
   * STRING
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      comment: 'comment',
      label: 'label',
      name: 'name',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      label: 'string',
      name: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTableInfoResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * Specifies whether automatic refresh is enabled for the materialized view. This parameter is returned only for materialized views.
   * 
   * @example
   * false
   */
  autoRefreshEnabled?: boolean;
  /**
   * @remarks
   * The clustering properties. This parameter is returned only for clustered tables.
   */
  clusterInfo?: GetTableInfoResponseBodyDataClusterInfo;
  /**
   * @remarks
   * The table comment.
   * 
   * @example
   * sale_detail
   */
  comment?: string;
  /**
   * @remarks
   * The DDL statement used to create the table.
   * 
   * @example
   * create table if not exists sale_detail( shop_name STRING, customer_id STRING, total_price DOUBLE) partitioned by (sale_date STRING, region STRING);
   */
  createTableDDL?: string;
  /**
   * @remarks
   * The creation time. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1782409156000
   */
  creationTime?: number;
  /**
   * @remarks
   * The display name.
   * 
   * @example
   * odps_project.default.sale_detail
   */
  displayName?: string;
  /**
   * @remarks
   * The number of files.
   * 
   * @example
   * 200
   */
  fileNum?: number;
  /**
   * @remarks
   * Indicates whether the object is an external table. This parameter is returned only for tables.
   * 
   * @example
   * false
   */
  isExternalTable?: boolean;
  /**
   * @remarks
   * Indicates whether the data of the materialized view is invalid due to changes in the source table data. This parameter is returned only for materialized views.
   * 
   * @example
   * false
   */
  isOutdated?: boolean;
  /**
   * @remarks
   * The last data access time of the table or view. This parameter is returned only for non-partitioned tables.
   * > This data has been collected gradually since July 2023. The last_access_time cannot be collected if the table has not been accessed after the upgrade, or if it is accessed through ALGO jobs or Hologres direct reads.
   * 
   * @example
   * 1782409157000
   */
  lastAccessTime?: number;
  /**
   * @remarks
   * The last DDL modification time of the table or view.
   * 
   * @example
   * 1782409157000
   */
  lastDDLTime?: number;
  /**
   * @remarks
   * The last data modification time of the table or view. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1782409156000
   */
  lastModifiedTime?: number;
  /**
   * @remarks
   * The lifecycle, in days.
   * 
   * @example
   * -1
   */
  lifecycle?: string;
  /**
   * @remarks
   * The external table location. This parameter is returned only for external tables.
   * 
   * @example
   * oss://oss-cn-hangzhou-internal.aliyuncs.com/oss-mc-test/Demo1/
   */
  location?: string;
  /**
   * @remarks
   * Indicates whether the object is a <props="china">[materialized view](https://www.alibabacloud.com/help/en/maxcompute/user-guide/materialized-view-operations)
   * <props="intl">[materialized view](https://www.alibabacloud.com/help/maxcompute/user-guide/materialized-view-operations).
   * 
   * @example
   * false
   */
  materializedView?: boolean;
  /**
   * @remarks
   * The name of the table or view.
   * 
   * @example
   * sale_detail
   */
  name?: string;
  /**
   * @remarks
   * The column information.
   */
  nativeColumns?: GetTableInfoResponseBodyDataNativeColumns[];
  /**
   * @remarks
   * The ARN of AliyunODPSDefaultRole in RAM. This parameter is returned only for external tables.
   * 
   * @example
   * acs:ram::xxxxx:role/aliyunodpsdefaultrole
   */
  odpsPropertiesRolearn?: string;
  /**
   * @remarks
   * Specifies whether to ignore the header. This parameter is returned only for external tables.
   * 
   * @example
   * true
   */
  odpsSqlTextOptionFlushHeader?: boolean;
  /**
   * @remarks
   * The number of header lines to ignore. This parameter is returned only for external tables.
   * 
   * @example
   * 1
   */
  odpsTextOptionHeaderLinesCount?: number;
  /**
   * @remarks
   * The owner account of the table or view.
   * 
   * @example
   * ALIYUN$odps****@aliyunid.com
   */
  owner?: string;
  /**
   * @remarks
   * The partition column information. This parameter is returned only for partitioned tables.
   */
  partitionColumns?: GetTableInfoResponseBodyDataPartitionColumns[];
  /**
   * @remarks
   * The physical size.
   * 
   * @example
   * 2763
   */
  physicalSize?: number;
  /**
   * @remarks
   * The name of the project to which the table or view belongs.
   * 
   * @example
   * odps_project
   */
  projectName?: string;
  /**
   * @remarks
   * Specifies whether query rewrite through the materialized view is allowed. This parameter is returned only for materialized views.
   * 
   * @example
   * false
   */
  rewriteEnabled?: boolean;
  /**
   * @remarks
   * The name of the schema to which the table or view belongs.
   * 
   * @example
   * default
   */
  schema?: string;
  /**
   * @remarks
   * The data size of the table. For a non-partitioned table, the value is the data size of the table. For a partitioned table, the system does not calculate the data size of the table, and the value is NULL. The PARTITIONS view contains the data size of each partition in a partitioned table. Unit: bytes.
   * 
   * @example
   * 5372
   */
  size?: number;
  /**
   * @remarks
   * The external table parser. This parameter is returned only for external tables.
   * 
   * @example
   * com.aliyun.odps.CsvStorageHandler
   */
  storageHandler?: string;
  /**
   * @remarks
   * The sensitivity level label of the table. For more information, see <props="china">[Label-based access control](https://www.alibabacloud.com/help/en/maxcompute/user-guide/label-based-access-control)
   * <props="intl">[Label-based access control](https://www.alibabacloud.com/help/maxcompute/user-guide/label-based-access-control).
   * 
   * @example
   * 0
   */
  tableLabel?: string;
  /**
   * @remarks
   * The name of the Tablestore table to be accessed. This parameter is returned only for external tables.
   * 
   * @example
   * ots_tpch_orders
   */
  tablesotreTableName?: string;
  /**
   * @remarks
   * The columns of the Tablestore table to be accessed by MaxCompute, including primary key columns and attribute columns. This parameter is returned only for external tables.
   * 
   * @example
   * o_orderkey,o_orderdate,o_custkey,o_orderstatus,o_totalprice
   */
  tablestoreColumnsMapping?: string;
  /**
   * @remarks
   * The type of the table or view. Valid values:
   * - **internal**: Internal table.
   * - **external**: External table.
   * - **virtualView**: View.
   * - **materializedView**: <props="china">[Materialized view](https://www.alibabacloud.com/help/en/maxcompute/user-guide/materialized-view-operations)
   * <props="intl">[Materialized view](https://www.alibabacloud.com/help/maxcompute/user-guide/materialized-view-operations).
   * 
   * @example
   * internal
   */
  type?: string;
  /**
   * @remarks
   * The statement used to create the view. This parameter is returned only for views.
   * 
   * @example
   * select shop_name, sum(total_price) from sale_detail group by shop_name
   */
  viewText?: string;
  static names(): { [key: string]: string } {
    return {
      autoRefreshEnabled: 'autoRefreshEnabled',
      clusterInfo: 'clusterInfo',
      comment: 'comment',
      createTableDDL: 'createTableDDL',
      creationTime: 'creationTime',
      displayName: 'displayName',
      fileNum: 'fileNum',
      isExternalTable: 'isExternalTable',
      isOutdated: 'isOutdated',
      lastAccessTime: 'lastAccessTime',
      lastDDLTime: 'lastDDLTime',
      lastModifiedTime: 'lastModifiedTime',
      lifecycle: 'lifecycle',
      location: 'location',
      materializedView: 'materializedView',
      name: 'name',
      nativeColumns: 'nativeColumns',
      odpsPropertiesRolearn: 'odpsPropertiesRolearn',
      odpsSqlTextOptionFlushHeader: 'odpsSqlTextOptionFlushHeader',
      odpsTextOptionHeaderLinesCount: 'odpsTextOptionHeaderLinesCount',
      owner: 'owner',
      partitionColumns: 'partitionColumns',
      physicalSize: 'physicalSize',
      projectName: 'projectName',
      rewriteEnabled: 'rewriteEnabled',
      schema: 'schema',
      size: 'size',
      storageHandler: 'storageHandler',
      tableLabel: 'tableLabel',
      tablesotreTableName: 'tablesotreTableName',
      tablestoreColumnsMapping: 'tablestoreColumnsMapping',
      type: 'type',
      viewText: 'viewText',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoRefreshEnabled: 'boolean',
      clusterInfo: GetTableInfoResponseBodyDataClusterInfo,
      comment: 'string',
      createTableDDL: 'string',
      creationTime: 'number',
      displayName: 'string',
      fileNum: 'number',
      isExternalTable: 'boolean',
      isOutdated: 'boolean',
      lastAccessTime: 'number',
      lastDDLTime: 'number',
      lastModifiedTime: 'number',
      lifecycle: 'string',
      location: 'string',
      materializedView: 'boolean',
      name: 'string',
      nativeColumns: { 'type': 'array', 'itemType': GetTableInfoResponseBodyDataNativeColumns },
      odpsPropertiesRolearn: 'string',
      odpsSqlTextOptionFlushHeader: 'boolean',
      odpsTextOptionHeaderLinesCount: 'number',
      owner: 'string',
      partitionColumns: { 'type': 'array', 'itemType': GetTableInfoResponseBodyDataPartitionColumns },
      physicalSize: 'number',
      projectName: 'string',
      rewriteEnabled: 'boolean',
      schema: 'string',
      size: 'number',
      storageHandler: 'string',
      tableLabel: 'string',
      tablesotreTableName: 'string',
      tablestoreColumnsMapping: 'string',
      type: 'string',
      viewText: 'string',
    };
  }

  validate() {
    if(this.clusterInfo && typeof (this.clusterInfo as any).validate === 'function') {
      (this.clusterInfo as any).validate();
    }
    if(Array.isArray(this.nativeColumns)) {
      $dara.Model.validateArray(this.nativeColumns);
    }
    if(Array.isArray(this.partitionColumns)) {
      $dara.Model.validateArray(this.partitionColumns);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTableInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: GetTableInfoResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0a06dd4516687375802853481ec9fd
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetTableInfoResponseBodyData,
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

