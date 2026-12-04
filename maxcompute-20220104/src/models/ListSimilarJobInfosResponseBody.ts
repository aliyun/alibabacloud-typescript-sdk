// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSimilarJobInfosResponseBodyDataJobInfoList extends $dara.Model {
  cu?: number;
  cuUsage?: number;
  extNodeId?: string;
  extNodeName?: string;
  inputBytes?: number;
  instanceId?: string;
  jobOwner?: string;
  jobType?: string;
  memoryUsage?: number;
  priority?: number;
  project?: string;
  quotaNickname?: string;
  quotaType?: string;
  runningTime?: number;
  signature?: string;
  status?: string;
  submittedAtTime?: number;
  taskName?: string;
  waitingTime?: number;
  static names(): { [key: string]: string } {
    return {
      cu: 'cu',
      cuUsage: 'cuUsage',
      extNodeId: 'extNodeId',
      extNodeName: 'extNodeName',
      inputBytes: 'inputBytes',
      instanceId: 'instanceId',
      jobOwner: 'jobOwner',
      jobType: 'jobType',
      memoryUsage: 'memoryUsage',
      priority: 'priority',
      project: 'project',
      quotaNickname: 'quotaNickname',
      quotaType: 'quotaType',
      runningTime: 'runningTime',
      signature: 'signature',
      status: 'status',
      submittedAtTime: 'submittedAtTime',
      taskName: 'taskName',
      waitingTime: 'waitingTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cu: 'number',
      cuUsage: 'number',
      extNodeId: 'string',
      extNodeName: 'string',
      inputBytes: 'number',
      instanceId: 'string',
      jobOwner: 'string',
      jobType: 'string',
      memoryUsage: 'number',
      priority: 'number',
      project: 'string',
      quotaNickname: 'string',
      quotaType: 'string',
      runningTime: 'number',
      signature: 'string',
      status: 'string',
      submittedAtTime: 'number',
      taskName: 'string',
      waitingTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSimilarJobInfosResponseBodyData extends $dara.Model {
  jobInfoList?: ListSimilarJobInfosResponseBodyDataJobInfoList[];
  pageNumber?: number;
  pageSize?: number;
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
      jobInfoList: { 'type': 'array', 'itemType': ListSimilarJobInfosResponseBodyDataJobInfoList },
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

export class ListSimilarJobInfosResponseBody extends $dara.Model {
  data?: ListSimilarJobInfosResponseBodyData;
  errorCode?: string;
  errorMsg?: string;
  httpCode?: number;
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListSimilarJobInfosResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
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

