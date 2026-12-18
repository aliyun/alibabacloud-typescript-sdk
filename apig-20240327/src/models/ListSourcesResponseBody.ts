// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSourcesResponseBodyDataItemsK8sSourceInfo extends $dara.Model {
  /**
   * @remarks
   * The ID of the Container Service cluster.
   * 
   * @example
   * c09212180612a42adbed6a940d01d***
   */
  clusterId?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'clusterId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSourcesResponseBodyDataItemsNacosSourceInfo extends $dara.Model {
  /**
   * @remarks
   * The access address of the Nacos instance.
   * 
   * @example
   * mse-3353***-nacos-ans.mse.aliyuncs.com:8848
   */
  address?: string;
  /**
   * @remarks
   * The ID of the Nacos registry cluster.
   * 
   * @example
   * mse-3353***
   */
  clusterId?: string;
  /**
   * @remarks
   * The Nacos instance ID.
   * 
   * @example
   * mse_prepaid_public_cn-wuf***
   */
  instanceId?: string;
  static names(): { [key: string]: string } {
    return {
      address: 'address',
      clusterId: 'clusterId',
      instanceId: 'instanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      address: 'string',
      clusterId: 'string',
      instanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSourcesResponseBodyDataItems extends $dara.Model {
  /**
   * @remarks
   * The reason for the association status of the source.
   * 
   * @example
   * Association completed
   */
  associationReason?: string;
  /**
   * @remarks
   * The association status of the source.
   * 
   * @example
   * ASSOCIATED
   */
  associationStatus?: string;
  /**
   * @remarks
   * The creation timestamp. Unit: milliseconds.
   * 
   * @example
   * 1719386834548
   */
  createTimestamp?: number;
  /**
   * @remarks
   * Specifies whether a force delete preview is supported for the ACK source.
   */
  forceDeleteSupported?: boolean;
  /**
   * @remarks
   * The information about the Container Service source.
   */
  k8sSourceInfo?: ListSourcesResponseBodyDataItemsK8sSourceInfo;
  /**
   * @remarks
   * The information about the MSE Nacos source.
   */
  nacosSourceInfo?: ListSourcesResponseBodyDataItemsNacosSourceInfo;
  /**
   * @remarks
   * The name of the source. If the source type is Container Service, the name is the name of the Container Service cluster. If the source is MSE Nacos, the name is the name of the Nacos instance.
   * 
   * @example
   * itemcenter-dev-cluster
   */
  name?: string;
  /**
   * @remarks
   * The ID of the resource group to which the source belongs.
   * 
   * @example
   * rg-aekzq6bzz5uyg2q
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The ID of the source, which uniquely identifies the source in the gateway.
   * 
   * @example
   * src-crdddallhtgtria***
   */
  sourceId?: string;
  /**
   * @remarks
   * The update timestamp. Unit: milliseconds.
   * 
   * @example
   * 1719386834548
   */
  updateTimestamp?: number;
  static names(): { [key: string]: string } {
    return {
      associationReason: 'associationReason',
      associationStatus: 'associationStatus',
      createTimestamp: 'createTimestamp',
      forceDeleteSupported: 'forceDeleteSupported',
      k8sSourceInfo: 'k8sSourceInfo',
      nacosSourceInfo: 'nacosSourceInfo',
      name: 'name',
      resourceGroupId: 'resourceGroupId',
      sourceId: 'sourceId',
      updateTimestamp: 'updateTimestamp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      associationReason: 'string',
      associationStatus: 'string',
      createTimestamp: 'number',
      forceDeleteSupported: 'boolean',
      k8sSourceInfo: ListSourcesResponseBodyDataItemsK8sSourceInfo,
      nacosSourceInfo: ListSourcesResponseBodyDataItemsNacosSourceInfo,
      name: 'string',
      resourceGroupId: 'string',
      sourceId: 'string',
      updateTimestamp: 'number',
    };
  }

  validate() {
    if(this.k8sSourceInfo && typeof (this.k8sSourceInfo as any).validate === 'function') {
      (this.k8sSourceInfo as any).validate();
    }
    if(this.nacosSourceInfo && typeof (this.nacosSourceInfo as any).validate === 'function') {
      (this.nacosSourceInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSourcesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of sources on the current page.
   */
  items?: ListSourcesResponseBodyDataItems[];
  /**
   * @remarks
   * The current page number. Pages start from 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of sources returned per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of sources that meet the query conditions.
   * 
   * @example
   * 10
   */
  totalSize?: number;
  static names(): { [key: string]: string } {
    return {
      items: 'items',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      totalSize: 'totalSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': ListSourcesResponseBodyDataItems },
      pageNumber: 'number',
      pageSize: 'number',
      totalSize: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSourcesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response status code. Ok is returned when the request succeeds.
   * 
   * @example
   * Ok
   */
  code?: string;
  /**
   * @remarks
   * The response data, which includes pagination information and the list of sources.
   */
  data?: ListSourcesResponseBodyData;
  /**
   * @remarks
   * The response message that describes the request processing result.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The ID of the request used to track the call.
   * 
   * @example
   * 8FA9BB94-915B-5299-A694-49FCC7F5DD00
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: ListSourcesResponseBodyData,
      message: 'string',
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

