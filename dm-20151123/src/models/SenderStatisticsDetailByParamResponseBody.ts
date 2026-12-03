// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SenderStatisticsDetailByParamResponseBodyDataMailDetail extends $dara.Model {
  accountName?: string;
  /**
   * **if can be null:**
   * true
   */
  configSetId?: string;
  /**
   * **if can be null:**
   * true
   */
  configSetName?: string;
  errorClassification?: string;
  /**
   * **if can be null:**
   * true
   */
  ipPoolId?: string;
  /**
   * **if can be null:**
   * true
   */
  ipPoolName?: string;
  lastUpdateTime?: string;
  message?: string;
  status?: number;
  subject?: string;
  toAddress?: string;
  utcLastUpdateTime?: string;
  static names(): { [key: string]: string } {
    return {
      accountName: 'AccountName',
      configSetId: 'ConfigSetId',
      configSetName: 'ConfigSetName',
      errorClassification: 'ErrorClassification',
      ipPoolId: 'IpPoolId',
      ipPoolName: 'IpPoolName',
      lastUpdateTime: 'LastUpdateTime',
      message: 'Message',
      status: 'Status',
      subject: 'Subject',
      toAddress: 'ToAddress',
      utcLastUpdateTime: 'UtcLastUpdateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountName: 'string',
      configSetId: 'string',
      configSetName: 'string',
      errorClassification: 'string',
      ipPoolId: 'string',
      ipPoolName: 'string',
      lastUpdateTime: 'string',
      message: 'string',
      status: 'number',
      subject: 'string',
      toAddress: 'string',
      utcLastUpdateTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SenderStatisticsDetailByParamResponseBodyData extends $dara.Model {
  mailDetail?: SenderStatisticsDetailByParamResponseBodyDataMailDetail[];
  static names(): { [key: string]: string } {
    return {
      mailDetail: 'mailDetail',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mailDetail: { 'type': 'array', 'itemType': SenderStatisticsDetailByParamResponseBodyDataMailDetail },
    };
  }

  validate() {
    if(Array.isArray(this.mailDetail)) {
      $dara.Model.validateArray(this.mailDetail);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SenderStatisticsDetailByParamResponseBody extends $dara.Model {
  /**
   * @remarks
   * The offset for pagination. If more results are available, set the return value to the NextStart parameter in the next request.
   * 
   * @example
   * 90f0243616#203#a***@example.net-1658817689#a***@example.net.247141122178
   */
  nextStart?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * B5AB8EBB-EE64-4BB2-B085-B92CC5DEDC41
   */
  requestId?: string;
  data?: SenderStatisticsDetailByParamResponseBodyData;
  static names(): { [key: string]: string } {
    return {
      nextStart: 'NextStart',
      requestId: 'RequestId',
      data: 'data',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nextStart: 'string',
      requestId: 'string',
      data: SenderStatisticsDetailByParamResponseBodyData,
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

