// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetQuotaPlanResponseBodyDataQuotaBillingPolicy extends $dara.Model {
  /**
   * @remarks
   * The billing method. Valid values:
   * - subscription: Indicates a prepaid quota.
   * - payasyougo: Indicates a pay-as-you-go quota.
   * 
   * @example
   * subscription
   */
  billingMethod?: string;
  /**
   * @remarks
   * The order specifications.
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

export class GetQuotaPlanResponseBodyDataQuotaScheduleInfo extends $dara.Model {
  /**
   * @remarks
   * The quota plan that takes effect according to the schedule.
   * 
   * @example
   * planA
   */
  currPlan?: string;
  /**
   * @remarks
   * The schedule time of the current plan in the HH:mm:ss format (24-hour clock).
   * 
   * @example
   * 08:00:00
   */
  currTime?: string;
  /**
   * @remarks
   * The quota plan that will take effect according to the schedule.
   * 
   * @example
   * planB
   */
  nextPlan?: string;
  /**
   * @remarks
   * The schedule time of the next plan in the HH:mm:ss format (24-hour clock).
   * 
   * @example
   * 17:00:00
   */
  nextTime?: string;
  /**
   * @remarks
   * The immediate plan. This parameter is not empty if the user triggers a plan to take effect immediately and it is different from the current plan.
   * 
   * @example
   * planC
   */
  oncePlan?: string;
  /**
   * @remarks
   * The trigger time of the immediate plan in the HH:mm:ss format (24-hour clock).
   * 
   * @example
   * 15:00:00
   */
  onceTime?: string;
  /**
   * @remarks
   * The operator name.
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

export class GetQuotaPlanResponseBodyDataQuotaSubQuotaInfoListBillingPolicy extends $dara.Model {
  /**
   * @remarks
   * The billing method. Valid values:
   * - subscription: Indicates a prepaid quota.
   * - payasyougo: Indicates a pay-as-you-go quota.
   * 
   * @example
   * subscription
   */
  billingMethod?: string;
  /**
   * @remarks
   * The order specifications.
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

export class GetQuotaPlanResponseBodyDataQuotaSubQuotaInfoListScheduleInfo extends $dara.Model {
  /**
   * @remarks
   * The quota plan that takes effect according to the schedule.
   * 
   * @example
   * planA
   */
  currPlan?: string;
  /**
   * @remarks
   * The schedule time of the current plan in the HH:mm:ss format (24-hour clock).
   * 
   * @example
   * 08:00:00
   */
  currTime?: string;
  /**
   * @remarks
   * The quota plan that will take effect.
   * 
   * @example
   * planB
   */
  nextPlan?: string;
  /**
   * @remarks
   * The schedule time of the next plan in the HH:mm:ss format (24-hour clock).
   * 
   * @example
   * 17:00:00
   */
  nextTime?: string;
  /**
   * @remarks
   * The immediate plan. This parameter is not empty if the user triggers a plan to take effect immediately and it is different from the current plan.
   * 
   * @example
   * planC
   */
  oncePlan?: string;
  /**
   * @remarks
   * The trigger time of the immediate plan in the HH:mm:ss format (24-hour clock).
   * 
   * @example
   * 15:00:00
   */
  onceTime?: string;
  /**
   * @remarks
   * The operator name.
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

export class GetQuotaPlanResponseBodyDataQuotaSubQuotaInfoList extends $dara.Model {
  /**
   * @remarks
   * The order information.
   */
  billingPolicy?: GetQuotaPlanResponseBodyDataQuotaSubQuotaInfoListBillingPolicy;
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
   * The resource creation time. The time is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1662430484000
   */
  createTime?: number;
  /**
   * @remarks
   * The creator ID.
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
   * The sub-quota alias.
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
   * The time-sharing information.
   */
  scheduleInfo?: GetQuotaPlanResponseBodyDataQuotaSubQuotaInfoListScheduleInfo;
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
   * The resourceSystemType field of the control cluster.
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
      billingPolicy: GetQuotaPlanResponseBodyDataQuotaSubQuotaInfoListBillingPolicy,
      cluster: 'string',
      createTime: 'number',
      creatorId: 'string',
      id: 'string',
      name: 'string',
      nickName: 'string',
      parameter: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      parentId: 'string',
      regionId: 'string',
      scheduleInfo: GetQuotaPlanResponseBodyDataQuotaSubQuotaInfoListScheduleInfo,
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

export class GetQuotaPlanResponseBodyDataQuota extends $dara.Model {
  /**
   * @remarks
   * The order information.
   */
  billingPolicy?: GetQuotaPlanResponseBodyDataQuotaBillingPolicy;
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
   * The resource creation time. The time is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1662430484000
   */
  createTime?: number;
  /**
   * @remarks
   * The resource creator. The value is the UID of the Alibaba Cloud account.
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
   * The quota alias.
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
   * The time-sharing information.
   */
  scheduleInfo?: GetQuotaPlanResponseBodyDataQuotaScheduleInfo;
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
  subQuotaInfoList?: GetQuotaPlanResponseBodyDataQuotaSubQuotaInfoList[];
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
   * The resourceSystemType field of the control cluster.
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
      subQuotaInfoList: 'subQuotaInfoList',
      tag: 'tag',
      tenantId: 'tenantId',
      type: 'type',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      billingPolicy: GetQuotaPlanResponseBodyDataQuotaBillingPolicy,
      cluster: 'string',
      createTime: 'number',
      creatorId: 'string',
      id: 'string',
      name: 'string',
      nickName: 'string',
      parameter: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      parentId: 'string',
      regionId: 'string',
      scheduleInfo: GetQuotaPlanResponseBodyDataQuotaScheduleInfo,
      status: 'string',
      subQuotaInfoList: { 'type': 'array', 'itemType': GetQuotaPlanResponseBodyDataQuotaSubQuotaInfoList },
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

export class GetQuotaPlanResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The plan creation time. The example uses the ISO 8601 format in the UTC time zone.
   * 
   * @example
   * 2022-05-16T06:07:45Z
   */
  createTime?: string;
  /**
   * @remarks
   * The quota plan name.
   * 
   * @example
   * planA
   */
  name?: string;
  /**
   * @remarks
   * The quota details.
   */
  quota?: GetQuotaPlanResponseBodyDataQuota;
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
      quota: GetQuotaPlanResponseBodyDataQuota,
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

export class GetQuotaPlanResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   */
  data?: GetQuotaPlanResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0be3e0aa16667684362147582e038f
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
      data: GetQuotaPlanResponseBodyData,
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

