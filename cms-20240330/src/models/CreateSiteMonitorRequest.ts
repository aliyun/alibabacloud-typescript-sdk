// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSiteMonitorRequestCustomSchedule extends $dara.Model {
  /**
   * @remarks
   * The list of days of the week to perform detection, specified by using day-of-week codes.
   */
  days?: number[];
  /**
   * @remarks
   * The end time of the custom detection period, in hours.
   * 
   * @example
   * 24
   */
  endHour?: number;
  /**
   * @remarks
   * The start time of the custom detection period, in hours.
   * 
   * @example
   * 0
   */
  startHour?: number;
  /**
   * @remarks
   * The time zone used for the custom detection period.
   * 
   * @example
   * Local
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

export class CreateSiteMonitorRequestIspCities extends $dara.Model {
  /**
   * @remarks
   * The code of the city where the detection point is located.
   * 
   * @example
   * 379
   */
  city?: string;
  /**
   * @remarks
   * The code of the carrier to which the detection point belongs.
   * 
   * @example
   * 5
   */
  isp?: string;
  /**
   * @remarks
   * The network type of the detection point.
   * 
   * @example
   * LASTMILE
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      city: 'city',
      isp: 'isp',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      city: 'string',
      isp: 'string',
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

export class CreateSiteMonitorRequestTags extends $dara.Model {
  /**
   * @remarks
   * The key of the cloud resource tag.
   * 
   * @example
   * team
   */
  key?: string;
  /**
   * @remarks
   * The value corresponding to the cloud resource tag key.
   * 
   * @example
   * observability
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

export class CreateSiteMonitorRequestVpcConfig extends $dara.Model {
  /**
   * @remarks
   * The ID of the Alibaba Cloud region where the VPC resources used for internal network detection are located.
   * 
   * @example
   * cn-beijing
   */
  region?: string;
  /**
   * @remarks
   * The ID of the security group used when connecting to the VPC for internal network detection.
   * 
   * @example
   * sg-2ze9r5p8k3m7x4n6q2da
   */
  securityGroupId?: string;
  /**
   * @remarks
   * The ID of the virtual private cloud (VPC) used for internal network detection.
   * 
   * @example
   * vpc-2ze7m3q9k4n6r8x2p5da
   */
  vpcId?: string;
  /**
   * @remarks
   * The ID of the vSwitch used when connecting to the VPC for internal network detection.
   * 
   * @example
   * vsw-2ze8q4n7k2m9p5x6r3ca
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

export class CreateSiteMonitorRequest extends $dara.Model {
  /**
   * @remarks
   * The address of the monitored object. For HTTP detection, specify an HTTP or HTTPS URL.
   * 
   * This parameter is required.
   * 
   * @example
   * http://www.aliyun.com
   */
  address?: string;
  /**
   * @remarks
   * The detection point group used by the detection task. For example, `PC` indicates the PC client, and `FC` indicates internal network detection in a VPC.
   * 
   * @example
   * PC
   */
  agentGroup?: string;
  /**
   * @remarks
   * The custom detection period. You can set when to perform detection by day of the week, start and end hours, and time zone.
   */
  customSchedule?: CreateSiteMonitorRequestCustomSchedule;
  /**
   * @remarks
   * The detection interval. For scheduled detection, the unit is determined based on the numeric value. For example, `1` indicates detection once per minute. For one-time detection over the public network, you can set this parameter to `0`. For internal network detection in a VPC, the interval must be a non-zero value.
   * 
   * @example
   * 1
   */
  interval?: number;
  /**
   * @remarks
   * The unit of the detection interval. `min` indicates minutes, and `ms` indicates milliseconds. For scheduled detection, the actual unit is determined by the server based on the value of interval.
   * 
   * @example
   * min
   */
  intervalUnit?: string;
  /**
   * @remarks
   * The list of detection points used for detection. Each detection point can be specified by city, carrier, and network type.
   */
  ispCities?: CreateSiteMonitorRequestIspCities[];
  /**
   * @remarks
   * The advanced options corresponding to the detection type. Specify a JSON object string. The options vary depending on taskType.
   * 
   * @example
   * {"http_method":"get"}
   */
  option?: string;
  /**
   * @remarks
   * The resource group ID.
   * 
   * @example
   * rg-acfm2y7k4m6n8zq
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The resource tags.
   */
  tags?: CreateSiteMonitorRequestTags[];
  /**
   * @remarks
   * The labels of the site monitoring task. Specify a JSON object string that consists of string keys and values. When you specify a workspace, you must provide both workspace and workspace_region.
   * 
   * @example
   * {"service":"website"}
   */
  taskLabels?: string;
  /**
   * @remarks
   * The name of the site monitoring task to create.
   * 
   * This parameter is required.
   * 
   * @example
   * homepage_probe
   */
  taskName?: string;
  /**
   * @remarks
   * The type of detection to perform, such as `HTTP`.
   * 
   * This parameter is required.
   * 
   * @example
   * HTTP
   */
  taskType?: string;
  /**
   * @remarks
   * The network configuration used for internal network detection in a VPC. When you perform internal network detection, you must specify the region, VPC, vSwitch, and security group.
   */
  vpcConfig?: CreateSiteMonitorRequestVpcConfig;
  static names(): { [key: string]: string } {
    return {
      address: 'address',
      agentGroup: 'agentGroup',
      customSchedule: 'customSchedule',
      interval: 'interval',
      intervalUnit: 'intervalUnit',
      ispCities: 'ispCities',
      option: 'option',
      resourceGroupId: 'resourceGroupId',
      tags: 'tags',
      taskLabels: 'taskLabels',
      taskName: 'taskName',
      taskType: 'taskType',
      vpcConfig: 'vpcConfig',
    };
  }

  static types(): { [key: string]: any } {
    return {
      address: 'string',
      agentGroup: 'string',
      customSchedule: CreateSiteMonitorRequestCustomSchedule,
      interval: 'number',
      intervalUnit: 'string',
      ispCities: { 'type': 'array', 'itemType': CreateSiteMonitorRequestIspCities },
      option: 'string',
      resourceGroupId: 'string',
      tags: { 'type': 'array', 'itemType': CreateSiteMonitorRequestTags },
      taskLabels: 'string',
      taskName: 'string',
      taskType: 'string',
      vpcConfig: CreateSiteMonitorRequestVpcConfig,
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

