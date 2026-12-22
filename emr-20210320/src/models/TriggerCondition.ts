// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Tag } from "./Tag";


export class TriggerCondition extends $dara.Model {
  /**
   * @remarks
   * The comparison operator. This parameter is required. Valid values:
   * - EQ: equal to.
   * - NE: not equal to.
   * - GT: greater than.
   * - LT: less than.
   * - GE: greater than or equal to.
   * - LE: less than or equal to.
   * 
   * This parameter is required.
   * 
   * @example
   * LT
   */
  comparisonOperator?: string;
  /**
   * @remarks
   * The metric name. This parameter is required and cannot be an empty character string. You can view metric names in [Add elastic scaling rules](https://help.aliyun.com/document_detail/445658.html).
   * 
   * This parameter is required.
   * 
   * @example
   * yarn_resourcemanager_queue_PendingVCores
   */
  metricName?: string;
  /**
   * @remarks
   * The statistic name. This parameter is required. Valid values:
   * - MAX: maximum value.
   * - MIN: minimum value.
   * - AVG: average value.
   * 
   * This parameter is required.
   * 
   * @example
   * AVG
   */
  statistics?: string;
  /**
   * @remarks
   * The list of metric partition tags.
   * 
   * ### For metrics with queue
   * 
   * Default value:
   * 
   * Tag key: queue_name. Value: root.
   * 
   * When you use metrics with a queue, you can set the queue_name tag to specify the queue. Ensure that you enter the full queue hierarchy name.
   * 
   * Example
   * 
   * Metric name: yarn_resourcemanager_queue_AvailableVCoresPercentage
   * 
   * Tag:
   * `queue_name: root.default.a`
   * 
   * ### For metrics with partition
   * 
   * Default value:
   * Tag key: none. Value: none.
   * > For metrics with a partition, you must set the partition_name tag and explicitly specify the partition name.
   * 
   * Example
   * 
   * Metric name: yarn_cluster_availMemoryMBByPartition
   * 
   * Tag: `partition_name: DEFAULT_PARTITION`
   */
  tags?: Tag[];
  /**
   * @remarks
   * The trigger threshold. This parameter is required.
   * 
   * This parameter is required.
   * 
   * @example
   * 12.5
   */
  threshold?: number;
  static names(): { [key: string]: string } {
    return {
      comparisonOperator: 'ComparisonOperator',
      metricName: 'MetricName',
      statistics: 'Statistics',
      tags: 'Tags',
      threshold: 'Threshold',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comparisonOperator: 'string',
      metricName: 'string',
      statistics: 'string',
      tags: { 'type': 'array', 'itemType': Tag },
      threshold: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

