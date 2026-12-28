// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSupportAttackPathAssetRequest extends $dara.Model {
  /**
   * @remarks
   * The node type. Valid values:
   * - **start**: start node
   * - **end**: end node
   * 
   * @example
   * end
   */
  nodeType?: string;
  /**
   * @remarks
   * The path name.
   * 
   * > You can call [ListAvailableAttackPath](~~ListAvailableAttackPath~~) to query the path name.
   * 
   * @example
   * ecs_get_credential_by_create_login_profile
   */
  pathName?: string;
  /**
   * @remarks
   * The path type.
   * > You can call [ListAvailableAttackPath](~~ListAvailableAttackPath~~) to query the path type.
   * 
   * @example
   * role_escalation
   */
  pathType?: string;
  /**
   * @remarks
   * The ID of the member accounts of the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The support type. Valid values:
   * - **event**: attack path alert events
   * - **whitelist**: attack path whitelists
   * - **sensitive**: sensitive assets in attack paths
   * 
   * This parameter is required.
   * 
   * @example
   * event
   */
  supportType?: string;
  static names(): { [key: string]: string } {
    return {
      nodeType: 'NodeType',
      pathName: 'PathName',
      pathType: 'PathType',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      supportType: 'SupportType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nodeType: 'string',
      pathName: 'string',
      pathType: 'string',
      resourceDirectoryAccountId: 'number',
      supportType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

