// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetPeriodicTaskResponseBodyData extends $dara.Model {
  condition?: string;
  createdTime?: number;
  executeCnt?: number;
  id?: string;
  lastExecuteTime?: number;
  lastModifiedTime?: number;
  name?: string;
  owner?: string;
  query?: string;
  scheduleText?: string;
  status?: string;
  static names(): { [key: string]: string } {
    return {
      condition: 'condition',
      createdTime: 'createdTime',
      executeCnt: 'executeCnt',
      id: 'id',
      lastExecuteTime: 'lastExecuteTime',
      lastModifiedTime: 'lastModifiedTime',
      name: 'name',
      owner: 'owner',
      query: 'query',
      scheduleText: 'scheduleText',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      condition: 'string',
      createdTime: 'number',
      executeCnt: 'number',
      id: 'string',
      lastExecuteTime: 'number',
      lastModifiedTime: 'number',
      name: 'string',
      owner: 'string',
      query: 'string',
      scheduleText: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetPeriodicTaskResponseBody extends $dara.Model {
  data?: GetPeriodicTaskResponseBodyData;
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
      data: GetPeriodicTaskResponseBodyData,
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

