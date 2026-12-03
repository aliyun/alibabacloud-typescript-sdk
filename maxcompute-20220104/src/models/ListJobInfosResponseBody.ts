// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListJobInfosResponseBodyDataJobInfoListSceneResults extends $dara.Model {
  /**
   * @remarks
   * The details of the intelligent diagnosis result.
   * 
   * @example
   * This job uses annual and monthly computing resources. It may be that the job is waiting for resources due to the large amount of overall job running data, many resources requested, and low job priority. Please go to Resource Consumption to view the specific situation. You can also go to Cost Optimization to see if you need to adjust resource configuration.
   */
  description?: string;
  /**
   * @remarks
   * The node information for data skew and data bloat. This parameter is returned only when the diagnosis scenario is data skew or data bloat.
   * 
   * @example
   * {"jobinsight_data_skew_node":"Worker M1#10000_0"}
   */
  params?: { [key: string]: string };
  /**
   * @remarks
   * The scenario of the intelligent diagnosis result.
   * 
   * @example
   * LackResource
   */
  scene?: string;
  /**
   * @remarks
   * The tag of the intelligent diagnosis result.
   * 
   * @example
   * SubscriptionLackResource
   */
  sceneTag?: string;
  /**
   * @remarks
   * The summary of the intelligent diagnosis result.
   * 
   * @example
   * Insufficient computing resources available for the job. Click to view details.
   */
  summary?: string;
  /**
   * @remarks
   * The type of the intelligent diagnosis result.
   * 
   * @example
   * warning
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      params: 'params',
      scene: 'scene',
      sceneTag: 'sceneTag',
      summary: 'summary',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      params: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      scene: 'string',
      sceneTag: 'string',
      summary: 'string',
      type: 'string',
    };
  }

  validate() {
    if(this.params) {
      $dara.Model.validateMap(this.params);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListJobInfosResponseBodyDataJobInfoList extends $dara.Model {
  /**
   * @remarks
   * The cluster ID.
   * 
   * @example
   * AY20A
   */
  cluster?: string;
  /**
   * @remarks
   * The CU snapshot ratio of the job.
   * 
   * @example
   * 0.48
   */
  cuSnapshot?: number;
  /**
   * @remarks
   * The total CU usage.
   * 
   * @example
   * 10
   */
  cuUsage?: number;
  /**
   * @remarks
   * The end time of the job. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 0
   */
  endAtTime?: number;
  /**
   * @remarks
   * The DataWorks node ID.
   * 
   * @example
   * node_4
   */
  extNodeId?: string;
  /**
   * @remarks
   * The name of the external scheduling platform that submitted the job.
   * 
   * @example
   * ods_wfq_company_industry_di
   */
  extNodeName?: string;
  /**
   * @remarks
   * The execution owner.
   * 
   * @example
   * duty_2
   */
  extNodeOnDuty?: string;
  /**
   * @remarks
   * The upstream platform.
   * 
   * @example
   * platform_3
   */
  extPlantFrom?: string;
  /**
   * @remarks
   * The identifier of the external scheduling platform that submitted the job.
   * 
   * @example
   * dataworks
   */
  extPlatformId?: string;
  /**
   * @remarks
   * The amount of data scanned by the job. Unit: bytes.
   * 
   * @example
   * 1234
   */
  inputBytes?: number;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * 20230410050036549gfmsdwf60gg
   */
  instanceId?: string;
  /**
   * @remarks
   * The account that submitted the job.
   * 
   * @example
   * ALIYUN$xxx@test.aliyunid.com
   */
  jobOwner?: string;
  /**
   * @remarks
   * The job types.
   * 
   * @example
   * SQL
   */
  jobType?: string;
  /**
   * @remarks
   * The memory snapshot ratio of the job.
   * 
   * @example
   * 0.42
   */
  memorySnapshot?: number;
  /**
   * @remarks
   * The total memory usage.
   * 
   * @example
   * 40
   */
  memoryUsage?: number;
  /**
   * @remarks
   * The priority.
   * 
   * @example
   * 1
   */
  priority?: number;
  /**
   * @remarks
   * The MaxCompute project name.
   * 
   * @example
   * openrec_new
   */
  project?: string;
  /**
   * @remarks
   * The nickname of the quota used by the job.
   * 
   * @example
   * my_quota
   */
  quotaNickname?: string;
  /**
   * @remarks
   * The quota type.
   * 
   * @example
   * subscription
   */
  quotaType?: string;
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
   * The role assumption used to commit the job.
   * 
   * @example
   * aliyunservicerole
   */
  roleSessionName?: string;
  /**
   * @remarks
   * The start time of the job. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1672112113
   */
  runningAtTime?: number;
  /**
   * @remarks
   * The running time. Unit: seconds.
   * 
   * @example
   * 800
   */
  runningTime?: number;
  /**
   * @remarks
   * The intelligent diagnosis results.
   */
  sceneResults?: ListJobInfosResponseBodyDataJobInfoListSceneResults[];
  /**
   * @remarks
   * The SQL signature.
   * 
   * @example
   * i094KijGrN3kOXZ74kbexB77XQY=
   */
  signature?: string;
  /**
   * @remarks
   * The status.
   * 
   * @example
   * running
   */
  status?: string;
  /**
   * @remarks
   * The snapshot status of the job.
   * 
   * @example
   * running
   */
  statusSnapshot?: string;
  /**
   * @remarks
   * The submission time of the job. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1672112013
   */
  submittedAtTime?: number;
  /**
   * @remarks
   * The tags.
   * 
   * @example
   * []
   */
  tags?: string;
  /**
   * @remarks
   * The task name.
   * 
   * @example
   * console_query_task_1788796813532
   */
  taskName?: string;
  /**
   * @remarks
   * The tenant ID.
   * 
   * @example
   * 213065738244354
   */
  tenantId?: string;
  /**
   * @remarks
   * The total running time.
   * 
   * @example
   * 900
   */
  totalTime?: number;
  /**
   * @remarks
   * The waiting time. Unit: seconds.
   * 
   * @example
   * 100
   */
  waitingTime?: number;
  static names(): { [key: string]: string } {
    return {
      cluster: 'cluster',
      cuSnapshot: 'cuSnapshot',
      cuUsage: 'cuUsage',
      endAtTime: 'endAtTime',
      extNodeId: 'extNodeId',
      extNodeName: 'extNodeName',
      extNodeOnDuty: 'extNodeOnDuty',
      extPlantFrom: 'extPlantFrom',
      extPlatformId: 'extPlatformId',
      inputBytes: 'inputBytes',
      instanceId: 'instanceId',
      jobOwner: 'jobOwner',
      jobType: 'jobType',
      memorySnapshot: 'memorySnapshot',
      memoryUsage: 'memoryUsage',
      priority: 'priority',
      project: 'project',
      quotaNickname: 'quotaNickname',
      quotaType: 'quotaType',
      region: 'region',
      roleSessionName: 'roleSessionName',
      runningAtTime: 'runningAtTime',
      runningTime: 'runningTime',
      sceneResults: 'sceneResults',
      signature: 'signature',
      status: 'status',
      statusSnapshot: 'statusSnapshot',
      submittedAtTime: 'submittedAtTime',
      tags: 'tags',
      taskName: 'taskName',
      tenantId: 'tenantId',
      totalTime: 'totalTime',
      waitingTime: 'waitingTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cluster: 'string',
      cuSnapshot: 'number',
      cuUsage: 'number',
      endAtTime: 'number',
      extNodeId: 'string',
      extNodeName: 'string',
      extNodeOnDuty: 'string',
      extPlantFrom: 'string',
      extPlatformId: 'string',
      inputBytes: 'number',
      instanceId: 'string',
      jobOwner: 'string',
      jobType: 'string',
      memorySnapshot: 'number',
      memoryUsage: 'number',
      priority: 'number',
      project: 'string',
      quotaNickname: 'string',
      quotaType: 'string',
      region: 'string',
      roleSessionName: 'string',
      runningAtTime: 'number',
      runningTime: 'number',
      sceneResults: { 'type': 'array', 'itemType': ListJobInfosResponseBodyDataJobInfoListSceneResults },
      signature: 'string',
      status: 'string',
      statusSnapshot: 'string',
      submittedAtTime: 'number',
      tags: 'string',
      taskName: 'string',
      tenantId: 'string',
      totalTime: 'number',
      waitingTime: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.sceneResults)) {
      $dara.Model.validateArray(this.sceneResults);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListJobInfosResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of job information.
   */
  jobInfoList?: ListJobInfosResponseBodyDataJobInfoList[];
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 2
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
   * The total number of returned results.
   * 
   * @example
   * 64
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      jobInfoList: 'jobInfoList',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobInfoList: { 'type': 'array', 'itemType': ListJobInfosResponseBodyDataJobInfoList },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.jobInfoList)) {
      $dara.Model.validateArray(this.jobInfoList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListJobInfosResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: ListJobInfosResponseBodyData;
  /**
   * @remarks
   * Indicates whether the request is successful. If the value is not empty and is not 200, the request failed.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0bc13a9516807484336515320e38f5
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListJobInfosResponseBodyData,
      httpCode: 'number',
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

