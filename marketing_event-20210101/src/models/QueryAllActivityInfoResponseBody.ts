// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryAllActivityInfoResponseBodyData extends $dara.Model {
  activityId?: number;
  channelName?: string;
  companyName?: string;
  /**
   * @remarks
   * 返回当前报名实际关联的有效标签。无标签时为空数组。
   * 
   * @example
   * ["VIP", "思辨场"]
   */
  customerLabels?: string[];
  customerName?: string;
  email?: string;
  id?: number;
  isVipCustomer?: string;
  mobile?: string;
  QRCode?: string;
  reportFields?: string;
  static names(): { [key: string]: string } {
    return {
      activityId: 'ActivityId',
      channelName: 'ChannelName',
      companyName: 'CompanyName',
      customerLabels: 'CustomerLabels',
      customerName: 'CustomerName',
      email: 'Email',
      id: 'Id',
      isVipCustomer: 'IsVipCustomer',
      mobile: 'Mobile',
      QRCode: 'QRCode',
      reportFields: 'ReportFields',
    };
  }

  static types(): { [key: string]: any } {
    return {
      activityId: 'number',
      channelName: 'string',
      companyName: 'string',
      customerLabels: { 'type': 'array', 'itemType': 'string' },
      customerName: 'string',
      email: 'string',
      id: 'number',
      isVipCustomer: 'string',
      mobile: 'string',
      QRCode: 'string',
      reportFields: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.customerLabels)) {
      $dara.Model.validateArray(this.customerLabels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAllActivityInfoResponseBody extends $dara.Model {
  accessDeniedDetail?: string;
  code?: string;
  data?: QueryAllActivityInfoResponseBodyData[];
  httpStatusCode?: number;
  message?: string;
  requestId?: string;
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      code: 'string',
      data: { 'type': 'array', 'itemType': QueryAllActivityInfoResponseBodyData },
      httpStatusCode: 'number',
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

