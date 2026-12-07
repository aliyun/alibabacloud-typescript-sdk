// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsGroupSubDetailResponseBodyDataSubscriptionDataListSubscriptionDataList extends $dara.Model {
  subString?: string;
  topic?: string;
  static names(): { [key: string]: string } {
    return {
      subString: 'SubString',
      topic: 'Topic',
    };
  }

  static types(): { [key: string]: any } {
    return {
      subString: 'string',
      topic: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OnsGroupSubDetailResponseBodyDataSubscriptionDataList extends $dara.Model {
  subscriptionDataList?: OnsGroupSubDetailResponseBodyDataSubscriptionDataListSubscriptionDataList[];
  static names(): { [key: string]: string } {
    return {
      subscriptionDataList: 'SubscriptionDataList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      subscriptionDataList: { 'type': 'array', 'itemType': OnsGroupSubDetailResponseBodyDataSubscriptionDataListSubscriptionDataList },
    };
  }

  validate() {
    if(Array.isArray(this.subscriptionDataList)) {
      $dara.Model.validateArray(this.subscriptionDataList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OnsGroupSubDetailResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the group to query.
   * 
   * @example
   * GID_test_group_id
   */
  groupId?: string;
  /**
   * @remarks
   * The consumption mode. Valid values:
   * 
   * - **CLUSTERING**: Cluster subscription.
   * 
   * - **BROADCASTING**: Broadcast subscription.
   * 
   * For more information about consumption modes, see [Cluster consumption and broadcast consumption](https://help.aliyun.com/document_detail/43163.html).
   * 
   * @example
   * CLUSTERING
   */
  messageModel?: string;
  /**
   * @remarks
   * Indicates whether the consumer is online.
   * 
   * @example
   * true
   */
  online?: boolean;
  subscriptionDataList?: OnsGroupSubDetailResponseBodyDataSubscriptionDataList;
  static names(): { [key: string]: string } {
    return {
      groupId: 'GroupId',
      messageModel: 'MessageModel',
      online: 'Online',
      subscriptionDataList: 'SubscriptionDataList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupId: 'string',
      messageModel: 'string',
      online: 'boolean',
      subscriptionDataList: OnsGroupSubDetailResponseBodyDataSubscriptionDataList,
    };
  }

  validate() {
    if(this.subscriptionDataList && typeof (this.subscriptionDataList as any).validate === 'function') {
      (this.subscriptionDataList as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OnsGroupSubDetailResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned Data object.
   */
  data?: OnsGroupSubDetailResponseBodyData;
  /**
   * @remarks
   * The common parameter. The ID of each request is unique and can be used to troubleshoot and locate issues.
   * 
   * @example
   * 3364E875-013B-442A-BC3C-C1A84DC6****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: OnsGroupSubDetailResponseBodyData,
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

