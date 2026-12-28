// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAegisContainerPluginRuleCriteriaResponseBodyCriteriaList extends $dara.Model {
  /**
   * @remarks
   * The name of the corresponding query condition. Valid values:
   * 
   * - **instanceId**: Instance ID of the container instance.
   * - **clusterId**: Instance ID of the cluster.
   * - **regionId**: The region of the container.
   * - **clusterName**: The name of the cluster.
   * - **clusterType**: The type of the cluster.
   * - **hostIp**: The public IP address.
   * - **pod**: The pod.
   * - **podIp**: The IP address of the pod.
   * - **containerId**: Instance ID of the container.
   * - **containerScope**: The type of the container.
   * 
   * @example
   * containerScope
   */
  name?: string;
  /**
   * @remarks
   * The type of the query condition. Valid values:
   * 
   * - **input**: The query field must be manually entered.
   * - **select**: The subtype of the query condition must be selected from the drop-down list.
   * 
   * @example
   * select
   */
  type?: string;
  /**
   * @remarks
   * The list of values.
   * 
   * @example
   * NO,YES
   */
  values?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      type: 'Type',
      values: 'Values',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      type: 'string',
      values: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAegisContainerPluginRuleCriteriaResponseBody extends $dara.Model {
  /**
   * @remarks
   * The supported search criteria.
   */
  criteriaList?: GetAegisContainerPluginRuleCriteriaResponseBodyCriteriaList[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * DA8133CC-CCA0-5CF2-BF64-FE7D52C44***
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      criteriaList: 'CriteriaList',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      criteriaList: { 'type': 'array', 'itemType': GetAegisContainerPluginRuleCriteriaResponseBodyCriteriaList },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.criteriaList)) {
      $dara.Model.validateArray(this.criteriaList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

