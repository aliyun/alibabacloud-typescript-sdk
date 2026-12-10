// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RenderAlertMetricResponseBody extends $dara.Model {
  /**
   * @remarks
   * The input metric ID used to confirm the request source.
   * 
   * @example
   * metric-group-123
   */
  alertMetricId?: string;
  /**
   * @remarks
   * The rendered complete query expression that can be directly executed.
   * 
   * @example
   * avg(container_cpu_usage_seconds_total{instance="i-abc123", region="cn-hangzhou"}) by (pod)
   */
  expr?: string;
  /**
   * @remarks
   * The unique ID of the request.
   * 
   * @example
   * 0CEC5375-C554-562B-A65F-*****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      alertMetricId: 'alertMetricId',
      expr: 'expr',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertMetricId: 'string',
      expr: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

