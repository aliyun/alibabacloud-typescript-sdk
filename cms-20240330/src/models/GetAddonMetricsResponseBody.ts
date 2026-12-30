// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAddonMetricsResponseBodyGroupsLabels extends $dara.Model {
  /**
   * @remarks
   * The description of the group label.
   * 
   * @example
   * Application ID
   */
  description?: string;
  /**
   * @remarks
   * The key of the group label.
   * 
   * @example
   * appId
   */
  key?: string;
  /**
   * @remarks
   * The source identifier of the group label. This field is returned when the source value is not empty and is omitted when the value is empty.
   * 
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
   * @remarks
   * The description.
   * 
   * @example
   * Application ID
   */
  description?: string;
  /**
   * @remarks
   * The key of the metric label.
   * 
   * @example
   * appId
   */
  key?: string;
  /**
   * @remarks
   * The business source.
   * 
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
   * @remarks
   * The description.
   * 
   * @example
   * Task execution duration
   */
  description?: string;
  /**
   * @remarks
   * The list of label definitions for the metric.
   */
  labels?: GetAddonMetricsResponseBodyGroupsMetricsLabels[];
  /**
   * @remarks
   * The name of the metric.
   * 
   * @example
   * job_cost_time
   */
  metric?: string;
  /**
   * @remarks
   * The metric type, such as `Counter` or `Gauge`.
   * 
   * @example
   * Gauge
   */
  type?: string;
  /**
   * @remarks
   * The unit.
   * 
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
   * @remarks
   * The name of the metric group.
   * 
   * @example
   * app_overview
   */
  group?: string;
  /**
   * @remarks
   * The list of label definitions for the metric group.
   */
  labels?: GetAddonMetricsResponseBodyGroupsLabels[];
  /**
   * @remarks
   * The list of metrics in the group.
   */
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
  /**
   * @remarks
   * The list of metric groups for the add-on.
   */
  groups?: GetAddonMetricsResponseBodyGroups[];
  /**
   * @remarks
   * Id of the request
   * 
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

