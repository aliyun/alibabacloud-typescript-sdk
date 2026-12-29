// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIncidentProgressResponseBodyDataProgressDesc extends $dara.Model {
  en?: string;
  zh?: string;
  static names(): { [key: string]: string } {
    return {
      en: 'En',
      zh: 'Zh',
    };
  }

  static types(): { [key: string]: any } {
    return {
      en: 'string',
      zh: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListIncidentProgressResponseBodyData extends $dara.Model {
  gmtCreateTimeStamp?: number;
  /**
   * @remarks
   * 事件单号
   */
  phdVid?: string;
  progressDesc?: ListIncidentProgressResponseBodyDataProgressDesc;
  static names(): { [key: string]: string } {
    return {
      gmtCreateTimeStamp: 'GmtCreateTimeStamp',
      phdVid: 'PhdVid',
      progressDesc: 'ProgressDesc',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gmtCreateTimeStamp: 'number',
      phdVid: 'string',
      progressDesc: ListIncidentProgressResponseBodyDataProgressDesc,
    };
  }

  validate() {
    if(this.progressDesc && typeof (this.progressDesc as any).validate === 'function') {
      (this.progressDesc as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListIncidentProgressResponseBody extends $dara.Model {
  code?: number;
  /**
   * @remarks
   * 处理进展列表
   */
  data?: ListIncidentProgressResponseBodyData[];
  message?: string;
  requestId?: string;
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'number',
      data: { 'type': 'array', 'itemType': ListIncidentProgressResponseBodyData },
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

