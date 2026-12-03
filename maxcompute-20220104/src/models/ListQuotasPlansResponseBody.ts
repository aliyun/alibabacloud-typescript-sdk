// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListQuotasPlansResponseBodyDataPlanListQuotaBillingPolicy extends $dara.Model {
  /**
   * @remarks
   * The billing method. Valid values:
   * - subscription: The quota is billed on a subscription basis.
   * - payasyougo: The quota is billed on a pay-as-you-go basis.
   * 
   * @example
   * subscription
   */
  billingMethod?: string;
  /**
   * @remarks
   * The order specification.
   * 
   * @example
   * OdpsStandard
   */
  odpsSpecCode?: string;
  /**
   * @remarks
   * The order ID.
   * 
   * @example
   * 45245678
   */
  orderId?: string;
  static names(): { [key: string]: string } {
    return {
      billingMethod: 'billingMethod',
      odpsSpecCode: 'odpsSpecCode',
      orderId: 'orderId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      billingMethod: 'string',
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

export class ListQuotasPlansResponseBodyDataPlanListQuotaScheduleInfo extends $dara.Model {
  /**
   * @remarks
   * The quota plan that is currently in effect according to the schedule.
   * 
   * @example
   * planA
   */
  currPlan?: string;
  /**
   * @remarks
   * The scheduling time of the current plan. The time is in the 24-hour format (HH:mm:ss).
   * 
   * @example
   * 08:00:00
   */
  currTime?: string;
  /**
   * @remarks
   * The quota plan that will take effect next according to the schedule.
   * 
   * @example
   * planB
   */
  nextPlan?: string;
  /**
   * @remarks
   * The scheduling time of the next plan. The time is in the 24-hour format (HH:mm:ss).
   * 
   * @example
   * 17:00:00
   */
  nextTime?: string;
  /**
   * @remarks
   * The one-time plan. This field is not empty if a user triggers a plan to take effect immediately and the plan is different from the current plan.
   * 
   * @example
   * planC
   */
  oncePlan?: string;
  /**
   * @remarks
   * The trigger time of the immediate plan. The time is in the 24-hour format (HH:mm:ss).
   * 
   * @example
   * 15:00:00
   */
  onceTime?: string;
  /**
   * @remarks
   * The name of the operator.
   * 
   * @example
   * userA
   */
  operatorName?: string;
  static names(): { [key: string]: string } {
    return {
      currPlan: 'currPlan',
      currTime: 'currTime',
      nextPlan: 'nextPlan',
      nextTime: 'nextTime',
      oncePlan: 'oncePlan',
      onceTime: 'onceTime',
      operatorName: 'operatorName',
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
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListQuotasPlansResponseBodyDataPlanListQuotaSubQuotaInfoListBillingPolicy extends $dara.Model {
  /**
   * @remarks
   * The billing method. Valid values:
   * - subscription: The quota is billed on a subscription basis.
   * - payasyougo: The quota is billed on a pay-as-you-go basis.
   * 
   * @example
   * subscription
   */
  billingMethod?: string;
  /**
   * @remarks
   * The order specification.
   * 
   * @example
   * OdpsStandard
   */
  odpsSpecCode?: string;
  /**
   * @remarks
   * The order ID.
   * 
   * @example
   * 45245678
   */
  orderId?: string;
  static names(): { [key: string]: string } {
    return {
      billingMethod: 'billingMethod',
      odpsSpecCode: 'odpsSpecCode',
      orderId: 'orderId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      billingMethod: 'string',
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

export class ListQuotasPlansResponseBodyDataPlanListQuotaSubQuotaInfoListScheduleInfo extends $dara.Model {
  /**
   * @remarks
   * The quota plan that is currently in effect according to the schedule.
   * 
   * @example
   * planA
   */
  currPlan?: string;
  /**
   * @remarks
   * The scheduling time of the current plan. The time is in the 24-hour format (HH:mm:ss).
   * 
   * @example
   * 08:00:00
   */
  currTime?: string;
  /**
   * @remarks
   * The quota plan that will take effect next according to the schedule.
   * 
   * @example
   * planB
   */
  nextPlan?: string;
  /**
   * @remarks
   * The scheduling time of the next plan. The time is in the 24-hour format (HH:mm:ss).
   * 
   * @example
   * 17:00:00
   */
  nextTime?: string;
  /**
   * @remarks
   * The one-time plan. This field is not empty if a user triggers a plan to take effect immediately and the plan is different from the current plan.
   * 
   * @example
   * planC
   */
  oncePlan?: string;
  /**
   * @remarks
   * The trigger time of the immediate plan. The time is in the 24-hour format (HH:mm:ss).
   * 
   * @example
   * 15:00:00
   */
  onceTime?: string;
  /**
   * @remarks
   * The name of the operator.
   * 
   * @example
   * userA
   */
  operatorName?: string;
  static names(): { [key: string]: string } {
    return {
      currPlan: 'currPlan',
      currTime: 'currTime',
      nextPlan: 'nextPlan',
      nextTime: 'nextTime',
      oncePlan: 'oncePlan',
      onceTime: 'onceTime',
      operatorName: 'operatorName',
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
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListQuotasPlansResponseBodyDataPlanListQuotaSubQuotaInfoList extends $dara.Model {
  /**
   * @remarks
   * The billing policy.
   */
  billingPolicy?: ListQuotasPlansResponseBodyDataPlanListQuotaSubQuotaInfoListBillingPolicy;
  /**
   * @remarks
   * The cluster ID.
   * 
   * @example
   * AT-120N
   */
  cluster?: string;
  /**
   * @remarks
   * The creation time. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1792724550831
   */
  createTime?: number;
  /**
   * @remarks
   * The ID of the resource creator, which is the Alibaba Cloud account UID.
   * 
   * @example
   * 672863518
   */
  creatorId?: string;
  /**
   * @remarks
   * The sub-quota ID.
   * 
   * @example
   * 1000048
   */
  id?: string;
  /**
   * @remarks
   * The sub-quota name.
   * 
   * @example
   * subquotaA
   */
  name?: string;
  /**
   * @remarks
   * The sub-quota nickname.
   * 
   * @example
   * subquotaA
   */
  nickName?: string;
  /**
   * @remarks
   * The description of the quota.
   * 
   * @example
   * {"minCU":100,"maxCU":100,"adhocCU":0,"schedulerType":"Fifo"}
   */
  parameter?: { [key: string]: any };
  /**
   * @remarks
   * The parent resource ID.
   * 
   * @example
   * 0
   */
  parentId?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The scheduling information.
   */
  scheduleInfo?: ListQuotasPlansResponseBodyDataPlanListQuotaSubQuotaInfoListScheduleInfo;
  /**
   * @remarks
   * The resource status.
   * 
   * @example
   * ON
   */
  status?: string;
  /**
   * @remarks
   * The resource tags of the quota.
   * 
   * @example
   * abc
   */
  tag?: string;
  /**
   * @remarks
   * The tenant ID.
   * 
   * @example
   * 478403690625249
   */
  tenantId?: string;
  /**
   * @remarks
   * The resource system type of the corresponding control cluster.
   * 
   * @example
   * FUXI_ONLINE
   */
  type?: string;
  /**
   * @remarks
   * The version number.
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
      id: 'id',
      name: 'name',
      nickName: 'nickName',
      parameter: 'parameter',
      parentId: 'parentId',
      regionId: 'regionId',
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
      billingPolicy: ListQuotasPlansResponseBodyDataPlanListQuotaSubQuotaInfoListBillingPolicy,
      cluster: 'string',
      createTime: 'number',
      creatorId: 'string',
      id: 'string',
      name: 'string',
      nickName: 'string',
      parameter: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      parentId: 'string',
      regionId: 'string',
      scheduleInfo: ListQuotasPlansResponseBodyDataPlanListQuotaSubQuotaInfoListScheduleInfo,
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
    if(this.parameter) {
      $dara.Model.validateMap(this.parameter);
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

export class ListQuotasPlansResponseBodyDataPlanListQuota extends $dara.Model {
  /**
   * @remarks
   * The billing policy.
   */
  billingPolicy?: ListQuotasPlansResponseBodyDataPlanListQuotaBillingPolicy;
  /**
   * @remarks
   * The cluster ID.
   * 
   * @example
   * AT-120N
   */
  cluster?: string;
  /**
   * @remarks
   * The creation time. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1792724550831
   */
  createTime?: number;
  /**
   * @remarks
   * The ID of the resource creator, which is the Alibaba Cloud account UID.
   * 
   * @example
   * 672863518
   */
  creatorId?: string;
  /**
   * @remarks
   * quota ID
   * 
   * @example
   * 0
   */
  id?: string;
  /**
   * @remarks
   * The quota name.
   * 
   * @example
   * quota_a
   */
  name?: string;
  /**
   * @remarks
   * The quota nickname.
   * 
   * @example
   * quota_nickname
   */
  nickName?: string;
  /**
   * @remarks
   * The description of the quota.
   * 
   * @example
   * {"minCU":100,"maxCU":100,"adhocCU":0,"schedulerType":"Fifo"}
   */
  parameter?: { [key: string]: any };
  /**
   * @remarks
   * The parent resource ID.
   * 
   * @example
   * null
   */
  parentId?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The scheduling information.
   */
  scheduleInfo?: ListQuotasPlansResponseBodyDataPlanListQuotaScheduleInfo;
  /**
   * @remarks
   * The resource status.
   * 
   * @example
   * ON
   */
  status?: string;
  /**
   * @remarks
   * The sub-quota information.
   */
  subQuotaInfoList?: ListQuotasPlansResponseBodyDataPlanListQuotaSubQuotaInfoList[];
  /**
   * @remarks
   * The resource tags of the quota.
   * 
   * @example
   * abc
   */
  tag?: string;
  /**
   * @remarks
   * The tenant ID.
   * 
   * @example
   * 478403690625249
   */
  tenantId?: string;
  /**
   * @remarks
   * The resource system type of the corresponding control cluster.
   * 
   * @example
   * FUXI_ONLINE
   */
  type?: string;
  /**
   * @remarks
   * The version.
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
      id: 'id',
      name: 'name',
      nickName: 'nickName',
      parameter: 'parameter',
      parentId: 'parentId',
      regionId: 'regionId',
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
      billingPolicy: ListQuotasPlansResponseBodyDataPlanListQuotaBillingPolicy,
      cluster: 'string',
      createTime: 'number',
      creatorId: 'string',
      id: 'string',
      name: 'string',
      nickName: 'string',
      parameter: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      parentId: 'string',
      regionId: 'string',
      scheduleInfo: ListQuotasPlansResponseBodyDataPlanListQuotaScheduleInfo,
      status: 'string',
      subQuotaInfoList: { 'type': 'array', 'itemType': ListQuotasPlansResponseBodyDataPlanListQuotaSubQuotaInfoList },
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
    if(this.parameter) {
      $dara.Model.validateMap(this.parameter);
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

export class ListQuotasPlansResponseBodyDataPlanList extends $dara.Model {
  /**
   * @remarks
   * The time when the plan was created. The time is in RFC 3339 format, with the time zone indicated by a trailing Z (UTC) or an offset.
   * 
   * @example
   * 2022-05-16T06:07:45Z
   */
  createTime?: string;
  /**
   * @remarks
   * The plan name that can be used in UpdateQuotaPlan or UpdateQuotaSchedule.
   * 
   * @example
   * planA
   */
  name?: string;
  /**
   * @remarks
   * The quota details.
   */
  quota?: ListQuotasPlansResponseBodyDataPlanListQuota;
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
      quota: ListQuotasPlansResponseBodyDataPlanListQuota,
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

export class ListQuotasPlansResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The existing plans under the quota. Each item includes the plan name, creation time, and corresponding quota configuration.
   */
  planList?: ListQuotasPlansResponseBodyDataPlanList[];
  static names(): { [key: string]: string } {
    return {
      planList: 'planList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      planList: { 'type': 'array', 'itemType': ListQuotasPlansResponseBodyDataPlanList },
    };
  }

  validate() {
    if(Array.isArray(this.planList)) {
      $dara.Model.validateArray(this.planList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListQuotasPlansResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of plans for the specified quota.
   */
  data?: ListQuotasPlansResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0be3e0bd16661643917136451ebf55
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListQuotasPlansResponseBodyData,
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

