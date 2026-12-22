// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDoctorJobsStatsResponseBodyDataAppsCount extends $dara.Model {
  /**
   * @remarks
   * The metric description.
   * 
   * @example
   * Total apps count
   */
  description?: string;
  /**
   * @remarks
   * The metric name.
   * 
   * @example
   * appsCount
   */
  name?: string;
  /**
   * @remarks
   * The metric unit.
   * 
   * @example
   * ""
   */
  unit?: string;
  /**
   * @remarks
   * The metric value.
   * 
   * @example
   * 123
   */
  value?: number;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      name: 'Name',
      unit: 'Unit',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      name: 'string',
      unit: 'string',
      value: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDoctorJobsStatsResponseBodyDataMemSeconds extends $dara.Model {
  /**
   * @remarks
   * The metric description.
   * 
   * @example
   * Total memory usage over time in seconds
   */
  description?: string;
  /**
   * @remarks
   * The metric name.
   * 
   * @example
   * memSeconds
   */
  name?: string;
  /**
   * @remarks
   * The metric unit.
   * 
   * @example
   * MB * Sec
   */
  unit?: string;
  /**
   * @remarks
   * The metric value.
   * 
   * @example
   * 12312312
   */
  value?: number;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      name: 'Name',
      unit: 'Unit',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      name: 'string',
      unit: 'string',
      value: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDoctorJobsStatsResponseBodyDataVcoreSeconds extends $dara.Model {
  /**
   * @remarks
   * The metric description.
   * 
   * @example
   * Total vcore usage over time in seconds
   */
  description?: string;
  /**
   * @remarks
   * The metric name.
   * 
   * @example
   * vcoreSeconds
   */
  name?: string;
  /**
   * @remarks
   * The metric unit.
   * 
   * @example
   * VCores * Sec
   */
  unit?: string;
  /**
   * @remarks
   * The metric value.
   * 
   * @example
   * 11123
   */
  value?: number;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      name: 'Name',
      unit: 'Unit',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      name: 'string',
      unit: 'string',
      value: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDoctorJobsStatsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The total number of tasks.
   */
  appsCount?: ListDoctorJobsStatsResponseBodyDataAppsCount;
  /**
   * @remarks
   * The total memory usage.
   */
  memSeconds?: ListDoctorJobsStatsResponseBodyDataMemSeconds;
  /**
   * @remarks
   * The YARN queue to which the task is submitted.
   * 
   * @example
   * DW
   */
  queue?: string;
  /**
   * @remarks
   * The computing engine type.
   * 
   * @example
   * SPARK
   */
  type?: string;
  /**
   * @remarks
   * The username of the user who submitted the task.
   * 
   * @example
   * DW
   */
  user?: string;
  /**
   * @remarks
   * The total CPU usage.
   */
  vcoreSeconds?: ListDoctorJobsStatsResponseBodyDataVcoreSeconds;
  static names(): { [key: string]: string } {
    return {
      appsCount: 'AppsCount',
      memSeconds: 'MemSeconds',
      queue: 'Queue',
      type: 'Type',
      user: 'User',
      vcoreSeconds: 'VcoreSeconds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appsCount: ListDoctorJobsStatsResponseBodyDataAppsCount,
      memSeconds: ListDoctorJobsStatsResponseBodyDataMemSeconds,
      queue: 'string',
      type: 'string',
      user: 'string',
      vcoreSeconds: ListDoctorJobsStatsResponseBodyDataVcoreSeconds,
    };
  }

  validate() {
    if(this.appsCount && typeof (this.appsCount as any).validate === 'function') {
      (this.appsCount as any).validate();
    }
    if(this.memSeconds && typeof (this.memSeconds as any).validate === 'function') {
      (this.memSeconds as any).validate();
    }
    if(this.vcoreSeconds && typeof (this.vcoreSeconds as any).validate === 'function') {
      (this.vcoreSeconds as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDoctorJobsStatsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of task summary information.
   */
  data?: ListDoctorJobsStatsResponseBodyData[];
  /**
   * @remarks
   * The maximum number of records returned in the current request.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token that indicates the position from which to start the next read.
   * 
   * @example
   * DD6B1B2A-5837-5237-ABE4-FF0C89568980
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * DD6B1B2A-5837-5237-ABE4-FF0C8944****
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of records that meet the request conditions.
   * 
   * @example
   * 200
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': ListDoctorJobsStatsResponseBodyData },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

