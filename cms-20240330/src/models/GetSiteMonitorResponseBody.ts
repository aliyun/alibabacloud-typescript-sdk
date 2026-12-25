// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSiteMonitorResponseBodySiteMonitorCustomSchedule extends $dara.Model {
  /**
   * @remarks
   * The list of day numbers of the week when probing is executed.
   */
  days?: number[];
  /**
   * @remarks
   * The end hour of the daily probing period, interpreted in the time zone specified by `timeZone`.
   * 
   * @example
   * 9
   */
  endHour?: number;
  /**
   * @remarks
   * The start hour of the daily probing period, interpreted in the time zone specified by `timeZone`.
   * 
   * @example
   * 8
   */
  startHour?: number;
  /**
   * @remarks
   * The time zone used for the daily probing period.
   * 
   * @example
   * Asia/Shanghai
   */
  timeZone?: string;
  static names(): { [key: string]: string } {
    return {
      days: 'days',
      endHour: 'endHour',
      startHour: 'startHour',
      timeZone: 'timeZone',
    };
  }

  static types(): { [key: string]: any } {
    return {
      days: { 'type': 'array', 'itemType': 'number' },
      endHour: 'number',
      startHour: 'number',
      timeZone: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.days)) {
      $dara.Model.validateArray(this.days);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSiteMonitorResponseBodySiteMonitorIspCities extends $dara.Model {
  /**
   * @remarks
   * The code of the city where the detection point is located.
   * 
   * @example
   * 546
   */
  city?: string;
  /**
   * @remarks
   * The name of the city where the detection point is located.
   * 
   * @example
   * Hangzhou
   */
  cityName?: string;
  /**
   * @remarks
   * The code of the carrier to which the detection point belongs.
   * 
   * @example
   * 465
   */
  isp?: string;
  /**
   * @remarks
   * The name of the carrier to which the detection point belongs.
   * 
   * @example
   * Alibaba
   */
  ispName?: string;
  /**
   * @remarks
   * The node type of the detection point. For example, `IDC` indicates a data center detection node.
   * 
   * @example
   * IDC
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      city: 'city',
      cityName: 'cityName',
      isp: 'isp',
      ispName: 'ispName',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      city: 'string',
      cityName: 'string',
      isp: 'string',
      ispName: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSiteMonitorResponseBodySiteMonitorTags extends $dara.Model {
  /**
   * @remarks
   * The key of the resource tag.
   * 
   * @example
   * team
   */
  key?: string;
  /**
   * @remarks
   * The value of the resource tag.
   * 
   * @example
   * a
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

export class GetSiteMonitorResponseBodySiteMonitorVpcConfig extends $dara.Model {
  /**
   * @remarks
   * The region ID of the VPC used for internal network probing.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The ID of the security group used in the internal network probing configuration.
   * 
   * @example
   * sg-bp1000000000000000001
   */
  securityGroupId?: string;
  /**
   * @remarks
   * The ID of the VPC used for internal network probing.
   * 
   * @example
   * vpc-bp1000000000000000002
   */
  vpcId?: string;
  /**
   * @remarks
   * The ID of the vSwitch used for internal network probing.
   * 
   * @example
   * vsw-bp1000000000000000003
   */
  vswitchId?: string;
  static names(): { [key: string]: string } {
    return {
      region: 'region',
      securityGroupId: 'securityGroupId',
      vpcId: 'vpcId',
      vswitchId: 'vswitchId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      region: 'string',
      securityGroupId: 'string',
      vpcId: 'string',
      vswitchId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSiteMonitorResponseBodySiteMonitor extends $dara.Model {
  /**
   * @remarks
   * The target address for task probing. HTTP(S) probing uses a URL, and PING probing uses a domain name or an IP address.
   * 
   * @example
   * www.aliyun.com
   */
  address?: string;
  /**
   * @remarks
   * The type of detection points used by the task. For example, `PC` indicates PC-based detection.
   * 
   * @example
   * PC
   */
  agentGroup?: string;
  /**
   * @remarks
   * The scheduling configuration for executing probing on specified days of the week and daily time periods.
   */
  customSchedule?: GetSiteMonitorResponseBodySiteMonitorCustomSchedule;
  /**
   * @remarks
   * The probing interval value configured for the task. The `intervalUnit` parameter returns the unit marker.
   * 
   * @example
   * 5
   */
  interval?: number;
  /**
   * @remarks
   * The unit marker of the probing interval returned by the API operation. `min` indicates minutes, and `ms` indicates milliseconds.
   * 
   * @example
   * min
   */
  intervalUnit?: string;
  /**
   * @remarks
   * The list of detection points used by the task, including the city, carrier, and node type of each detection point.
   */
  ispCities?: GetSiteMonitorResponseBodySiteMonitorIspCities[];
  /**
   * @remarks
   * The extended probing configuration of the task, returned as a JSON string. The configuration items vary depending on the task type.
   * 
   * @example
   * {"diagnosis_ping":false,"failure_rate":0.5,"ping_num":13,"diagnosis_mtr":false,"hops":30,"traceroute":0}
   */
  option?: string;
  /**
   * @remarks
   * The region of the resource.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The resource group ID.
   * 
   * @example
   * rg-acf000000000001
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The resource tags.
   */
  tags?: GetSiteMonitorResponseBodySiteMonitorTags[];
  /**
   * @remarks
   * The returned ID of the site monitoring task, which corresponds to the `taskId` in the request path.
   * 
   * @example
   * 3a64aa01-02bc-4e6d-8f00-0123456789ab
   */
  taskId?: string;
  /**
   * @remarks
   * The name of the site monitoring task.
   * 
   * @example
   * test_customScheduleTask
   */
  taskName?: string;
  /**
   * @remarks
   * The status code of the site monitoring task. For example, `1` indicates that the task is enabled.
   * 
   * @example
   * 1
   */
  taskState?: number;
  /**
   * @remarks
   * The probing type of the site monitoring task. For example, `PING` indicates Ping probing.
   * 
   * @example
   * PING
   */
  taskType?: string;
  /**
   * @remarks
   * The internal network probing configuration in a VPC, including the VPC, vSwitch, security group, and region.
   */
  vpcConfig?: GetSiteMonitorResponseBodySiteMonitorVpcConfig;
  static names(): { [key: string]: string } {
    return {
      address: 'address',
      agentGroup: 'agentGroup',
      customSchedule: 'customSchedule',
      interval: 'interval',
      intervalUnit: 'intervalUnit',
      ispCities: 'ispCities',
      option: 'option',
      regionId: 'regionId',
      resourceGroupId: 'resourceGroupId',
      tags: 'tags',
      taskId: 'taskId',
      taskName: 'taskName',
      taskState: 'taskState',
      taskType: 'taskType',
      vpcConfig: 'vpcConfig',
    };
  }

  static types(): { [key: string]: any } {
    return {
      address: 'string',
      agentGroup: 'string',
      customSchedule: GetSiteMonitorResponseBodySiteMonitorCustomSchedule,
      interval: 'number',
      intervalUnit: 'string',
      ispCities: { 'type': 'array', 'itemType': GetSiteMonitorResponseBodySiteMonitorIspCities },
      option: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      tags: { 'type': 'array', 'itemType': GetSiteMonitorResponseBodySiteMonitorTags },
      taskId: 'string',
      taskName: 'string',
      taskState: 'number',
      taskType: 'string',
      vpcConfig: GetSiteMonitorResponseBodySiteMonitorVpcConfig,
    };
  }

  validate() {
    if(this.customSchedule && typeof (this.customSchedule as any).validate === 'function') {
      (this.customSchedule as any).validate();
    }
    if(Array.isArray(this.ispCities)) {
      $dara.Model.validateArray(this.ispCities);
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    if(this.vpcConfig && typeof (this.vpcConfig as any).validate === 'function') {
      (this.vpcConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSiteMonitorResponseBody extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the API request, which can be used to locate the call.
   * 
   * @example
   * 69AA0000-0012-4ED1-8100-0123456789AB
   */
  requestId?: string;
  /**
   * @remarks
   * The details of the site monitoring task, including the probing configuration, scheduling settings, and task status.
   */
  siteMonitor?: GetSiteMonitorResponseBodySiteMonitor;
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
      siteMonitor: 'siteMonitor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      siteMonitor: GetSiteMonitorResponseBodySiteMonitor,
    };
  }

  validate() {
    if(this.siteMonitor && typeof (this.siteMonitor as any).validate === 'function') {
      (this.siteMonitor as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

