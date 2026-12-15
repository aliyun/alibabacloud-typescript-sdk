// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAlertItemsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * - If `code == Success`, the authorization is successful.
   * - Other status codes indicate that the authorization failed. If the authorization failed, check the `message` field to obtain the detailed fault message.
   * 
   * @example
   * Success
   */
  code?: string;
  /**
   * @remarks
   * The returned data.
   * 
   * @example
   * {
   *     "NODE": {
   *       "Saturation": [
   *         "Node CPU usage detection",
   *         "Node kernel-mode CPU usage detection",
   *         "Node softirq CPU usage detection",
   *         "Node memory usage detection",
   *         "Node kernel memory usage detection",
   *         "Node file descriptor usage detection",
   *         "Node root file system usage detection",
   *         "Node cgroup leak detection",
   *         "Node sockets usage detection",
   *         "Node TCP memory usage detection"
   *       ],
   *       "Latency": [
   *         "Node scheduling latency detection",
   *         "Node network latency detection",
   *         "Node disk write latency detection",
   *         "Node disk read latency detection"
   *       ],
   *       "Load": [
   *         "Node disk I/O traffic detection",
   *         "Node load average detection"
   *       ],
   *       "Errors": [
   *         "Node network packet loss detection",
   *         "Node OOM stall prediction and detection"
   *       ]
   *     },
   *     "POD": {
   *       "Saturation": [
   *         "Pod memory usage detection",
   *         "Pod CPU usage detection"
   *       ],
   *       "Errors": [
   *         "Pod CPU throttling detection",
   *         "Pod OOM event detection"
   *       ]
   *     }
   * }
   */
  data?: any;
  /**
   * @remarks
   * The error message.
   * - If `code` is `Success`, this field is empty.
   * - Otherwise, this field contains the request error message.
   * 
   * @example
   * success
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
      data: 'any',
      message: 'string',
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

