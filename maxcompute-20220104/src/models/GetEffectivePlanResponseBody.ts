// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetEffectivePlanResponseBodyDataQuotaBillingPolicy extends $dara.Model {
  /**
   * @remarks
   * The billable methods of the quota. A value of PAYASYOUGO indicates the pay-as-you-go billing method.
   * 
   * @example
   * PAYASYOUGO
   */
  billingMethod?: string;
  /**
   * @remarks
   * The ID of the associated billing instance.
   * 
   * @example
   * 1234567890
   */
  instanceId?: string;
  /**
   * @remarks
   * The specification code of the MaxCompute order.
   * 
   * @example
   * example_spec
   */
  odpsSpecCode?: string;
  /**
   * @remarks
   * The ID of the associated order.
   * 
   * @example
   * 1234567890
   */
  orderId?: string;
  static names(): { [key: string]: string } {
    return {
      billingMethod: 'billingMethod',
      instanceId: 'instanceId',
      odpsSpecCode: 'odpsSpecCode',
      orderId: 'orderId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      billingMethod: 'string',
      instanceId: 'string',
      odpsSpecCode: 'string',
      orderId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEffectivePlanResponseBodyDataQuotaSaleTag extends $dara.Model {
  /**
   * @remarks
   * The list of IDs of the associated purchased resources.
   */
  resourceIds?: string[];
  /**
   * @remarks
   * The type of the purchased resource.
   * 
   * @example
   * example_resource_type
   */
  resourceType?: string;
  static names(): { [key: string]: string } {
    return {
      resourceIds: 'resourceIds',
      resourceType: 'resourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceIds: { 'type': 'array', 'itemType': 'string' },
      resourceType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.resourceIds)) {
      $dara.Model.validateArray(this.resourceIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEffectivePlanResponseBodyDataQuotaScheduleInfo extends $dara.Model {
  /**
   * @remarks
   * The name of the quota plan that is currently in effect based on the scheduling rule.
   * 
   * @example
   * daytime_plan
   */
  currPlan?: string;
  /**
   * @remarks
   * The effective time of the current scheduling plan, in the 24-hour HH:mm:ss format.
   * 
   * @example
   * 08:00:00
   */
  currTime?: string;
  /**
   * @remarks
   * The name of the quota plan that will take effect in the next scheduling.
   * 
   * @example
   * night_plan
   */
  nextPlan?: string;
  /**
   * @remarks
   * The effective time of the next scheduling plan, in the 24-hour HH:mm:ss format.
   * 
   * @example
   * 20:00:00
   */
  nextTime?: string;
  /**
   * @remarks
   * The name of the quota plan that is manually triggered to take effect.
   * 
   * @example
   * manual_plan
   */
  oncePlan?: string;
  /**
   * @remarks
   * The time when the quota plan is manually triggered to take effect, in the 24-hour HH:mm:ss format.
   * 
   * @example
   * 12:00:00
   */
  onceTime?: string;
  /**
   * @remarks
   * The name of the operator who manually triggers the quota plan to take effect.
   * 
   * @example
   * example_operator
   */
  operatorName?: string;
  /**
   * @remarks
   * The time zone identifier used for the scheduling time.
   * 
   * @example
   * Asia/Shanghai
   */
  timezone?: string;
  static names(): { [key: string]: string } {
    return {
      currPlan: 'currPlan',
      currTime: 'currTime',
      nextPlan: 'nextPlan',
      nextTime: 'nextTime',
      oncePlan: 'oncePlan',
      onceTime: 'onceTime',
      operatorName: 'operatorName',
      timezone: 'timezone',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currPlan: 'string',
      currTime: 'string',
      nextPlan: 'string',
      nextTime: 'string',
      oncePlan: 'string',
      onceTime: 'string',
      operatorName: 'string',
      timezone: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEffectivePlanResponseBodyDataQuotaSubQuotaInfoListBillingPolicy extends $dara.Model {
  /**
   * @remarks
   * The billable methods of the quota. A value of PAYASYOUGO indicates the pay-as-you-go billing method.
   * 
   * @example
   * PAYASYOUGO
   */
  billingMethod?: string;
  /**
   * @remarks
   * The ID of the associated billing instance.
   * 
   * @example
   * 1234567890
   */
  instanceId?: string;
  /**
   * @remarks
   * The specification code of the MaxCompute order.
   * 
   * @example
   * example_spec
   */
  odpsSpecCode?: string;
  /**
   * @remarks
   * The ID of the associated order.
   * 
   * @example
   * 1234567890
   */
  orderId?: string;
  static names(): { [key: string]: string } {
    return {
      billingMethod: 'billingMethod',
      instanceId: 'instanceId',
      odpsSpecCode: 'odpsSpecCode',
      orderId: 'orderId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      billingMethod: 'string',
      instanceId: 'string',
      odpsSpecCode: 'string',
      orderId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEffectivePlanResponseBodyDataQuotaSubQuotaInfoListSaleTag extends $dara.Model {
  /**
   * @remarks
   * The list of IDs of the associated purchased resources.
   */
  resourceIds?: string[];
  /**
   * @remarks
   * The type of the purchased resource.
   * 
   * @example
   * example_resource_type
   */
  resourceType?: string;
  static names(): { [key: string]: string } {
    return {
      resourceIds: 'resourceIds',
      resourceType: 'resourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceIds: { 'type': 'array', 'itemType': 'string' },
      resourceType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.resourceIds)) {
      $dara.Model.validateArray(this.resourceIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEffectivePlanResponseBodyDataQuotaSubQuotaInfoListScheduleInfo extends $dara.Model {
  /**
   * @remarks
   * The name of the quota plan that is currently in effect based on the scheduling rule.
   * 
   * @example
   * daytime_plan
   */
  currPlan?: string;
  /**
   * @remarks
   * The effective time of the current scheduling plan, in the 24-hour HH:mm:ss format.
   * 
   * @example
   * 08:00:00
   */
  currTime?: string;
  /**
   * @remarks
   * The name of the quota plan that will take effect in the next scheduling.
   * 
   * @example
   * night_plan
   */
  nextPlan?: string;
  /**
   * @remarks
   * The effective time of the next scheduling plan, in the 24-hour HH:mm:ss format.
   * 
   * @example
   * 20:00:00
   */
  nextTime?: string;
  /**
   * @remarks
   * The name of the quota plan that is manually triggered to take effect.
   * 
   * @example
   * manual_plan
   */
  oncePlan?: string;
  /**
   * @remarks
   * The time when the quota plan is manually triggered to take effect, in the 24-hour HH:mm:ss format.
   * 
   * @example
   * 12:00:00
   */
  onceTime?: string;
  /**
   * @remarks
   * The name of the operator who manually triggers the quota plan to take effect.
   * 
   * @example
   * example_operator
   */
  operatorName?: string;
  /**
   * @remarks
   * The time zone identifier used for the scheduling time.
   * 
   * @example
   * Asia/Shanghai
   */
  timezone?: string;
  static names(): { [key: string]: string } {
    return {
      currPlan: 'currPlan',
      currTime: 'currTime',
      nextPlan: 'nextPlan',
      nextTime: 'nextTime',
      oncePlan: 'oncePlan',
      onceTime: 'onceTime',
      operatorName: 'operatorName',
      timezone: 'timezone',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currPlan: 'string',
      currTime: 'string',
      nextPlan: 'string',
      nextTime: 'string',
      oncePlan: 'string',
      onceTime: 'string',
      operatorName: 'string',
      timezone: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEffectivePlanResponseBodyDataQuotaSubQuotaInfoList extends $dara.Model {
  /**
   * @remarks
   * The billing configuration of the quota.
   */
  billingPolicy?: GetEffectivePlanResponseBodyDataQuotaSubQuotaInfoListBillingPolicy;
  /**
   * @remarks
   * The name of the compute cluster to which the quota belongs.
   * 
   * @example
   * example_cluster
   */
  cluster?: string;
  /**
   * @remarks
   * The UNIX timestamp when the quota was created, in milliseconds.
   * 
   * @example
   * 1793520000000
   */
  createTime?: number;
  /**
   * @remarks
   * The ID of the user who created the quota.
   * 
   * @example
   * 1234567890123456
   */
  creatorId?: string;
  /**
   * @remarks
   * The name of the resource group to which the quota belongs.
   * 
   * @example
   * example_group
   */
  groupName?: string;
  /**
   * @remarks
   * The quota identifier.
   * 
   * @example
   * quota_example_001
   */
  id?: string;
  /**
   * @remarks
   * The quota name in the quota configuration.
   * 
   * @example
   * example_quota
   */
  name?: string;
  /**
   * @remarks
   * The display name of the quota.
   * 
   * @example
   * example_quota
   */
  nickName?: string;
  /**
   * @remarks
   * The extended configuration, which depends on the quota type.
   * 
   * @example
   * {}
   */
  parameter?: any;
  /**
   * @remarks
   * The ID of the parent quota to which the quota belongs.
   * 
   * @example
   * quota_example_001
   */
  parentId?: string;
  /**
   * @remarks
   * The ID of the region where the quota resides.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The sales tag information associated with the purchased resources.
   */
  saleTag?: GetEffectivePlanResponseBodyDataQuotaSubQuotaInfoListSaleTag;
  /**
   * @remarks
   * The scheduling status of the quota plan, including the current plan and the next plan.
   */
  scheduleInfo?: GetEffectivePlanResponseBodyDataQuotaSubQuotaInfoListScheduleInfo;
  /**
   * @remarks
   * The quota status. ON indicates that the quota is enabled, and OFF indicates that the quota is disabled.
   * 
   * @example
   * ON
   */
  status?: string;
  /**
   * @remarks
   * The quota preference tag of the scheduler.
   * 
   * @example
   * example_tag
   */
  tag?: string;
  /**
   * @remarks
   * The ID of the MaxCompute tenant to which the quota belongs.
   * 
   * @example
   * 123456
   */
  tenantId?: string;
  /**
   * @remarks
   * The compute resource system type corresponding to the quota.
   * 
   * @example
   * FUXI_OFFLINE
   */
  type?: string;
  /**
   * @remarks
   * The configuration version of the quota.
   * 
   * @example
   * 1
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      billingPolicy: 'billingPolicy',
      cluster: 'cluster',
      createTime: 'createTime',
      creatorId: 'creatorId',
      groupName: 'groupName',
      id: 'id',
      name: 'name',
      nickName: 'nickName',
      parameter: 'parameter',
      parentId: 'parentId',
      regionId: 'regionId',
      saleTag: 'saleTag',
      scheduleInfo: 'scheduleInfo',
      status: 'status',
      tag: 'tag',
      tenantId: 'tenantId',
      type: 'type',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      billingPolicy: GetEffectivePlanResponseBodyDataQuotaSubQuotaInfoListBillingPolicy,
      cluster: 'string',
      createTime: 'number',
      creatorId: 'string',
      groupName: 'string',
      id: 'string',
      name: 'string',
      nickName: 'string',
      parameter: 'any',
      parentId: 'string',
      regionId: 'string',
      saleTag: GetEffectivePlanResponseBodyDataQuotaSubQuotaInfoListSaleTag,
      scheduleInfo: GetEffectivePlanResponseBodyDataQuotaSubQuotaInfoListScheduleInfo,
      status: 'string',
      tag: 'string',
      tenantId: 'string',
      type: 'string',
      version: 'string',
    };
  }

  validate() {
    if(this.billingPolicy && typeof (this.billingPolicy as any).validate === 'function') {
      (this.billingPolicy as any).validate();
    }
    if(this.saleTag && typeof (this.saleTag as any).validate === 'function') {
      (this.saleTag as any).validate();
    }
    if(this.scheduleInfo && typeof (this.scheduleInfo as any).validate === 'function') {
      (this.scheduleInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEffectivePlanResponseBodyDataQuota extends $dara.Model {
  /**
   * @remarks
   * The billing configuration of the quota.
   */
  billingPolicy?: GetEffectivePlanResponseBodyDataQuotaBillingPolicy;
  /**
   * @remarks
   * The name of the compute cluster to which the quota belongs.
   * 
   * @example
   * example_cluster
   */
  cluster?: string;
  /**
   * @remarks
   * The UNIX timestamp when the quota was created, in milliseconds.
   * 
   * @example
   * 1793520000000
   */
  createTime?: number;
  /**
   * @remarks
   * The ID of the user who created the quota.
   * 
   * @example
   * 1234567890123456
   */
  creatorId?: string;
  /**
   * @remarks
   * The name of the resource group to which the quota belongs.
   * 
   * @example
   * example_group
   */
  groupName?: string;
  /**
   * @remarks
   * The quota identifier.
   * 
   * @example
   * quota_example_001
   */
  id?: string;
  /**
   * @remarks
   * The quota name in the quota configuration.
   * 
   * @example
   * example_quota
   */
  name?: string;
  /**
   * @remarks
   * The display name of the quota.
   * 
   * @example
   * example_quota
   */
  nickName?: string;
  /**
   * @remarks
   * The extended configuration, which depends on the quota type.
   * 
   * @example
   * {}
   */
  parameter?: any;
  /**
   * @remarks
   * The ID of the parent quota to which the quota belongs.
   * 
   * @example
   * quota_example_001
   */
  parentId?: string;
  /**
   * @remarks
   * The ID of the region where the quota resides.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The sales tag information associated with the purchased resources.
   */
  saleTag?: GetEffectivePlanResponseBodyDataQuotaSaleTag;
  /**
   * @remarks
   * The scheduling status of the quota plan, including the current plan and the next plan.
   */
  scheduleInfo?: GetEffectivePlanResponseBodyDataQuotaScheduleInfo;
  /**
   * @remarks
   * The quota status. ON indicates that the quota is enabled, and OFF indicates that the quota is disabled.
   * 
   * @example
   * ON
   */
  status?: string;
  /**
   * @remarks
   * The configurations of each sub-quota in the quota group.
   */
  subQuotaInfoList?: GetEffectivePlanResponseBodyDataQuotaSubQuotaInfoList[];
  /**
   * @remarks
   * The quota preference tag of the scheduler.
   * 
   * @example
   * example_tag
   */
  tag?: string;
  /**
   * @remarks
   * The ID of the MaxCompute tenant to which the quota belongs.
   * 
   * @example
   * 123456
   */
  tenantId?: string;
  /**
   * @remarks
   * The compute resource system type corresponding to the quota.
   * 
   * @example
   * FUXI_OFFLINE
   */
  type?: string;
  /**
   * @remarks
   * The configuration version of the quota.
   * 
   * @example
   * 1
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      billingPolicy: 'billingPolicy',
      cluster: 'cluster',
      createTime: 'createTime',
      creatorId: 'creatorId',
      groupName: 'groupName',
      id: 'id',
      name: 'name',
      nickName: 'nickName',
      parameter: 'parameter',
      parentId: 'parentId',
      regionId: 'regionId',
      saleTag: 'saleTag',
      scheduleInfo: 'scheduleInfo',
      status: 'status',
      subQuotaInfoList: 'subQuotaInfoList',
      tag: 'tag',
      tenantId: 'tenantId',
      type: 'type',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      billingPolicy: GetEffectivePlanResponseBodyDataQuotaBillingPolicy,
      cluster: 'string',
      createTime: 'number',
      creatorId: 'string',
      groupName: 'string',
      id: 'string',
      name: 'string',
      nickName: 'string',
      parameter: 'any',
      parentId: 'string',
      regionId: 'string',
      saleTag: GetEffectivePlanResponseBodyDataQuotaSaleTag,
      scheduleInfo: GetEffectivePlanResponseBodyDataQuotaScheduleInfo,
      status: 'string',
      subQuotaInfoList: { 'type': 'array', 'itemType': GetEffectivePlanResponseBodyDataQuotaSubQuotaInfoList },
      tag: 'string',
      tenantId: 'string',
      type: 'string',
      version: 'string',
    };
  }

  validate() {
    if(this.billingPolicy && typeof (this.billingPolicy as any).validate === 'function') {
      (this.billingPolicy as any).validate();
    }
    if(this.saleTag && typeof (this.saleTag as any).validate === 'function') {
      (this.saleTag as any).validate();
    }
    if(this.scheduleInfo && typeof (this.scheduleInfo as any).validate === 'function') {
      (this.scheduleInfo as any).validate();
    }
    if(Array.isArray(this.subQuotaInfoList)) {
      $dara.Model.validateArray(this.subQuotaInfoList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEffectivePlanResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The time when the plan was created, in the yyyy-MM-dd HH:mm:ss format.
   * 
   * @example
   * 2026-11-01 08:00:00
   */
  createTime?: string;
  /**
   * @remarks
   * The name of the currently active quota plan.
   * 
   * @example
   * daytime_plan
   */
  name?: string;
  /**
   * @remarks
   * The quota groups and their configurations in the quota plan.
   */
  quota?: GetEffectivePlanResponseBodyDataQuota;
  static names(): { [key: string]: string } {
    return {
      createTime: 'createTime',
      name: 'name',
      quota: 'quota',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      name: 'string',
      quota: GetEffectivePlanResponseBodyDataQuota,
    };
  }

  validate() {
    if(this.quota && typeof (this.quota as any).validate === 'function') {
      (this.quota as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEffectivePlanResponseBody extends $dara.Model {
  /**
   * @remarks
   * The information about the currently active quota plan.
   */
  data?: GetEffectivePlanResponseBodyData;
  /**
   * @remarks
   * The error code returned when the call fails.
   * 
   * @example
   * InvalidParameter
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the call fails.
   * 
   * @example
   * The specified parameter is invalid.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 400
   */
  httpCode?: number;
  /**
   * @remarks
   * The request ID, which can be used to locate server-side call logs.
   * 
   * @example
   * EFAB5AA9-394A-5B28-81FB-A32F03C4DD13
   */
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
      data: GetEffectivePlanResponseBodyData,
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

