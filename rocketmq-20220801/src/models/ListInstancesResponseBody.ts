// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListInstancesResponseBodyDataListProductInfo extends $dara.Model {
  /**
   * @remarks
   * The capacity pattern. Valid values:
   * - provisioned: Provisioned and elastic.
   * - ondemand: Pay-as-you-go.
   * 
   * @example
   * provisioned
   */
  capacityType?: string;
  /**
   * @remarks
   * Specifies whether the message trace feature is enabled. Valid values:
   * - true: The message trace feature is enabled.
   * - false: The message trace feature is disabled.
   * 
   * <props="intl">This parameter does not take effect. The instance supports the message trace feature by default regardless of the parameter value.
   * <props="china">This parameter takes effect only for serverless instances. If the message trace feature is enabled, message trace fees are incurred. For more information about billing, see [Serverless billing](https://help.aliyun.com/document_detail/2586280.html).
   * 
   * <props="china">This parameter does not take effect for pay-as-you-go and subscription instances. These instances support the message trace feature by default regardless of the parameter value.
   * 
   * @example
   * true
   */
  traceOn?: boolean;
  static names(): { [key: string]: string } {
    return {
      capacityType: 'capacityType',
      traceOn: 'traceOn',
    };
  }

  static types(): { [key: string]: any } {
    return {
      capacityType: 'string',
      traceOn: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListInstancesResponseBodyDataListTags extends $dara.Model {
  /**
   * @remarks
   * The key of the resource tag.
   * 
   * @example
   * key
   */
  key?: string;
  /**
   * @remarks
   * The value of the resource tag.
   * 
   * @example
   * value
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'key',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListInstancesResponseBodyDataList extends $dara.Model {
  /**
   * @remarks
   * The commodity code of the MSMQ queue RocketMQ 5.x series instance, such as ons_rmqsub_public_cn.
   * 
   * @example
   * ons_rmqsub_public_cn
   */
  commodityCode?: string;
  /**
   * @remarks
   * The time when the instance version was updated. The format is YYYY-MM-DD HH:mm:ss.
   * 
   * @example
   * 2022-08-01 00:00:00
   * 
   * @deprecated
   */
  createTime?: string;
  /**
   * @remarks
   * The creation timestamp.
   * 
   * @example
   * 1794463060974
   */
  createTimestamp?: number;
  /**
   * @remarks
   * The time when the instance expires. The format is YYYY-MM-DD HH:mm:ss.
   * 
   * @example
   * 2022-09-01 00:00:00
   * 
   * @deprecated
   */
  expireTime?: string;
  /**
   * @remarks
   * The time when the instance expires.
   * 
   * @example
   * 1794463060974
   */
  expireTimestamp?: number;
  /**
   * @remarks
   * The version end timestamp.
   * 
   * @example
   * 1797411322000
   */
  gmtEndTimestamp?: number;
  /**
   * @remarks
   * The version start timestamp.
   * 
   * @example
   * 1797324922000
   */
  gmtStartTimestamp?: number;
  /**
   * @remarks
   * The number of consumer groups created in the instance.
   * 
   * @example
   * 10
   */
  groupCount?: number;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * rmq-cn-7e22ody****
   */
  instanceId?: string;
  /**
   * @remarks
   * The instance name.
   * 
   * @example
   * test instance
   */
  instanceName?: string;
  /**
   * @remarks
   * The billing method of the instance. Valid values:
   * - PayAsYouGo: Pay-as-you-go.
   * - Subscription: Subscription.
   * 
   * @example
   * Subscription
   */
  paymentType?: string;
  /**
   * @remarks
   * The product information.
   */
  productInfo?: ListInstancesResponseBodyDataListProductInfo;
  /**
   * @remarks
   * The ID of the region to which the instance belongs.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The time when the instance is released. The format is YYYY-MM-DD HH:mm:ss.
   * 
   * @example
   * 2022-09-07 00:00:00
   * 
   * @deprecated
   */
  releaseTime?: string;
  /**
   * @remarks
   * The instance release time.
   * 
   * @example
   * 1794463060974
   */
  releaseTimestamp?: number;
  /**
   * @remarks
   * The remarks of the instance.
   * 
   * @example
   * This is remark for instance.
   */
  remark?: string;
  /**
   * @remarks
   * The ID of the resource group to which the instance belongs.
   * 
   * @example
   * rg-acfmx7caj******
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The primary series code of the instance. Valid values:
   * - standard: Standard Edition.
   * - ultimate: Platinum Edition.
   * - professional: Professional Edition.
   * - shared: Shared Edition.
   * - dedicated: Exclusive Edition.
   * 
   * @example
   * standard
   */
  seriesCode?: string;
  /**
   * @remarks
   * The service encoding of the instance. The service encoding for MSMQ queue RocketMQ is rmq.
   * 
   * @example
   * rmq
   */
  serviceCode?: string;
  /**
   * @remarks
   * The time when the instance was created. The format is YYYY-MM-DD HH:mm:ss.
   * 
   * @example
   * 2022-08-01 00:00:00
   * 
   * @deprecated
   */
  startTime?: string;
  /**
   * @remarks
   * The instance start time.
   * 
   * @example
   * 1794463060974
   */
  startTimestamp?: number;
  /**
   * @remarks
   * The instance status. Valid values:
   * - RELEASED: Released.
   * - RUNNING: Running.
   * - STOPPED: Stopped.
   * - CHANGING: Changing.
   * - CREATING: Creating.
   * 
   * @example
   * RUNNING
   */
  status?: string;
  /**
   * @remarks
   * The sub-series code of the instance. Valid values:
   * - cluster_ha: Cluster High-availability Edition.
   * - single_node: Single-node Edition.
   * - serverless: Serverless Edition.
   * 
   * @example
   * cluster_ha
   */
  subSeriesCode?: string;
  /**
   * @remarks
   * The list of resource tags.
   */
  tags?: ListInstancesResponseBodyDataListTags[];
  /**
   * @remarks
   * The number of topics created in the instance.
   * 
   * @example
   * 20
   */
  topicCount?: number;
  /**
   * @remarks
   * The time when the instance was last modified. The format is YYYY-MM-DD HH:mm:ss.
   * 
   * @example
   * 2022-08-02 00:00:00
   * 
   * @deprecated
   */
  updateTime?: string;
  /**
   * @remarks
   * The modification timestamp.
   * 
   * @example
   * 1794463060974
   */
  updateTimestamp?: number;
  /**
   * @remarks
   * The ID of the user who owns the instance.
   * 
   * @example
   * 6W0xz2uPfiwp****
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      commodityCode: 'commodityCode',
      createTime: 'createTime',
      createTimestamp: 'createTimestamp',
      expireTime: 'expireTime',
      expireTimestamp: 'expireTimestamp',
      gmtEndTimestamp: 'gmtEndTimestamp',
      gmtStartTimestamp: 'gmtStartTimestamp',
      groupCount: 'groupCount',
      instanceId: 'instanceId',
      instanceName: 'instanceName',
      paymentType: 'paymentType',
      productInfo: 'productInfo',
      regionId: 'regionId',
      releaseTime: 'releaseTime',
      releaseTimestamp: 'releaseTimestamp',
      remark: 'remark',
      resourceGroupId: 'resourceGroupId',
      seriesCode: 'seriesCode',
      serviceCode: 'serviceCode',
      startTime: 'startTime',
      startTimestamp: 'startTimestamp',
      status: 'status',
      subSeriesCode: 'subSeriesCode',
      tags: 'tags',
      topicCount: 'topicCount',
      updateTime: 'updateTime',
      updateTimestamp: 'updateTimestamp',
      userId: 'userId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commodityCode: 'string',
      createTime: 'string',
      createTimestamp: 'number',
      expireTime: 'string',
      expireTimestamp: 'number',
      gmtEndTimestamp: 'number',
      gmtStartTimestamp: 'number',
      groupCount: 'number',
      instanceId: 'string',
      instanceName: 'string',
      paymentType: 'string',
      productInfo: ListInstancesResponseBodyDataListProductInfo,
      regionId: 'string',
      releaseTime: 'string',
      releaseTimestamp: 'number',
      remark: 'string',
      resourceGroupId: 'string',
      seriesCode: 'string',
      serviceCode: 'string',
      startTime: 'string',
      startTimestamp: 'number',
      status: 'string',
      subSeriesCode: 'string',
      tags: { 'type': 'array', 'itemType': ListInstancesResponseBodyDataListTags },
      topicCount: 'number',
      updateTime: 'string',
      updateTimestamp: 'number',
      userId: 'string',
    };
  }

  validate() {
    if(this.productInfo && typeof (this.productInfo as any).validate === 'function') {
      (this.productInfo as any).validate();
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListInstancesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The paginated data.
   */
  list?: ListInstancesResponseBodyDataList[];
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The page size.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of returned results.
   * 
   * @example
   * 100
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      list: 'list',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      list: { 'type': 'array', 'itemType': ListInstancesResponseBodyDataList },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.list)) {
      $dara.Model.validateArray(this.list);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListInstancesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * MissingPageNumber
   */
  code?: string;
  /**
   * @remarks
   * The response data.
   */
  data?: ListInstancesResponseBodyData;
  /**
   * @remarks
   * The dynamic error code.
   * 
   * @example
   * PageNumber
   */
  dynamicCode?: string;
  /**
   * @remarks
   * The dynamic error message.
   * 
   * @example
   * pageNumber
   */
  dynamicMessage?: string;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 400
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * Parameter pageNumber is mandatory for this action .
   */
  message?: string;
  /**
   * @remarks
   * The request ID. Each request ID is unique and can be used for troubleshooting and issue resolution.
   * 
   * @example
   * 84445A20-2B50-5306-A3C0-AF99FC1833C6
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the operation is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      dynamicCode: 'dynamicCode',
      dynamicMessage: 'dynamicMessage',
      httpStatusCode: 'httpStatusCode',
      message: 'message',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: ListInstancesResponseBodyData,
      dynamicCode: 'string',
      dynamicMessage: 'string',
      httpStatusCode: 'number',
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

