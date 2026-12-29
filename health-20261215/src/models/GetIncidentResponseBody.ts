// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class GetIncidentResponseBodyDataTitle extends $dara.Model {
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

export class GetIncidentResponseBodyData extends $dara.Model {
  endTimeStamp?: number;
  lastUpdateTimeStamp?: number;
  /**
   * @remarks
   * 事件类型，service_failure为服务异常
   */
  phdType?: string;
  startTimeStamp?: number;
  /**
   * @remarks
   * 状态，1处理中，2已完成
   */
  status?: number;
  title?: GetIncidentResponseBodyDataTitle;
  /**
   * @remarks
   * 事件单号
   */
  vid?: string;
  static names(): { [key: string]: string } {
    return {
      endTimeStamp: 'EndTimeStamp',
      lastUpdateTimeStamp: 'LastUpdateTimeStamp',
      phdType: 'PhdType',
      startTimeStamp: 'StartTimeStamp',
      status: 'Status',
      title: 'Title',
      vid: 'Vid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTimeStamp: 'number',
      lastUpdateTimeStamp: 'number',
      phdType: 'string',
      startTimeStamp: 'number',
      status: 'number',
      title: GetIncidentResponseBodyDataTitle,
      vid: 'string',
    };
  }

  validate() {
    if(this.title && typeof (this.title as any).validate === 'function') {
      (this.title as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetIncidentResponseBody extends $dara.Model {
  code?: number;
  /**
   * @remarks
   * 事件基础信息
   */
  data?: GetIncidentResponseBodyData;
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
      data: GetIncidentResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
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

