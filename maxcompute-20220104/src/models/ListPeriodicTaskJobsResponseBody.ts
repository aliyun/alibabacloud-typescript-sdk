// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListPeriodicTaskJobsResponseBodyDataDataList extends $dara.Model {
  endAtTime?: number;
  instId?: string;
  status?: string;
  submittedAtTime?: number;
  static names(): { [key: string]: string } {
    return {
      endAtTime: 'endAtTime',
      instId: 'instId',
      status: 'status',
      submittedAtTime: 'submittedAtTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endAtTime: 'number',
      instId: 'string',
      status: 'string',
      submittedAtTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListPeriodicTaskJobsResponseBodyData extends $dara.Model {
  dataList?: ListPeriodicTaskJobsResponseBodyDataDataList[];
  marker?: string;
  maxItem?: number;
  static names(): { [key: string]: string } {
    return {
      dataList: 'dataList',
      marker: 'marker',
      maxItem: 'maxItem',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataList: { 'type': 'array', 'itemType': ListPeriodicTaskJobsResponseBodyDataDataList },
      marker: 'string',
      maxItem: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.dataList)) {
      $dara.Model.validateArray(this.dataList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListPeriodicTaskJobsResponseBody extends $dara.Model {
  data?: ListPeriodicTaskJobsResponseBodyData;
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
      data: ListPeriodicTaskJobsResponseBodyData,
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

