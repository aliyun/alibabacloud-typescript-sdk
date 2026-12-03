// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMmsDataSourceResponseBodyDataConfig extends $dara.Model {
  /**
   * @remarks
   * The configuration description.
   * 
   * @example
   * Migration method for range-partitioned tables
   */
  desc?: string;
  /**
   * @remarks
   * The enumerated values of the configuration.
   */
  enums?: string[];
  /**
   * @remarks
   * The configuration group.
   * 
   * @example
   * basic_group
   */
  group?: string;
  /**
   * @remarks
   * The English identifier of the configuration.
   * 
   * @example
   * bigquery.range.partition.migrate.type
   */
  key?: string;
  /**
   * @remarks
   * The configuration name.
   * 
   * @example
   * Migration method for range-partitioned tables
   */
  name?: string;
  /**
   * @remarks
   * The placeholder text for the configuration input.
   * 
   * @example
   * Cluster or Partition
   */
  placeHolder?: string;
  /**
   * @remarks
   * Specifies whether the configuration is required.
   * 
   * @example
   * true
   */
  required?: boolean;
  /**
   * @remarks
   * The sub-items of the configuration. Some configuration items depend on the values of other configuration items. These dependent configurations are represented as sub-items of the items they depend on.
   */
  subItems?: { [key: string]: any };
  /**
   * @remarks
   * The specific file type when the type is file, such as .keytab.
   * 
   * @example
   * .keytab
   */
  subType?: string;
  /**
   * @remarks
   * The configuration type. Valid values: boolean, int, map, string, password, and file.
   * 
   * @example
   * string
   */
  type?: string;
  /**
   * @remarks
   * The configuration value.
   * 
   * @example
   * Partition
   */
  value?: any;
  static names(): { [key: string]: string } {
    return {
      desc: 'desc',
      enums: 'enums',
      group: 'group',
      key: 'key',
      name: 'name',
      placeHolder: 'placeHolder',
      required: 'required',
      subItems: 'subItems',
      subType: 'subType',
      type: 'type',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      desc: 'string',
      enums: { 'type': 'array', 'itemType': 'string' },
      group: 'string',
      key: 'string',
      name: 'string',
      placeHolder: 'string',
      required: 'boolean',
      subItems: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      subType: 'string',
      type: 'string',
      value: 'any',
    };
  }

  validate() {
    if(Array.isArray(this.enums)) {
      $dara.Model.validateArray(this.enums);
    }
    if(this.subItems) {
      $dara.Model.validateMap(this.subItems);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMmsDataSourceResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the data source instance or the associated agent is online.
   * 
   * @example
   * true
   */
  agentIsOnline?: boolean;
  /**
   * @remarks
   * The configurations related to the data source.
   */
  config?: GetMmsDataSourceResponseBodyDataConfig[];
  /**
   * @remarks
   * The creation time of the data source. The format is YYYY-MM-DD HH:mm:ss. The time zone is consistent with the default time zone of the JVM in the server runtime environment.
   * 
   * @example
   * 2024-12-17 09:29:58
   */
  createTime?: string;
  /**
   * @remarks
   * The number of databases in the data source.
   * 
   * @example
   * 3
   */
  dbNum?: number;
  /**
   * @remarks
   * The name of the default MaxCompute destination project.
   * 
   * @example
   * mms_test
   */
  dstProject?: string;
  /**
   * @remarks
   * The list of destination MaxCompute projects.
   */
  dstProjects?: string[];
  /**
   * @remarks
   * The reason why the data source instance failed to start or stop when the status is START_FAILED or STOP_FAILED.
   * 
   * @example
   * unexpected exception
   */
  errMsg?: string;
  /**
   * @remarks
   * The data source ID.
   * 
   * @example
   * 2000015
   */
  id?: number;
  /**
   * @remarks
   * The latest metadata synchronization time. The format is YYYY-MM-DD HH:mm:ss. The time zone is consistent with the default time zone of the JVM in the server runtime environment.
   * 
   * @example
   * 2024-12-17 15:44:17
   */
  lastUpdateTime?: string;
  /**
   * @remarks
   * The name of the data source.
   * 
   * @example
   * demo
   */
  name?: string;
  /**
   * @remarks
   * The mapping of the MaxCompute network connectivity ID to the region ID.
   * 
   * @example
   * vpc-2zebqp6uojhdla46677tl:cn-shanghai
   */
  networklink?: string;
  /**
   * @remarks
   * The number of partitions in the data source.
   * 
   * @example
   * 10000000
   */
  partitionNum?: number;
  /**
   * @remarks
   * The number of partitions being migrated.
   * 
   * @example
   * 23322
   */
  partitionsDoingNum?: number;
  /**
   * @remarks
   * The number of partitions that have been migrated.
   * 
   * @example
   * 11113
   */
  partitionsDoneNum?: number;
  /**
   * @remarks
   * The number of partitions that failed to migrate.
   * 
   * @example
   * 32
   */
  partitionsFailedNum?: number;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-shanghai
   */
  region?: string;
  /**
   * @remarks
   * The ID of the metadata synchronization task.
   * 
   * @example
   * 1000253
   */
  scanId?: number;
  /**
   * @remarks
   * The status of the data source.
   * 
   * @example
   * STARTED
   */
  status?: string;
  /**
   * @remarks
   * The number of tables in the data source.
   * 
   * @example
   * 1000
   */
  tableNum?: number;
  /**
   * @remarks
   * The number of tables being migrated.
   * 
   * @example
   * 19
   */
  tablesDoingNum?: number;
  /**
   * @remarks
   * The number of tables that have been migrated.
   * 
   * @example
   * 16
   */
  tablesDoneNum?: number;
  /**
   * @remarks
   * The number of tables that failed to migrate.
   * 
   * @example
   * 2
   */
  tablesFailedNum?: number;
  /**
   * @remarks
   * The number of tables that are partially migrated.
   * 
   * @example
   * 123
   */
  tablesPartDoneNum?: number;
  /**
   * @remarks
   * The data source type.
   * 
   * @example
   * BIGQUERY
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      agentIsOnline: 'agentIsOnline',
      config: 'config',
      createTime: 'createTime',
      dbNum: 'dbNum',
      dstProject: 'dstProject',
      dstProjects: 'dstProjects',
      errMsg: 'errMsg',
      id: 'id',
      lastUpdateTime: 'lastUpdateTime',
      name: 'name',
      networklink: 'networklink',
      partitionNum: 'partitionNum',
      partitionsDoingNum: 'partitionsDoingNum',
      partitionsDoneNum: 'partitionsDoneNum',
      partitionsFailedNum: 'partitionsFailedNum',
      region: 'region',
      scanId: 'scanId',
      status: 'status',
      tableNum: 'tableNum',
      tablesDoingNum: 'tablesDoingNum',
      tablesDoneNum: 'tablesDoneNum',
      tablesFailedNum: 'tablesFailedNum',
      tablesPartDoneNum: 'tablesPartDoneNum',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentIsOnline: 'boolean',
      config: { 'type': 'array', 'itemType': GetMmsDataSourceResponseBodyDataConfig },
      createTime: 'string',
      dbNum: 'number',
      dstProject: 'string',
      dstProjects: { 'type': 'array', 'itemType': 'string' },
      errMsg: 'string',
      id: 'number',
      lastUpdateTime: 'string',
      name: 'string',
      networklink: 'string',
      partitionNum: 'number',
      partitionsDoingNum: 'number',
      partitionsDoneNum: 'number',
      partitionsFailedNum: 'number',
      region: 'string',
      scanId: 'number',
      status: 'string',
      tableNum: 'number',
      tablesDoingNum: 'number',
      tablesDoneNum: 'number',
      tablesFailedNum: 'number',
      tablesPartDoneNum: 'number',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.config)) {
      $dara.Model.validateArray(this.config);
    }
    if(Array.isArray(this.dstProjects)) {
      $dara.Model.validateArray(this.dstProjects);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMmsDataSourceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: GetMmsDataSourceResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 98EC8C47-3D6D-560C-808B-84E494220A32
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
      data: GetMmsDataSourceResponseBodyData,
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

