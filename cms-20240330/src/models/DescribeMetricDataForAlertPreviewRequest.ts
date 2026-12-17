// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeMetricDataForAlertPreviewRequest extends $dara.Model {
  /**
   * @remarks
   * The comparison direction.
   * 
   * @example
   * gt
   */
  comparator?: string;
  /**
   * @remarks
   * The detection condition configuration (V2, recommended).
   * 
   * @example
   * {"type":"APM_SIMPLE_CONDITION","operator":"GT","aggregate":"AVG","thresholdList":[{"severity":"CRITICAL","threshold":1000}]}
   */
  conditionConfig?: string;
  /**
   * @remarks
   * The applicable data source types: APM_DS and PROMETHEUS_DS.
   * 
   * @example
   * {"type":"PROMETHEUS_DS","regionId":"cn-hangzhou","instanceId":"prom-xxxxxxx"}
   */
  datasource?: string;
  /**
   * @remarks
   * The datasource config (V2, recommended).
   * 
   * @example
   * {"type":"APM","regionId":"cn-hangzhou"}
   */
  datasourceConfig?: string;
  /**
   * @remarks
   * The threshold direction.
   * 
   * @example
   * upper
   */
  direction?: string;
  /**
   * @remarks
   * The end timestamp of the query.
   * 
   * @example
   * 1790000187
   */
  endTime?: number;
  /**
   * @remarks
   * The forecast horizon in seconds for the baseline preview.
   * 
   * @example
   * 21600
   */
  forecastHorizonSecs?: number;
  /**
   * @remarks
   * The maximum number of time series returned during a standard curve preview.
   * 
   * @example
   * 20
   */
  limit?: number;
  /**
   * @remarks
   * The preview action.
   * 
   * @example
   * alertCountPreview
   */
  previewAction?: string;
  /**
   * @remarks
   * The PromQL or custom query statement used to retrieve metric data.
   * 
   * @example
   * {"type":"PROMQL_QUERY","expr":"sum(rate(container_cpu_usage_seconds_total[5m])) by (pod_name)","checkAfterDataComplete":true,"duration":60}
   */
  query?: string;
  /**
   * @remarks
   * The query configuration (V2, recommended).
   * 
   * @example
   * {"type":"APM_MULTI_QUERY","serviceIdList":["svc-001"],"measureList":[{"measureCode":"responseTime","windowSecs":60,"groupBy":["serviceName","endpoint"]}]}
   */
  queryConfig?: string;
  /**
   * @remarks
   * The index of the multi-subquery.
   * 
   * @example
   * 0
   */
  queryIndex?: number;
  /**
   * @remarks
   * The start timestamp of the query.
   * 
   * @example
   * 1790000007
   */
  startTime?: number;
  /**
   * @remarks
   * The playback threshold.
   * 
   * @example
   * 1000
   */
  threshold?: number;
  /**
   * @remarks
   * The workspace.
   * 
   * @example
   * default-cms-1654218***343050-cn-hangzhou
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      comparator: 'comparator',
      conditionConfig: 'conditionConfig',
      datasource: 'datasource',
      datasourceConfig: 'datasourceConfig',
      direction: 'direction',
      endTime: 'endTime',
      forecastHorizonSecs: 'forecastHorizonSecs',
      limit: 'limit',
      previewAction: 'previewAction',
      query: 'query',
      queryConfig: 'queryConfig',
      queryIndex: 'queryIndex',
      startTime: 'startTime',
      threshold: 'threshold',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comparator: 'string',
      conditionConfig: 'string',
      datasource: 'string',
      datasourceConfig: 'string',
      direction: 'string',
      endTime: 'number',
      forecastHorizonSecs: 'number',
      limit: 'number',
      previewAction: 'string',
      query: 'string',
      queryConfig: 'string',
      queryIndex: 'number',
      startTime: 'number',
      threshold: 'number',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

