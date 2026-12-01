// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTrainingJobInstanceMetricsRequest extends $dara.Model {
  /**
   * @remarks
   * The end time in UTC. The time must be in the ISO 8601 format. If this parameter is left empty, the current time is used.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2020-11-08T16:00:00Z
   */
  endTime?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * trains930928remn-master-0
   */
  instanceId?: string;
  /**
   * @remarks
   * The metric type. Valid values:
   * - GpuCoreUsage: the GPU utilization of the pod.
   * - GpuMemoryUsage: the GPU memory utilization of the pod.
   * - CpuCoreUsage: the CPU utilization of the pod.
   * - MemoryUsage: the memory utilization of the pod.
   * - NetworkInputRate: the network inbound rate (TCP/IP) of the pod (MB/s).
   * - NetworkOutputRate: the network outbound rate (TCP/IP) of the pod (MB/s).
   * - DiskReadRate: the disk read rate of the pod (MB/s).
   * - DiskWriteRate: the disk write rate of the pod (MB/s).
   * 
   * This parameter is required.
   * 
   * @example
   * GpuCoreUsage
   */
  metricType?: string;
  /**
   * @remarks
   * The start time in UTC. The time must be in the ISO 8601 format. If this parameter is left empty, the start time of the job is used.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2020-11-08T16:00:00Z
   */
  startTime?: string;
  /**
   * @remarks
   * The metric collection interval. Valid values: 1h, 30m, 5m, and 10s. h indicates hours, m indicates minutes, and s indicates seconds.
   * 
   * @example
   * 10s
   */
  timeStep?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      instanceId: 'InstanceId',
      metricType: 'MetricType',
      startTime: 'StartTime',
      timeStep: 'TimeStep',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'string',
      instanceId: 'string',
      metricType: 'string',
      startTime: 'string',
      timeStep: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

