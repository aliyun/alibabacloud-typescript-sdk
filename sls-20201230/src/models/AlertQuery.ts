// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AlertQuery extends $dara.Model {
  /**
   * @remarks
   * The chart title.
   * 
   * @example
   * chartExmaple
   */
  chartTitle?: string;
  /**
   * @remarks
   * The dashboard ID.
   * 
   * @example
   * dashboardExample
   */
  dashboardId?: string;
  /**
   * @remarks
   * The end time.
   * 
   * This parameter is required.
   * 
   * @example
   * now
   */
  end?: string;
  /**
   * @remarks
   * Specifies whether Dedicated SQL is enabled.
   * 
   * @example
   * auto
   */
  powerSqlMode?: string;
  /**
   * @remarks
   * The project name.
   * 
   * This parameter is required.
   * 
   * @example
   * projectExample
   */
  project?: string;
  /**
   * @remarks
   * The query and analysis statement.
   * 
   * This parameter is required.
   * 
   * @example
   * * | select *
   */
  query?: string;
  /**
   * @remarks
   * The region.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The role ARN.
   * 
   * @example
   * acs:ram::1000000033065:role/aliyunfcserverlessdevsrole
   */
  roleArn?: string;
  /**
   * @remarks
   * The start time.
   * 
   * This parameter is required.
   * 
   * @example
   * -5m
   */
  start?: string;
  /**
   * @remarks
   * The store name.
   * 
   * This parameter is required.
   * 
   * @example
   * store Example
   */
  store?: string;
  /**
   * @remarks
   * The store type.
   * 
   * This parameter is required.
   * 
   * @example
   * log
   */
  storeType?: string;
  /**
   * @remarks
   * The time slice type.
   * 
   * This parameter is required.
   * 
   * @example
   * Relative
   */
  timeSpanType?: string;
  /**
   * @remarks
   * The frontend configuration for scenario-specific alerts.
   * 
   * @example
   * "{\"title\":\"Business monitoring and alerting\"}"
   */
  ui?: string;
  static names(): { [key: string]: string } {
    return {
      chartTitle: 'chartTitle',
      dashboardId: 'dashboardId',
      end: 'end',
      powerSqlMode: 'powerSqlMode',
      project: 'project',
      query: 'query',
      region: 'region',
      roleArn: 'roleArn',
      start: 'start',
      store: 'store',
      storeType: 'storeType',
      timeSpanType: 'timeSpanType',
      ui: 'ui',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chartTitle: 'string',
      dashboardId: 'string',
      end: 'string',
      powerSqlMode: 'string',
      project: 'string',
      query: 'string',
      region: 'string',
      roleArn: 'string',
      start: 'string',
      store: 'string',
      storeType: 'string',
      timeSpanType: 'string',
      ui: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

