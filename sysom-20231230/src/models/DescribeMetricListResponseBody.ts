// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeMetricListResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The labels of the metric.
   * 
   * @example
   * {\"taskExecName\": \"build-and-deploy\", \"pipelineName\": \"pipeline-run-1722909642357\"}
   */
  labels?: string;
  /**
   * @remarks
   * The name of the metric.
   * 
   * @example
   * sysom_cpu_usage_idle
   */
  metricName?: string;
  /**
   * @remarks
   * The metric data.
   */
  values?: string[][];
  static names(): { [key: string]: string } {
    return {
      labels: 'labels',
      metricName: 'metricName',
      values: 'values',
    };
  }

  static types(): { [key: string]: any } {
    return {
      labels: 'string',
      metricName: 'string',
      values: { 'type': 'array', 'itemType': { 'type': 'array', 'itemType': 'string' } },
    };
  }

  validate() {
    if(Array.isArray(this.values)) {
      $dara.Model.validateArray(this.values);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeMetricListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * - If `code == Success`, the authorization is successful.
   * - Other status codes indicate that the authorization failed. If the authorization fails, check the `message` field for the detailed error message.
   * 
   * @example
   * Success
   */
  code?: string;
  /**
   * @remarks
   * The response data.
   */
  data?: DescribeMetricListResponseBodyData[];
  /**
   * @remarks
   * The error message.
   * - If the value of code is Success, this field is empty.
   * - Otherwise, this field contains the error message of the request.
   * 
   * @example
   * Analysis ID: 56dae746-ef55-4f77-8373-cb3594c41457
   * The analysis failed for instance i-bp164ns76pzirbwv0snt. Cause: Not get GPU trace data for \"56dae746-ef55-4f77-8373-cb3594c41457\" \"[\"93811\"]\"!
   */
  message?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 2D693121-C925-5154-8DF6-C09A8B369822
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: { 'type': 'array', 'itemType': DescribeMetricListResponseBodyData },
      message: 'string',
      requestId: 'string',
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

