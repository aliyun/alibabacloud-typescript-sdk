// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ScalingPolicy extends $dara.Model {
  /**
   * @remarks
   * The time when the policy expires.
   */
  endTime?: string;
  /**
   * @remarks
   * The maximum number of instances.
   */
  maxInstances?: number;
  /**
   * @remarks
   * The target value for the metric.
   */
  metricTarget?: number;
  /**
   * @remarks
   * The type of metric to track. ProvisionedConcurrencyUtilization is the concurrency utilization of provisioned instances. CPUUtilization is the CPU utilization. GPUMemUtilization is the GPU memory utilization.
   */
  metricType?: string;
  /**
   * @remarks
   * The minimum number of instances.
   */
  minInstances?: number;
  /**
   * @remarks
   * The name of the policy.
   */
  name?: string;
  /**
   * @remarks
   * The time when the policy takes effect.
   */
  startTime?: string;
  /**
   * @remarks
   * The time zone. If this parameter is empty, the times for startTime, endTime, and scheduleExpression must be in Coordinated Universal Time (UTC).
   */
  timeZone?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'endTime',
      maxInstances: 'maxInstances',
      metricTarget: 'metricTarget',
      metricType: 'metricType',
      minInstances: 'minInstances',
      name: 'name',
      startTime: 'startTime',
      timeZone: 'timeZone',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'string',
      maxInstances: 'number',
      metricTarget: 'number',
      metricType: 'string',
      minInstances: 'number',
      name: 'string',
      startTime: 'string',
      timeZone: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

