// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIntegrationPolicyCollectorJobTargetsRequest extends $dara.Model {
  /**
   * @remarks
   * The bound resource ID. This parameter is used when the policy ID is unavailable in container scenarios.
   * 
   * @example
   * ca1234b1234567abc1def2a34b56789ab
   */
  bindResourceId?: string;
  /**
   * @remarks
   * The name of the collector used in scenarios without a release. You can obtain the collectorName from the response of ListIntegrationPolicyCollectors and pass it together with integrationPolicyId.
   * 
   * @example
   * sample-probe
   */
  collectorName?: string;
  /**
   * @remarks
   * The release name of the collector.
   * 
   * @example
   * collector:sample-probe:sample:policy-1a2345678b9c01234d5678901ef2a345
   */
  collectorReleaseName?: string;
  /**
   * @remarks
   * The policy ID.
   * 
   * @example
   * policy-1a2345678b9c01234d5678901ef2a345
   */
  integrationPolicyId?: string;
  /**
   * @remarks
   * The job name. If this parameter is specified, the target list is queried.
   * 
   * @example
   * prometheus
   */
  jobName?: string;
  /**
   * @remarks
   * The keyword used to filter collection tasks by performing a contains match on the task name.
   * 
   * @example
   * prom
   */
  jobNameFilter?: string;
  /**
   * @remarks
   * The service discovery or target labels. This parameter takes effect only when the target list is queried.
   * 
   * @example
   * {"job":"prometheus"}
   */
  labels?: { [key: string]: string };
  /**
   * @remarks
   * The maximum number of entries to return on a single page.
   * 
   * @example
   * 10
   */
  maxResults?: string;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * pagecursor0000000000000000000000000000000000000000000000000000000000000000000002
   */
  nextToken?: string;
  /**
   * @remarks
   * The target state, such as up, down, or unknown. This parameter takes effect only when the target list is queried.
   * 
   * @example
   * down
   */
  state?: string;
  /**
   * @remarks
   * The target IP address. This parameter takes effect only when the target list is queried.
   * 
   * @example
   * 127.0.0.1
   */
  targetIp?: string;
  static names(): { [key: string]: string } {
    return {
      bindResourceId: 'bindResourceId',
      collectorName: 'collectorName',
      collectorReleaseName: 'collectorReleaseName',
      integrationPolicyId: 'integrationPolicyId',
      jobName: 'jobName',
      jobNameFilter: 'jobNameFilter',
      labels: 'labels',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      state: 'state',
      targetIp: 'targetIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bindResourceId: 'string',
      collectorName: 'string',
      collectorReleaseName: 'string',
      integrationPolicyId: 'string',
      jobName: 'string',
      jobNameFilter: 'string',
      labels: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      maxResults: 'string',
      nextToken: 'string',
      state: 'string',
      targetIp: 'string',
    };
  }

  validate() {
    if(this.labels) {
      $dara.Model.validateMap(this.labels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

