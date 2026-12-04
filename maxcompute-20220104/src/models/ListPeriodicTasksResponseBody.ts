// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListPeriodicTasksResponseBodyDataDataList extends $dara.Model {
  createdTime?: number;
  id?: string;
  lastModifiedTime?: number;
  name?: string;
  owner?: string;
  status?: string;
  static names(): { [key: string]: string } {
    return {
      createdTime: 'createdTime',
      id: 'id',
      lastModifiedTime: 'lastModifiedTime',
      name: 'name',
      owner: 'owner',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdTime: 'number',
      id: 'string',
      lastModifiedTime: 'number',
      name: 'string',
      owner: 'string',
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

export class ListPeriodicTasksResponseBodyData extends $dara.Model {
  dataList?: ListPeriodicTasksResponseBodyDataDataList[];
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
      dataList: { 'type': 'array', 'itemType': ListPeriodicTasksResponseBodyDataDataList },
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

export class ListPeriodicTasksResponseBody extends $dara.Model {
  data?: ListPeriodicTasksResponseBodyData;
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
      data: ListPeriodicTasksResponseBodyData,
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

