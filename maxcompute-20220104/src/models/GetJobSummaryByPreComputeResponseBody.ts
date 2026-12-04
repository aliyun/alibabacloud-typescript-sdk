// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetJobSummaryByPreComputeResponseBodyDataJobSummaryInfoList extends $dara.Model {
  endNum?: number;
  runNum?: number;
  submittedNum?: number;
  time?: number;
  total?: number;
  static names(): { [key: string]: string } {
    return {
      endNum: 'endNum',
      runNum: 'runNum',
      submittedNum: 'submittedNum',
      time: 'time',
      total: 'total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endNum: 'number',
      runNum: 'number',
      submittedNum: 'number',
      time: 'number',
      total: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetJobSummaryByPreComputeResponseBodyData extends $dara.Model {
  jobSummaryInfoList?: GetJobSummaryByPreComputeResponseBodyDataJobSummaryInfoList[];
  static names(): { [key: string]: string } {
    return {
      jobSummaryInfoList: 'jobSummaryInfoList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobSummaryInfoList: { 'type': 'array', 'itemType': GetJobSummaryByPreComputeResponseBodyDataJobSummaryInfoList },
    };
  }

  validate() {
    if(Array.isArray(this.jobSummaryInfoList)) {
      $dara.Model.validateArray(this.jobSummaryInfoList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetJobSummaryByPreComputeResponseBody extends $dara.Model {
  data?: GetJobSummaryByPreComputeResponseBodyData;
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
      data: GetJobSummaryByPreComputeResponseBodyData,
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

