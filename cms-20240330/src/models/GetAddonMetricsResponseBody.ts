// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAddonMetricsResponseBodyGroupsLabels extends $dara.Model {
  /**
   * @example
   * 应用ID
   */
  description?: string;
  /**
   * @example
   * appId
   */
  key?: string;
  /**
   * @example
   * console
   */
  source?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      key: 'key',
      source: 'source',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      key: 'string',
      source: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAddonMetricsResponseBodyGroupsMetricsLabels extends $dara.Model {
  /**
   * @example
   * 应用ID
   */
  description?: string;
  /**
   * @example
   * appId
   */
  key?: string;
  /**
   * @example
   * user
   */
  source?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      key: 'key',
      source: 'source',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      key: 'string',
      source: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAddonMetricsResponseBodyGroupsMetrics extends $dara.Model {
  /**
   * @example
   * 任务执行耗时
   */
  description?: string;
  labels?: GetAddonMetricsResponseBodyGroupsMetricsLabels[];
  /**
   * @example
   * job_cost_time
   */
  metric?: string;
  /**
   * @example
   * Gauge
   */
  type?: string;
  /**
   * @example
   * s
   */
  unit?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      labels: 'labels',
      metric: 'metric',
      type: 'type',
      unit: 'unit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      labels: { 'type': 'array', 'itemType': GetAddonMetricsResponseBodyGroupsMetricsLabels },
      metric: 'string',
      type: 'string',
      unit: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.labels)) {
      $dara.Model.validateArray(this.labels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAddonMetricsResponseBodyGroups extends $dara.Model {
  /**
   * @example
   * app_overview
   */
  group?: string;
  labels?: GetAddonMetricsResponseBodyGroupsLabels[];
  metrics?: GetAddonMetricsResponseBodyGroupsMetrics[];
  static names(): { [key: string]: string } {
    return {
      group: 'group',
      labels: 'labels',
      metrics: 'metrics',
    };
  }

  static types(): { [key: string]: any } {
    return {
      group: 'string',
      labels: { 'type': 'array', 'itemType': GetAddonMetricsResponseBodyGroupsLabels },
      metrics: { 'type': 'array', 'itemType': GetAddonMetricsResponseBodyGroupsMetrics },
    };
  }

  validate() {
    if(Array.isArray(this.labels)) {
      $dara.Model.validateArray(this.labels);
    }
    if(Array.isArray(this.metrics)) {
      $dara.Model.validateArray(this.metrics);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAddonMetricsResponseBody extends $dara.Model {
  groups?: GetAddonMetricsResponseBodyGroups[];
  /**
   * @example
   * 264C3E89-XXXX-XXXX-XXXX-CE9C2196C7DC
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      groups: 'groups',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groups: { 'type': 'array', 'itemType': GetAddonMetricsResponseBodyGroups },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.groups)) {
      $dara.Model.validateArray(this.groups);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

