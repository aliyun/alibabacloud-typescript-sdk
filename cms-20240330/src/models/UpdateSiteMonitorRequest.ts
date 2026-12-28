// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateSiteMonitorRequestCustomSchedule extends $dara.Model {
  /**
   * @remarks
   * The list of day numbers of the week when probes are executed.
   */
  days?: number[];
  /**
   * @remarks
   * The end hour of the probing period, using the time zone specified by timeZone.
   * 
   * @example
   * 9
   */
  endHour?: number;
  /**
   * @remarks
   * The start hour of the probing period, using the time zone specified by timeZone.
   * 
   * @example
   * 8
   */
  startHour?: number;
  /**
   * @remarks
   * The time zone of the probing schedule, used to interpret startHour and endHour.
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

export class UpdateSiteMonitorRequestIspCities extends $dara.Model {
  /**
   * @remarks
   * The code of the city where the detection point is located.
   * 
   * @example
   * 571
   */
  city?: string;
  /**
   * @remarks
   * The code of the carrier to which the detection point belongs. isp and city are used together to match detection points.
   * 
   * @example
   * 464
   */
  isp?: string;
  /**
   * @remarks
   * The network type of the detection point, such as IDC (data center), LASTMILE (last mile), and MOBILE (mobile network). Available types depend on the detection point and task type.
   * 
   * @example
   * IDC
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

export class UpdateSiteMonitorRequest extends $dara.Model {
  /**
   * @remarks
   * The target address to monitor. Specify a URL, domain name, or IP address based on the probing protocol of the task.
   * 
   * @example
   * www.example.com
   */
  address?: string;
  /**
   * @remarks
   * The custom probing schedule, which specifies the probing days of the week, start and end hours, and time zone.
   */
  customSchedule?: UpdateSiteMonitorRequestCustomSchedule;
  /**
   * @remarks
   * The time interval between two consecutive probes. Values from 1 to 60 are interpreted as minutes, and values from 1000 to 60000 are interpreted as milliseconds. Available values in milliseconds are subject to account permissions and probe types.
   * 
   * @example
   * 60
   */
  interval?: number;
  /**
   * @remarks
   * The unit of the probing interval. min indicates minutes, and ms indicates milliseconds. When updating interval, the server determines the actual unit based on its value.
   * 
   * @example
   * min
   */
  intervalUnit?: string;
  /**
   * @remarks
   * The list of detection points used to perform probes. Each item describes the city, carrier, and network type of a detection point.
   */
  ispCities?: UpdateSiteMonitorRequestIspCities[];
  /**
   * @remarks
   * The extended configuration corresponding to the probing protocol, passed as a JSON string. The supported configuration items vary depending on the probing protocol of the task.
   * 
   * @example
   * {"http_method":"get"}
   */
  option?: string;
  /**
   * @remarks
   * The updated name of the site monitoring task.
   * 
   * @example
   * test_with_api_v2
   */
  taskName?: string;
  static names(): { [key: string]: string } {
    return {
      address: 'address',
      customSchedule: 'customSchedule',
      interval: 'interval',
      intervalUnit: 'intervalUnit',
      ispCities: 'ispCities',
      option: 'option',
      taskName: 'taskName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      address: 'string',
      customSchedule: UpdateSiteMonitorRequestCustomSchedule,
      interval: 'number',
      intervalUnit: 'string',
      ispCities: { 'type': 'array', 'itemType': UpdateSiteMonitorRequestIspCities },
      option: 'string',
      taskName: 'string',
    };
  }

  validate() {
    if(this.customSchedule && typeof (this.customSchedule as any).validate === 'function') {
      (this.customSchedule as any).validate();
    }
    if(Array.isArray(this.ispCities)) {
      $dara.Model.validateArray(this.ispCities);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

