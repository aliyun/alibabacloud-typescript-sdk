// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeElasticPlanJobsResponseBodyJobs extends $dara.Model {
  /**
   * @remarks
   * The elastic resources.
   * > - If Type is set to EXECUTOR, this parameter indicates the elastic resources of the current resource group.
   * > - If Type is set to WORKER, this parameter indicates the total elastic storage resources of the current cluster.
   * 
   * @example
   * 16ACU
   */
  elasticAcu?: string;
  /**
   * @remarks
   * The name of the elastic plan.
   * 
   * @example
   * test
   */
  elasticPlanName?: string;
  /**
   * @remarks
   * The end time of the job.
   * 
   * > The time is in the yyyy-MM-ddTHH:mm:ssZ format.
   * 
   * @example
   * 2022-01-01T12:01:00Z
   */
  endTime?: string;
  /**
   * @remarks
   * The number of instances.
   * > - If Type is set to EXECUTOR, this parameter indicates the current number of compute nodes.
   * > - If Type is set to WORKER, this parameter indicates the number of storage replica sets in the current cluster.
   * 
   * @example
   * 1
   */
  instanceSize?: number;
  /**
   * @remarks
   * The reserved resources.
   * > - If Type is set to EXECUTOR, this parameter indicates the reserved resources of the current resource group.
   * > - If Type is set to WORKER, this parameter indicates the total reserved storage resources of the current cluster.
   * 
   * @example
   * 16ACU
   */
  reserveAcu?: string;
  /**
   * @remarks
   * The name of the resource group.
   * 
   * @example
   * test
   */
  resourceGroupName?: string;
  /**
   * @remarks
   * The start time of the job.
   * > The time is in the yyyy-MM-ddTHH:mm:ssZ format.
   * 
   * @example
   * 2022-01-01T11:01:00Z
   */
  startTime?: string;
  /**
   * @remarks
   * The job status. Valid values:
   * - RUNNING: The job is running.
   * - SUCCESSFUL: The job succeeded.
   * - FAILED: The job failed.
   * 
   * @example
   * SUCCESSFUL
   */
  status?: string;
  /**
   * @remarks
   * The target specifications.
   * 
   * @example
   * 32ACU
   */
  targetSize?: string;
  /**
   * @remarks
   * The total resources.
   * > - If Type is set to EXECUTOR, this parameter indicates the total compute resources of the resource group.
   * > - If Type is set to WORKER, this parameter indicates the total storage resources of the cluster.
   * 
   * @example
   * 32ACU
   */
  totalAcu?: string;
  /**
   * @remarks
   * The elastic plan job type. Valid values:
   * - EXECUTORE: The Interactive resource group type, which is the compute resource type.
   * - WORKER: The storage acceleration service (EIU).
   * 
   * @example
   * EXECUTOR
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      elasticAcu: 'ElasticAcu',
      elasticPlanName: 'ElasticPlanName',
      endTime: 'EndTime',
      instanceSize: 'InstanceSize',
      reserveAcu: 'ReserveAcu',
      resourceGroupName: 'ResourceGroupName',
      startTime: 'StartTime',
      status: 'Status',
      targetSize: 'TargetSize',
      totalAcu: 'TotalAcu',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      elasticAcu: 'string',
      elasticPlanName: 'string',
      endTime: 'string',
      instanceSize: 'number',
      reserveAcu: 'string',
      resourceGroupName: 'string',
      startTime: 'string',
      status: 'string',
      targetSize: 'string',
      totalAcu: 'string',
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

export class DescribeElasticPlanJobsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of jobs.
   */
  jobs?: DescribeElasticPlanJobsResponseBodyJobs[];
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A5C433C2-001F-58E3-99F5-3274C14DF8BD
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of jobs.
   * 
   * @example
   * 15
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      jobs: 'Jobs',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobs: { 'type': 'array', 'itemType': DescribeElasticPlanJobsResponseBodyJobs },
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.jobs)) {
      $dara.Model.validateArray(this.jobs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

