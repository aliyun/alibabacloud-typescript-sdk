// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDoctorComputeSummaryRequest extends $dara.Model {
  /**
   * @remarks
   * The cluster ID.
   * 
   * This parameter is required.
   * 
   * @example
   * c-b933c5aac8fe****
   */
  clusterId?: string;
  /**
   * @remarks
   * The type of resource to filter. Valid values:
   * - engine: Filters results by engine type.
   * - queue: Filters results by queue.
   * - cluster: Displays results for the entire cluster.   
   * 
   * If you do not specify this parameter, the information about the entire cluster is displayed by default. Only a single resource type is supported. If you specify multiple resource types, only the first one takes effect.
   * 
   * @example
   * ["queue"]
   */
  componentTypes?: string[];
  /**
   * @remarks
   * The date and time in ISO 8601 format. Example: 2023-01-01 represents January 1, 2023.
   * 
   * This parameter is required.
   * 
   * @example
   * 2023-01-01
   */
  dateTime?: string;
  /**
   * @remarks
   * The maximum number of records to return in a single request.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The token that indicates the position from which to start reading.
   * 
   * @example
   * DD6B1B2A-5837-5237-ABE4-FF0C89568980
   */
  nextToken?: string;
  /**
   * @remarks
   * The sort field. Valid values:
   * 1. vcoreSeconds: The total CPU usage of the resource.
   * 2. memSeconds: The total memory usage of the resource.
   * 3. vcoreUtilization: The average CPU utilization of the resource. This is equivalent to %CPU in Linux Top.
   * 4. memUtilization: The average memory utilization of the resource.
   * 5. vcoreSecondsDayGrowthRatio: The day-over-day growth ratio of the total CPU usage of the resource.
   * 6. memSecondsDayGrowthRatio: The day-over-day growth ratio of the total memory usage of the resource.
   * 7. readSize: The total amount of data read from the file system by the resource.
   * 8. writeSize: The total amount of data written to the file system by the resource.
   * 9. healthyJobCount: The total number of healthy jobs.
   * 10. subHealthyJobCount: The total number of sub-healthy jobs.
   * 11. unhealthyJobCount: The total number of unhealthy jobs.
   * 12. needAttentionJobCount: The total number of jobs that require attention.
   * 13. score: The resource job score.
   * 14. scoreDayGrowthRatio: The day-over-day growth ratio of the resource job score.
   * 
   * @example
   * score
   */
  orderBy?: string;
  /**
   * @remarks
   * The sort order. Valid values:
   * 
   * - ASC: ascending order
   * 
   * - DESC: descending order
   * 
   * @example
   * ASC
   */
  orderType?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      componentTypes: 'ComponentTypes',
      dateTime: 'DateTime',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      orderBy: 'OrderBy',
      orderType: 'OrderType',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      componentTypes: { 'type': 'array', 'itemType': 'string' },
      dateTime: 'string',
      maxResults: 'number',
      nextToken: 'string',
      orderBy: 'string',
      orderType: 'string',
      regionId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.componentTypes)) {
      $dara.Model.validateArray(this.componentTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

