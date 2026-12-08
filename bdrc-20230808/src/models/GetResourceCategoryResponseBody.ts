// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetResourceCategoryResponseBodyDataResourceCount extends $dara.Model {
  /**
   * @remarks
   * The resource count of each type.
   * 
   * @example
   * 1
   */
  count?: number;
  /**
   * @remarks
   * The type of the resource.
   * 
   * @example
   * ACS::ECS::Instance
   */
  resourceType?: string;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      resourceType: 'ResourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      resourceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetResourceCategoryResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The applicable product type. An empty value indicates that all products are matched.
   * 
   * @example
   * ecs
   */
  productType?: string;
  /**
   * @remarks
   * The globally unique ID of the resource category.
   * 
   * @example
   * rc-123***7890
   */
  resourceCategoryId?: string;
  /**
   * @remarks
   * The name of the resource category. The name is unique within a namespace.
   * 
   * @example
   * My***ResourceCategory
   */
  resourceCategoryName?: string;
  /**
   * @remarks
   * The type of the resource category. Valid values:
   * - DEFAULT: The default group. It is created by the system and cannot be deleted.
   * - CUSTOM: The custom group. It can be deleted.
   * 
   * @example
   * CUSTOM
   */
  resourceCategoryType?: string;
  /**
   * @remarks
   * The resource count of each type.
   */
  resourceCount?: GetResourceCategoryResponseBodyDataResourceCount[];
  /**
   * @remarks
   * The resource matcher. An empty value indicates that no resources are matched.
   * 
   * @example
   * {\"type\":\"BOOL\",\"operator\":\"AND\",\"values\":[{\"type\":\"TAG\",\"key\":\"createdBy\",\"operator\":\"EQUAL\",\"values\":[\"me\"]}]}
   */
  resourceMatcher?: string;
  /**
   * @remarks
   * The applicable resource type. An empty value indicates that all resources are matched.
   * 
   * @example
   * ACS::ECS::Instance
   */
  resourceType?: string;
  static names(): { [key: string]: string } {
    return {
      productType: 'ProductType',
      resourceCategoryId: 'ResourceCategoryId',
      resourceCategoryName: 'ResourceCategoryName',
      resourceCategoryType: 'ResourceCategoryType',
      resourceCount: 'ResourceCount',
      resourceMatcher: 'ResourceMatcher',
      resourceType: 'ResourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      productType: 'string',
      resourceCategoryId: 'string',
      resourceCategoryName: 'string',
      resourceCategoryType: 'string',
      resourceCount: { 'type': 'array', 'itemType': GetResourceCategoryResponseBodyDataResourceCount },
      resourceMatcher: 'string',
      resourceType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.resourceCount)) {
      $dara.Model.validateArray(this.resourceCount);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetResourceCategoryResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: GetResourceCategoryResponseBodyData;
  /**
   * @remarks
   * The unique ID of the request.
   * 
   * @example
   * AE43C4CB-8074-5EBD-9806-8CA6D12800B1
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
      data: GetResourceCategoryResponseBodyData,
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

