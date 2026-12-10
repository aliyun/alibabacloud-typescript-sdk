// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PutLogMonitorRequestAggregates extends $dara.Model {
  /**
   * @remarks
   * The alias of the aggregation calculation. Valid values of N: 1 to 10.
   * 
   * This parameter is required.
   * 
   * @example
   * Count
   */
  alias?: string;
  /**
   * @remarks
   * The original field name for the aggregation calculation. Valid values of N: 1 to 10.
   * 
   * This parameter is required.
   * 
   * @example
   * sourceCount
   */
  fieldName?: string;
  /**
   * @remarks
   * The statistical method used to aggregate log data within the calculation period. Valid values of N: 1 to 10. Valid values:
   * - count: count.
   * - sum: sum.
   * - avg: average value.
   * - max: maximum value.
   * - min: minimum value.
   * - countps: the average count per second for the specified field within the statistical period.
   * - sumps: the average sum per second for the specified field within the statistical period.
   * - distinct: the number of times the specified field appears within the statistical period after deduplication.
   * 
   * This parameter is required.
   * 
   * @example
   * count
   */
  function?: string;
  static names(): { [key: string]: string } {
    return {
      alias: 'Alias',
      fieldName: 'FieldName',
      function: 'Function',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alias: 'string',
      fieldName: 'string',
      function: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PutLogMonitorRequestGroupbys extends $dara.Model {
  /**
   * @remarks
   * The alias for GROUP BY. Valid values of N: 1 to 10.
   * 
   * @example
   * CPUUtilization
   */
  alias?: string;
  /**
   * @remarks
   * The field name for GROUP BY. Valid values of N: 1 to 10.
   * 
   * @example
   * cpu
   */
  fieldName?: string;
  static names(): { [key: string]: string } {
    return {
      alias: 'Alias',
      fieldName: 'FieldName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alias: 'string',
      fieldName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PutLogMonitorRequestValueFilter extends $dara.Model {
  /**
   * @remarks
   * The name of the field matched in the log. Valid values of N: 1 to 10.
   * 
   * @example
   * lh_source
   */
  key?: string;
  /**
   * @remarks
   * The matching method for the field value. Valid values of N: 1 to 10. Valid values:
   * - `contain`: contains.
   * - `notContain`: does not contain.
   * - `>`: greater than.
   * - `<`: less than.
   * - `>=`: greater than or equal to.
   * - `<=`: less than or equal to.
   * 
   * @example
   * contain
   */
  operator?: string;
  /**
   * @remarks
   * The value of the field matched in the log. Valid values of N: 1 to 10.
   * 
   * @example
   * test
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      operator: 'Operator',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      operator: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PutLogMonitorRequest extends $dara.Model {
  /**
   * @remarks
   * The definition of the aggregation calculation.
   * 
   * This parameter is required.
   */
  aggregates?: PutLogMonitorRequestAggregates[];
  /**
   * @remarks
   * The ID of the application group.
   * 
   * @example
   * 7301****
   */
  groupId?: string;
  /**
   * @remarks
   * The spatial dimension aggregation for data. This is equivalent to the GROUP BY clause in SQL, which groups monitoring data based on specified dimensions. If no dimension is selected for GROUP BY, all monitoring data is aggregated based on the aggregation method.
   */
  groupbys?: PutLogMonitorRequestGroupbys[];
  /**
   * @remarks
   * The ID of the log monitoring task.
   * 
   * @example
   * 16****
   */
  logId?: string;
  /**
   * @remarks
   * The extended field. The extended field provides arithmetic operations for the results of statistical methods.
   * 
   * For example, if you configure the total number of HTTP status code requests (TotalNumber) and the number of requests with an HTTP status code greater than 499 (5xxNumber) in the statistical method, you can use the extended field to calculate the server error rate: 5xxNumber/TotalNumber*100.
   * 
   * JSON format: {"extend":{"errorPercent":"5xxNumber/TotalNumber*100"}}. The fields are described as follows:
   * 
   * - extend: required.
   * 
   * - errorPercent: the alias of the new field generated from the calculation result. You can name it based on your actual needs. 
   * 
   * - errorPercent: the calculation expression of the existing field.
   * 
   * @example
   * {"extend":{"errorPercent":"5XXNumber/TotalNumber*100"}}
   */
  metricExpress?: string;
  /**
   * @remarks
   * The name of the metric. For more information about the metrics supported by CloudMonitor for Alibaba Cloud services, see [Cloud service monitoring metrics](https://help.aliyun.com/document_detail/163515.html).
   * 
   * This parameter is required.
   * 
   * @example
   * cpu_total
   */
  metricName?: string;
  regionId?: string;
  /**
   * @remarks
   * The name of the Simple Log Service Logstore.
   * 
   * This parameter is required.
   * 
   * @example
   * test-logstore
   */
  slsLogstore?: string;
  /**
   * @remarks
   * The name of the Simple Log Service project.
   * 
   * This parameter is required.
   * 
   * @example
   * test-project
   */
  slsProject?: string;
  /**
   * @remarks
   * The region where the Simple Log Service project resides.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  slsRegionId?: string;
  /**
   * @remarks
   * The precomputation window time. Unit: seconds. CloudMonitor performs an aggregation calculation on the data at the defined precomputation time.
   * 
   * @example
   * 60,300
   */
  tumblingwindows?: string;
  /**
   * @remarks
   * The unit.
   * 
   * @example
   * Percent
   */
  unit?: string;
  /**
   * @remarks
   * The filtering rule for screening, used together with ValueFilterRelation. This is equivalent to the WHERE clause in SQL. If you do not specify this parameter, all data is processed. For example, if the log contains the Level and Error fields and you want to count the number of times Error occurs per minute, you can define the statistical method as summing Level where Level=Error.
   */
  valueFilter?: PutLogMonitorRequestValueFilter[];
  /**
   * @remarks
   * The filter condition for log filtering. Valid values:
   * 
   * - and: AND.
   * 
   * - or: OR.
   * 
   * > This parameter must be used together with `ValueFilter.N.Key`.
   * 
   * This parameter is required.
   * 
   * @example
   * and
   */
  valueFilterRelation?: string;
  static names(): { [key: string]: string } {
    return {
      aggregates: 'Aggregates',
      groupId: 'GroupId',
      groupbys: 'Groupbys',
      logId: 'LogId',
      metricExpress: 'MetricExpress',
      metricName: 'MetricName',
      regionId: 'RegionId',
      slsLogstore: 'SlsLogstore',
      slsProject: 'SlsProject',
      slsRegionId: 'SlsRegionId',
      tumblingwindows: 'Tumblingwindows',
      unit: 'Unit',
      valueFilter: 'ValueFilter',
      valueFilterRelation: 'ValueFilterRelation',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aggregates: { 'type': 'array', 'itemType': PutLogMonitorRequestAggregates },
      groupId: 'string',
      groupbys: { 'type': 'array', 'itemType': PutLogMonitorRequestGroupbys },
      logId: 'string',
      metricExpress: 'string',
      metricName: 'string',
      regionId: 'string',
      slsLogstore: 'string',
      slsProject: 'string',
      slsRegionId: 'string',
      tumblingwindows: 'string',
      unit: 'string',
      valueFilter: { 'type': 'array', 'itemType': PutLogMonitorRequestValueFilter },
      valueFilterRelation: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.aggregates)) {
      $dara.Model.validateArray(this.aggregates);
    }
    if(Array.isArray(this.groupbys)) {
      $dara.Model.validateArray(this.groupbys);
    }
    if(Array.isArray(this.valueFilter)) {
      $dara.Model.validateArray(this.valueFilter);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

