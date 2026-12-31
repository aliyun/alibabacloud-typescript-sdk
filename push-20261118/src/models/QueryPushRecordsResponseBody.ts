// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryPushRecordsResponseBodyPushInfosPushInfo extends $dara.Model {
  appKey?: number;
  body?: string;
  deviceType?: string;
  messageId?: string;
  pushTime?: string;
  pushType?: string;
  source?: string;
  status?: string;
  target?: string;
  title?: string;
  static names(): { [key: string]: string } {
    return {
      appKey: 'AppKey',
      body: 'Body',
      deviceType: 'DeviceType',
      messageId: 'MessageId',
      pushTime: 'PushTime',
      pushType: 'PushType',
      source: 'Source',
      status: 'Status',
      target: 'Target',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appKey: 'number',
      body: 'string',
      deviceType: 'string',
      messageId: 'string',
      pushTime: 'string',
      pushType: 'string',
      source: 'string',
      status: 'string',
      target: 'string',
      title: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryPushRecordsResponseBodyPushInfos extends $dara.Model {
  pushInfo?: QueryPushRecordsResponseBodyPushInfosPushInfo[];
  static names(): { [key: string]: string } {
    return {
      pushInfo: 'PushInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pushInfo: { 'type': 'array', 'itemType': QueryPushRecordsResponseBodyPushInfosPushInfo },
    };
  }

  validate() {
    if(Array.isArray(this.pushInfo)) {
      $dara.Model.validateArray(this.pushInfo);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryPushRecordsResponseBody extends $dara.Model {
  /**
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @example
   * eyJwYWdlIjoyfQ==
   */
  nextToken?: string;
  /**
   * @example
   * 1
   */
  page?: number;
  /**
   * @example
   * 20
   */
  pageSize?: number;
  pushInfos?: QueryPushRecordsResponseBodyPushInfos;
  /**
   * @example
   * 9998B3CC-ED9E-4CB3-A8FB-DCC61296BFBC
   */
  requestId?: string;
  /**
   * @example
   * 128
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      page: 'Page',
      pageSize: 'PageSize',
      pushInfos: 'PushInfos',
      requestId: 'RequestId',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      page: 'number',
      pageSize: 'number',
      pushInfos: QueryPushRecordsResponseBodyPushInfos,
      requestId: 'string',
      total: 'number',
    };
  }

  validate() {
    if(this.pushInfos && typeof (this.pushInfos as any).validate === 'function') {
      (this.pushInfos as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

