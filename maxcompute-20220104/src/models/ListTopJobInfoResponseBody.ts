// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTopJobInfoResponseBodyDataTopJobInfoList extends $dara.Model {
  id?: string;
  status?: string;
  valueMap?: { [key: string]: number };
  static names(): { [key: string]: string } {
    return {
      id: 'id',
      status: 'status',
      valueMap: 'valueMap',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      status: 'string',
      valueMap: { 'type': 'map', 'keyType': 'string', 'valueType': 'number' },
    };
  }

  validate() {
    if(this.valueMap) {
      $dara.Model.validateMap(this.valueMap);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTopJobInfoResponseBodyData extends $dara.Model {
  jobInfoType?: string;
  metric?: string;
  topJobInfoList?: ListTopJobInfoResponseBodyDataTopJobInfoList[];
  type?: string;
  static names(): { [key: string]: string } {
    return {
      jobInfoType: 'jobInfoType',
      metric: 'metric',
      topJobInfoList: 'topJobInfoList',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobInfoType: 'string',
      metric: 'string',
      topJobInfoList: { 'type': 'array', 'itemType': ListTopJobInfoResponseBodyDataTopJobInfoList },
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.topJobInfoList)) {
      $dara.Model.validateArray(this.topJobInfoList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTopJobInfoResponseBody extends $dara.Model {
  data?: ListTopJobInfoResponseBodyData;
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
      data: ListTopJobInfoResponseBodyData,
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

