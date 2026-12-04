// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateQuotaRoutingRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The updated JSON configuration for the routing rule. You can specify a new rule name, routing mode, and matching conditions.
   * 
   * @example
   * {"name":"example_route_rule","mode":"EXCLUSIVE","projectList":["example_project"],"typeList":["SQL"]}
   */
  body?: string;
  /**
   * @remarks
   * The quota path type. Only nickname is supported. If this parameter is omitted, nickname is used by default.
   * 
   * @example
   * nickname
   */
  pathType?: string;
  /**
   * @remarks
   * The name path of the sub-quota, which consists of the parent quota name and the sub-quota name separated by a number sign.
   * 
   * This parameter is required.
   * 
   * @example
   * example_quota#example_subquota
   */
  quotaPath?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      pathType: 'pathType',
      quotaPath: 'quotaPath',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: 'string',
      pathType: 'string',
      quotaPath: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

