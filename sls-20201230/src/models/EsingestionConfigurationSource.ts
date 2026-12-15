// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ESIngestionConfigurationSource extends $dara.Model {
  /**
   * @remarks
   * The service instance URL.
   * 
   * This parameter is required.
   * 
   * @example
   * http://es-cluster.example.com:9200
   */
  bootstrapServers?: string;
  /**
   * @remarks
   * The import mode. Valid values: historical and incremental.
   * 
   * This parameter is required.
   * 
   * @example
   * incremental
   */
  connectorMode?: string;
  /**
   * @remarks
   * The end time.
   * 
   * @example
   * 1742032800000
   */
  endTime?: number;
  /**
   * @remarks
   * The Elasticsearch index list.
   * 
   * This parameter is required.
   * 
   * @example
   * my_application_logs
   */
  index?: string;
  /**
   * @remarks
   * The maximum data delay in seconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 300
   */
  maxDataDelaySec?: number;
  /**
   * @remarks
   * The interval for checking new data, in seconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 3600
   */
  minFragRangeSec?: number;
  /**
   * @remarks
   * The Elasticsearch password.
   * 
   * @example
   * Password
   */
  password?: string;
  /**
   * @remarks
   * The Elasticsearch query.
   * 
   * This parameter is required.
   * 
   * @example
   * "{\"match_all\": {}}"
   */
  query?: string;
  /**
   * @remarks
   * The start time.
   * 
   * @example
   * 1736666800000
   */
  startTime?: number;
  /**
   * @remarks
   * The time field.
   * 
   * @example
   * @timestamp
   */
  timeFieldName?: string;
  /**
   * @remarks
   * The time field format.
   * 
   * @example
   * epochMillis
   */
  timeFormat?: string;
  /**
   * @remarks
   * The time zone of the time field.
   * 
   * @example
   * GMT+08:00
   */
  timeZone?: string;
  /**
   * @remarks
   * The Elasticsearch username.
   * 
   * @example
   * yourUsername
   */
  username?: string;
  /**
   * @remarks
   * The VPC-connected instance ID.
   * 
   * @example
   * vpc-nn5xxxxx
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      bootstrapServers: 'BootstrapServers',
      connectorMode: 'ConnectorMode',
      endTime: 'EndTime',
      index: 'Index',
      maxDataDelaySec: 'MaxDataDelaySec',
      minFragRangeSec: 'MinFragRangeSec',
      password: 'Password',
      query: 'Query',
      startTime: 'StartTime',
      timeFieldName: 'TimeFieldName',
      timeFormat: 'TimeFormat',
      timeZone: 'TimeZone',
      username: 'Username',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bootstrapServers: 'string',
      connectorMode: 'string',
      endTime: 'number',
      index: 'string',
      maxDataDelaySec: 'number',
      minFragRangeSec: 'number',
      password: 'string',
      query: 'string',
      startTime: 'number',
      timeFieldName: 'string',
      timeFormat: 'string',
      timeZone: 'string',
      username: 'string',
      vpcId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

