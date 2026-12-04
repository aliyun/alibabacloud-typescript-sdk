// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetQuotaRoutingRuleResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The routing mode of the rule. The example indicates the exclusive mode.
   * 
   * @example
   * EXCLUSIVE
   */
  mode?: string;
  /**
   * @remarks
   * The name of the routing rule.
   * 
   * @example
   * example_route_rule
   */
  name?: string;
  /**
   * @remarks
   * The matched job priority range.
   */
  priorityRange?: number[];
  /**
   * @remarks
   * The list of matched product IDs.
   */
  productIdList?: string[];
  /**
   * @remarks
   * The list of matched project names.
   */
  projectList?: string[];
  /**
   * @remarks
   * The additional settings of the rule, returned as key-value pairs.
   * 
   * @example
   * {"odps.sql.type.system.odps2":"true"}
   */
  settings?: { [key: string]: string };
  /**
   * @remarks
   * The list of matched job types.
   */
  typeList?: string[];
  /**
   * @remarks
   * The list of matched user identifiers.
   */
  userList?: string[];
  static names(): { [key: string]: string } {
    return {
      mode: 'mode',
      name: 'name',
      priorityRange: 'priorityRange',
      productIdList: 'productIdList',
      projectList: 'projectList',
      settings: 'settings',
      typeList: 'typeList',
      userList: 'userList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mode: 'string',
      name: 'string',
      priorityRange: { 'type': 'array', 'itemType': 'number' },
      productIdList: { 'type': 'array', 'itemType': 'string' },
      projectList: { 'type': 'array', 'itemType': 'string' },
      settings: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      typeList: { 'type': 'array', 'itemType': 'string' },
      userList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.priorityRange)) {
      $dara.Model.validateArray(this.priorityRange);
    }
    if(Array.isArray(this.productIdList)) {
      $dara.Model.validateArray(this.productIdList);
    }
    if(Array.isArray(this.projectList)) {
      $dara.Model.validateArray(this.projectList);
    }
    if(this.settings) {
      $dara.Model.validateMap(this.settings);
    }
    if(Array.isArray(this.typeList)) {
      $dara.Model.validateArray(this.typeList);
    }
    if(Array.isArray(this.userList)) {
      $dara.Model.validateArray(this.userList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetQuotaRoutingRuleResponseBody extends $dara.Model {
  /**
   * @remarks
   * The configuration of the specified routing rule.
   */
  data?: GetQuotaRoutingRuleResponseBodyData;
  /**
   * @remarks
   * The ID of the request. You can use the request ID to query request logs and troubleshoot issues.
   * 
   * @example
   * A9E5C7F4-42AC-4FFA-9019-B6B2B57983EF
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetQuotaRoutingRuleResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

